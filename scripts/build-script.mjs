// Bundles the snippet that protected sites load as /script.js
import { build } from 'esbuild';

await build({
  entryPoints: ['embed/script.ts'],
  outfile: 'public/script.js',
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2018',
  legalComments: 'none',
});
