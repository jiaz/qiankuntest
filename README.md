# Qiankun React SSR Micro Frontends

This project demonstrates how to compose multiple React-based SSR micro frontends with [qiankun](https://qiankun.umijs.org/). The host application renders a navigation panel and a content panel that are server-side rendered by their own Node/React services before being hydrated on the client by qiankun.

## Project structure

- `host/` – Express host responsible for assembling SSR fragments from the micro frontends and orchestrating them in the browser via qiankun.
- `nav-ssr/` – Navigation panel micro frontend that renders a navigation menu on the server and hydrates on the client.
- `content-ssr/` – Content panel micro frontend that renders analytics-style content on the server and hydrates on the client.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

   > **Note:** the project uses npm workspaces. Running the command from the repository root installs dependencies for every package.

2. Build the browser bundles for each workspace:

   ```bash
   npm run --workspace nav-ssr build
   npm run --workspace content-ssr build
   npm run --workspace host build
   ```

3. Start the micro frontend servers (navigation and content) in separate terminals:

   ```bash
   npm run --workspace nav-ssr start
   npm run --workspace content-ssr start
   ```

4. Start the host application:

   ```bash
   npm run --workspace host start
   ```

5. Visit `http://localhost:7000` to see the composed SSR page. The host retrieves pre-rendered HTML from each micro frontend, injects it into the shell, and then qiankun hydrates both panels in the browser.

## Environment variables

All services accept optional overrides for ports and micro frontend entry URLs via environment variables:

- `host` supports `PORT`, `NAV_SSR_URL`, `CONTENT_SSR_URL`, `NAV_ENTRY`, and `CONTENT_ENTRY`.
- Each micro frontend supports `PORT` to change its listening port.

## Development tips

- The micro frontends expose SSR fragments at `/fragment`, returning `{ html, data }` payloads that the host embeds in its initial response.
- The same fragment HTML is also served in their standalone `/` route alongside an auto-hydrating bundle so they can be developed independently.
- Qiankun hydrates both panels via `loadMicroApp`, passing the SSR payload back into each micro frontend so `hydrateRoot` can preserve the server-rendered markup.
