const esbuild = require('esbuild');
const path = require('path');

esbuild
  .build({
    entryPoints: [path.resolve(__dirname, 'src', 'main.js')],
    bundle: true,
    outfile: path.resolve(__dirname, 'dist', 'main.js'),
    format: 'iife',
    platform: 'browser',
    sourcemap: true
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
