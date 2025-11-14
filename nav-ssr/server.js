require('@babel/register')({
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: 'current'
        }
      }
    ],
    ['@babel/preset-react', { runtime: 'automatic' }]
  ]
});

const express = require('express');
const path = require('path');
const React = require('react');
const { renderToString } = require('react-dom/server');
const App = require('./src/App').default;

const app = express();
const port = process.env.PORT || 7101;

app.use('/dist', express.static(path.resolve(__dirname, 'dist')));

function createNavigationData() {
  return {
    items: [
      { label: 'Dashboard', href: '#dashboard' },
      { label: 'Reports', href: '#reports' },
      { label: 'Team', href: '#team' },
      { label: 'Settings', href: '#settings' }
    ],
    activeItem: 'Dashboard'
  };
}

function renderFragment() {
  const data = createNavigationData();
  const markup = renderToString(React.createElement(App, data));
  return {
    html: `<div id="nav-app">${markup}</div>`,
    data
  };
}

app.get('/fragment', (req, res) => {
  res.json(renderFragment());
});

app.get('/', (req, res) => {
  const fragment = renderFragment();
  res.send(`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Navigation Micro App</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" />
    <style>
      body { margin: 0; font-family: 'Inter', sans-serif; background: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
      .preview { max-width: 320px; }
    </style>
  </head>
  <body>
    <div class="preview">
      ${fragment.html}
    </div>
    <script>window.__NAV_DATA__ = ${JSON.stringify(fragment.data)};</script>
    <script src="/dist/entry.js"></script>
  </body>
</html>`);
});

app.listen(port, () => {
  console.log(`Navigation micro frontend listening on http://localhost:${port}`);
});
