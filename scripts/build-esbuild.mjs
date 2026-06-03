import esbuild from 'esbuild';
import { cpSync, mkdirSync, existsSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root  = resolve(__dir, '..');
const www   = resolve(root, 'www');
const dist  = resolve(root, 'dist');

// Clean + create dist structure
if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
['dist', 'dist/js', 'dist/css', 'dist/img'].forEach(d => {
  mkdirSync(resolve(root, d), { recursive: true });
});

await Promise.all([
  // core.js — canvas + thème, vanilla, zéro dépendance
  esbuild.build({
    entryPoints: [`${www}/js/core.js`],
    bundle: false,
    minify: true,
    outfile: `${dist}/js/core.js`,
  }),

  // bundle.js — GSAP + Lenis + toutes les animations scroll
  esbuild.build({
    entryPoints: [`${www}/js/scripts.js`],
    bundle: true,
    format: 'iife',
    minify: true,
    sourcemap: false,
    outfile: `${dist}/js/bundle.js`,
  }),

  // security.js — standalone, sans dépendance
  esbuild.build({
    entryPoints: [`${www}/js/security.js`],
    bundle: false,
    minify: true,
    outfile: `${dist}/js/security.js`,
  }),

  // CSS
  esbuild.build({
    entryPoints: [`${www}/css/global-style.css`],
    bundle: false,
    minify: true,
    outfile: `${dist}/css/global-style.css`,
  }),
]);

// Copy static assets
cpSync(`${www}/img`,       `${dist}/img`,       { recursive: true });
cpSync(`${www}/index.html`, `${dist}/index.html`);

console.log('✅ Build prod terminé → dist/');
