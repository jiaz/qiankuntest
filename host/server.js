const express = require('express');
const path = require('path');
const fetch = require('node-fetch');

const NAV_SSR_URL = process.env.NAV_SSR_URL || 'http://localhost:7101/fragment';
const CONTENT_SSR_URL = process.env.CONTENT_SSR_URL || 'http://localhost:7201/fragment';
const NAV_ENTRY = process.env.NAV_ENTRY || 'http://localhost:7101/index.html';
const CONTENT_ENTRY = process.env.CONTENT_ENTRY || 'http://localhost:7201/index.html';

const app = express();
const port = process.env.PORT || 7000;

app.use('/static', express.static(path.join(__dirname, 'dist')));

async function fetchFragment(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load fragment from ${url}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

app.get('/', async (req, res) => {
  try {
    const [nav, content] = await Promise.all([
      fetchFragment(NAV_SSR_URL),
      fetchFragment(CONTENT_SSR_URL)
    ]);

    const microFrontendData = {
      nav,
      content
    };

    const microFrontendConfig = {
      nav: { entry: NAV_ENTRY },
      content: { entry: CONTENT_ENTRY }
    };

    res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Qiankun SSR Integration</title>
    <style>
      :root { font-family: Arial, Helvetica, sans-serif; background-color: #f5f7fa; color: #1f2933; }
      body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; }
      header { background: linear-gradient(90deg, #2563eb, #7c3aed); color: white; padding: 1.5rem 2rem; box-shadow: 0 2px 8px rgba(37, 99, 235, 0.35); }
      header h1 { margin: 0; font-size: 1.75rem; }
      main { flex: 1; display: flex; gap: 1.5rem; padding: 1.5rem 2rem 2.5rem; box-sizing: border-box; }
      .panel { background: white; border-radius: 16px; box-shadow: 0 15px 35px rgba(15, 23, 42, 0.08); padding: 1.5rem; display: flex; flex-direction: column; }
      .panel--nav { width: 280px; flex-shrink: 0; }
      .panel--content { flex: 1; }
      footer { text-align: center; padding: 1rem 2rem 2rem; color: #64748b; font-size: 0.85rem; }
      @media (max-width: 960px) {
        main { flex-direction: column; }
        .panel--nav { width: 100%; }
      }
    </style>
  </head>
  <body>
    <header>
      <h1>Qiankun React SSR Microfrontends</h1>
    </header>
    <main>
      <section id="nav-panel" class="panel panel--nav" aria-label="Navigation panel">
        ${nav.html}
      </section>
      <section id="content-panel" class="panel panel--content" aria-label="Content panel">
        ${content.html}
      </section>
    </main>
    <footer>Navigation and content panels are rendered independently by dedicated SSR micro frontends.</footer>
    <script>window.__MICRO_FRONTEND_DATA__ = ${JSON.stringify(microFrontendData)};</script>
    <script>window.__MICRO_FRONTEND_CONFIG__ = ${JSON.stringify(microFrontendConfig)};</script>
    <script src="/static/main.js"></script>
  </body>
</html>`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Failed to render micro frontends. Please ensure the navigation and content servers are running.');
  }
});

app.listen(port, () => {
  console.log(`Host server listening on http://localhost:${port}`);
});
