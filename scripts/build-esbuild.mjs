import esbuild from 'esbuild';
import sharp from 'sharp';
import { cpSync, mkdirSync, existsSync, rmSync, readdirSync, statSync } from 'fs';
import { resolve, dirname, extname, basename } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root  = resolve(__dir, '..');
const www   = resolve(root, 'www');
const dist  = resolve(root, 'dist');

// Clean + create dist structure
if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
['dist', 'dist/js', 'dist/css', 'dist/img', 'dist/fonts'].forEach(d => {
  mkdirSync(resolve(root, d), { recursive: true });
});

// JS (fichiers source) + CSS en parallèle
await Promise.all([
  esbuild.build({
    entryPoints: [`${www}/js/core.js`],
    bundle: false, minify: true,
    outfile: `${dist}/js/core.js`,
  }),
  esbuild.build({
    entryPoints: [`${www}/js/app.js`],
    bundle: false, minify: true,
    outfile: `${dist}/js/app.js`,
  }),
  esbuild.build({
    entryPoints: [`${www}/js/security.js`],
    bundle: false, minify: true,
    outfile: `${dist}/js/security.js`,
  }),
  esbuild.build({
    entryPoints: [`${www}/js/dynamic-title.js`],
    bundle: false, minify: true,
    outfile: `${dist}/js/dynamic-title.js`,
  }),
  esbuild.build({
    entryPoints: [`${www}/css/global-style.css`],
    bundle: false, minify: true,
    outfile: `${dist}/css/global-style.css`,
  }),
]);

// Libs déjà minifiées — copie directe
for (const lib of ['gsap.min.js', 'ScrollTrigger.min.js', 'lenis.min.js']) {
  cpSync(`${www}/js/${lib}`, `${dist}/js/${lib}`);
}

// HTML + fichiers racine
for (const f of ['index.html', 'mentions-legales.html', 'robots.txt', 'sitemap.xml', 'jobs.json', '.htaccess']) {
  if (existsSync(`${www}/${f}`)) cpSync(`${www}/${f}`, `${dist}/${f}`);
}

// Fonts — copie directe (woff2 déjà optimisé)
const fontsDir = resolve(root, 'fonts');
if (existsSync(fontsDir)) {
  for (const f of readdirSync(fontsDir)) {
    cpSync(resolve(fontsDir, f), resolve(dist, 'fonts', f));
    console.log(`  fonts/${f} → copié`);
  }
}

// Images : JPG/PNG → WebP, puis copie des WebP déjà optimisés
const imgSrc  = resolve(www, 'img');
const imgDest = resolve(dist, 'img');
const allImgs = readdirSync(imgSrc);
const toConvert = allImgs.filter(f => /\.(jpe?g|png)$/i.test(f));
const toCopy    = allImgs.filter(f => /\.webp$/i.test(f));

let totalOrig = 0, totalWeb = 0;
await Promise.all(toConvert.map(async file => {
  const src      = resolve(imgSrc, file);
  const destName = basename(file, extname(file)) + '.webp';
  // Pas de double-conversion si le WebP source existe déjà
  if (toCopy.includes(destName)) return;
  const dest = resolve(imgDest, destName);
  const info = await sharp(src).webp({ quality: 82, effort: 6 }).toFile(dest);
  const orig = statSync(src).size;
  totalOrig += orig;
  totalWeb  += info.size;
  console.log(`  ${file} → ${destName}  ${Math.round(orig/1024)} KB → ${Math.round(info.size/1024)} KB  (-${Math.round((1-info.size/orig)*100)}%)`);
}));

// Copie des WebP déjà optimisés
for (const file of toCopy) {
  cpSync(resolve(imgSrc, file), resolve(imgDest, file));
  console.log(`  ${file} → copié`);
}

if (totalOrig > 0) {
  console.log(`\n  Conversions : ${Math.round(totalOrig/1024)} KB → ${Math.round(totalWeb/1024)} KB (-${Math.round((1-totalWeb/totalOrig)*100)}%)`);
}
console.log('✅ Build prod terminé → dist/');
