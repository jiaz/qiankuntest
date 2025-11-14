const esbuild = require('esbuild');
const path = require('path');

esbuild
  .build({
    entryPoints: [path.resolve(__dirname, 'src', 'bootstrap.jsx')],
    bundle: true,
    outfile: path.resolve(__dirname, 'dist', 'entry.js'),
    format: 'iife',
    globalName: 'contentMicroApp',
    platform: 'browser',
    sourcemap: true,
    loader: {
      '.js': 'jsx',
      '.jsx': 'jsx'
    }
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
