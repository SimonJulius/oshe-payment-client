# OshePay Client

React and TypeScript frontend for the shared portal at `oshepay.com.ng`. The
backend's authenticated membership will determine whether a user enters the
OshePay back office or a merchant workspace. The starter currently renders
a localized portal shell. Authentication integration is pending.

## Development

Use Node.js 24 and Yarn 4. Enable Corepack to use the Yarn version pinned in `package.json`.

```sh
corepack enable
yarn install --immutable
yarn dev
yarn check
yarn test:coverage
```

`yarn test` runs the suite once. `yarn test:watch` reruns affected tests as you
edit. `yarn check` runs lint, component tests, and the production build,
which includes TypeScript checking.

Tailwind CSS theme colors live in `tailwind.config.ts`, loaded from
`src/index.css` via `@config`. The supplied web logos and
icons used by the portal live in `public/brand`. The application root provides
a TanStack Query client for future API queries and mutations.

## AfeesHost deployment

GitHub Actions runs `yarn check` on pull requests and pushes to `main`.
Successful builds from `main` deploy to the `production` environment.
The workflow can also be run manually from `main`.

1. In AfeesHost cPanel, create a dedicated FTP account rooted at the portal
   domain's document root. Confirm the server hostname and port for
   **explicit FTP over TLS** with AfeesHost. Use the hostname on the server's
   TLS certificate.
2. In GitHub, create a `production` environment and add these settings.

   | Setting | Type | Value |
   | --- | --- | --- |
   | `AFEESHOST_FTPS_HOST` | Variable | FTPS server hostname |
   | `AFEESHOST_FTPS_PORT` | Variable | FTPS port, defaults to `21` |
   | `AFEESHOST_FTPS_USER` | Secret | Dedicated FTP account username |
   | `AFEESHOST_FTPS_PASSWORD` | Secret | Dedicated FTP account password |

3. Run **CI and AfeesHost deploy** from the Actions tab on `main` and
   verify the portal at its HTTPS URL.

The workflow publishes the built frontend to the FTP account's root and
uploads `index.html` after its assets. It keeps older hashed assets on the
server so browsers with a previous page can still load them.

## Languages

English is the fallback and French is included as a second locale. The
browser language sets the initial choice when supported. The language
selector saves the user's preference locally. Translation catalogs live in
`src/i18n/locales`.
