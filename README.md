# OshePay Client

React and TypeScript frontend for the shared portal at `oshepay.com.ng`. The
backend's authenticated membership will determine whether a user enters the
OshePay back office or a merchant workspace. The client renders
a localized sign-in page at the portal root and at /login. Authentication integration is pending.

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

See [Authentication component design](docs/authentication-design.md) for the layout and component map.

## AfeesHost deployment

GitHub Actions runs `yarn check` on pull requests and pushes to `main`.
Successful builds from `main` deploy to the `production` environment.
The workflow can also be run manually from `main`.

1. In AfeesHost cPanel, open **Manage API Tokens** and create a dedicated
   token for GitHub Actions. Standard cPanel API tokens have the same
   permissions as the cPanel account that created them.
2. In GitHub, open the `production` environment and add these settings.

   | Setting | Type | Value |
   | --- | --- | --- |
   | `AFEESHOST_CPANEL_HOST` | Variable | cPanel server hostname, such as `usvip2.afeeshost.com` |
   | `AFEESHOST_CPANEL_USER` | Variable | cPanel account username, such as `oshepayc` |
   | `AFEESHOST_CPANEL_DOCUMENT_ROOT` | Variable | Portal document root relative to the account home, defaults to `public_html` |
   | `AFEESHOST_CPANEL_TOKEN` | Secret | cPanel API token |

3. Run **CI and AfeesHost deploy** from the Actions tab on `main` and
   verify the portal at its HTTPS URL.

The workflow publishes the built frontend to the document root over HTTPS on port 2083 and
uploads `index.html` after its assets. Direct visits to `/login` require the host to serve `index.html` as the SPA fallback. It keeps older hashed assets on the
server so browsers with a previous page can still load them.

## Languages

English is the fallback. English and French use LTR, and Arabic uses RTL. The
browser language sets the initial choice when supported. The language
selector saves the user's preference locally. Translation catalogs live in
`src/shared/i18n/locales, with auth and layout catalogs next to their features`.
