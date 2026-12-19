import os
import ssl
from ftplib import FTP_TLS, error_perm
from pathlib import Path
from uuid import uuid4


def upload(ftp, local_path, remote_path):
    # Publish complete files so a failed transfer cannot truncate a live asset.
    temporary_path = f"{remote_path}.upload-{uuid4().hex}"
    try:
        with local_path.open("rb") as source:
            ftp.storbinary(f"STOR {temporary_path}", source)
        ftp.rename(temporary_path, remote_path)
    except Exception:
        try:
            ftp.delete(temporary_path)
        except (OSError, error_perm):
            pass
        raise


def main():
    build = Path("dist")
    entrypoint = build / "index.html"
    if not entrypoint.is_file():
        raise SystemExit("dist/index.html is missing")

    required = ("FTPS_HOST", "FTPS_USER", "FTPS_PASSWORD")
    missing = [name for name in required if not os.environ.get(name)]
    if missing:
        raise SystemExit(f"Missing deployment settings: {', '.join(missing)}")

    with FTP_TLS(context=ssl.create_default_context(), timeout=30) as ftp:
        ftp.connect(os.environ["FTPS_HOST"], int(os.environ.get("FTPS_PORT") or "21"))
        ftp.login(os.environ["FTPS_USER"], os.environ["FTPS_PASSWORD"])
        ftp.prot_p()

        for folder in ("assets", "brand"):
            try:
                ftp.mkd(folder)
            except error_perm as error:
                if not str(error).startswith("550"):
                    raise
                # Verify the directory exists before treating the error as harmless.
                root = ftp.pwd()
                ftp.cwd(folder)
                ftp.cwd(root)

            for local_path in sorted((build / folder).iterdir()):
                upload(ftp, local_path, local_path.relative_to(build).as_posix())

        # Switch the entry point after all the referenced assets are available.
        upload(ftp, entrypoint, entrypoint.name)


if __name__ == "__main__":
    main()
