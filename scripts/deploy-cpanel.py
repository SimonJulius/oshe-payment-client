import json
import os
import re
from http.client import HTTPSConnection
from pathlib import Path, PurePosixPath
from urllib.parse import urlencode
from uuid import uuid4


def read_result(connection, operation):
    response = connection.getresponse()
    payload = response.read()
    if response.status in (401, 403) or b"<title>cpanel login" in payload.lower():
        raise SystemExit(
            f"{operation}: cPanel did not accept API authentication. "
            "Check that the token is active and belongs to the configured cPanel user."
        )
    if response.status != 200:
        raise SystemExit(f"{operation}: cPanel returned HTTP {response.status}.")
    try:
        result = json.loads(payload)["result"]
    except (ValueError, KeyError, TypeError):
        result = None
    if not isinstance(result, dict):
        content_type = response.getheader("Content-Type", "unknown")
        raise SystemExit(f"{operation}: expected a UAPI result, received {content_type}.")
    return result


def upload(connection, authorization, directory, files):
    boundary = uuid4().hex
    body = bytearray()
    for index, file in enumerate(files):
        if not re.fullmatch(r"[a-zA-Z0-9_.-]+", file.name):
            raise SystemExit(f"Unsupported deployment filename: {file.name}")
        body.extend(
            (
                f"--{boundary}\r\n"
                f'Content-Disposition: form-data; name="file-{index}"; filename="{file.name}"\r\n'
                "Content-Type: application/octet-stream\r\n\r\n"
            ).encode()
        )
        body.extend(file.read_bytes())
        body.extend(b"\r\n")
    body.extend(f"--{boundary}--\r\n".encode())

    query = urlencode({"dir": directory, "overwrite": "1"})
    connection.request(
        "POST",
        f"/execute/Fileman/upload_files?{query}",
        body=body,
        headers={
            "Authorization": authorization,
            "Content-Type": f"multipart/form-data; boundary={boundary}",
            "Accept": "application/json",
        },
    )
    result = read_result(connection, f"Upload to {directory}")
    data = result.get("data") or {}
    if result.get("status") != 1 or data.get("succeeded") != len(files) or data.get("failed"):
        raise SystemExit(f"cPanel could not upload all {len(files)} files to {directory}.")
    print(f"Uploaded {len(files)} file(s) to {directory}.")


def main():
    required = ("CPANEL_HOST", "CPANEL_USER", "CPANEL_TOKEN")
    missing = [name for name in required if not os.environ.get(name)]
    if missing:
        raise SystemExit(f"Missing deployment settings: {', '.join(missing)}")

    build = Path("dist")
    entrypoint = build / "index.html"
    if not entrypoint.is_file():
        raise SystemExit("dist/index.html is missing")
    folders = [build / "assets", build / "brand"]
    for folder in folders:
        if not any(path.is_file() for path in folder.rglob("*")):
            raise SystemExit(f"No deployable files found in {folder}")
    document_root = PurePosixPath(os.environ.get("CPANEL_DOCUMENT_ROOT") or "public_html")
    username = os.environ["CPANEL_USER"].strip()
    token = os.environ["CPANEL_TOKEN"].strip()
    authorization = f"cpanel {username}:{token}"

    connection = HTTPSConnection(os.environ["CPANEL_HOST"], port=2083, timeout=60)
    try:
        connection.request(
            "GET",
            "/execute/Variables/get_user_information",
            headers={"Authorization": authorization, "Accept": "application/json"},
        )
        if read_result(connection, "Authentication check").get("status") != 1:
            raise SystemExit("cPanel returned a UAPI error during the authentication check.")
        print("cPanel API authentication verified.")

        for folder in folders:
            for directory, _, names in os.walk(folder):
                if names:
                    path = Path(directory)
                    destination = document_root / path.relative_to(build).as_posix()
                    upload(connection, authorization, destination, [path / name for name in sorted(names)])
        upload(connection, authorization, document_root, [entrypoint])
    finally:
        connection.close()


if __name__ == "__main__":
    main()
