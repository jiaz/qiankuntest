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
const port = process.env.PORT || 7201;

app.use('/dist', express.static(path.resolve(__dirname, 'dist')));

function createContentData() {
  return {
    title: 'Team Productivity Overview',
    subtitle: 'Weekly snapshot of your distributed team',
    highlights: [
      { label: 'Active Projects', value: 12 },
      { label: 'Tasks Completed', value: 287 },
      { label: 'Open Issues', value: 34 }
    ],
    summary:
      'Productivity increased by 12% compared to last week. Collaboration between design and engineering teams is at an all-time high, with an 18% increase in cross-team commits.'
  };
}

function renderFragment() {
  const data = createContentData();
  const markup = renderToString(React.createElement(App, data));
  return {
    html: `<div id="content-app">${markup}</div>`,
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
    <title>Content Micro App</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" />
    <style>
      body { margin: 0; font-family: 'Inter', sans-serif; background: radial-gradient(circle at top, #0f172a, #020617); color: #e2e8f0; min-height: 100vh; display: flex; justify-content: center; align-items: center; }
      .preview { max-width: 720px; padding: 2rem; }
    </style>
  </head>
  <body>
    <div class="preview">
      ${fragment.html}
    </div>
    <script>window.__CONTENT_DATA__ = ${JSON.stringify(fragment.data)};</script>
    <script src="/dist/entry.js"></script>
  </body>
</html>`);
});

app.listen(port, () => {
  console.log(`Content micro frontend listening on http://localhost:${port}`);
});
