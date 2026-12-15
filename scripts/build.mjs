// Static site generator for Gravity Park. Zero dependencies: `node scripts/build.mjs`
// Output: docs/ (GitHub Pages-ready). Images in docs/assets/img are produced by scripts/images.py
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setContext } from './lib.mjs';
import { NEWS_TO_PROGRESS, EXTRA_NEWS, ARTICLES, SITE } from './content.mjs';
import home from './pages/home.mjs';
import { flatsPage, flatDetail, parkingPage } from './pages/flats.mjs';
import * as P from './pages/content-pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'docs');
const read = (f) => JSON.parse(fs.readFileSync(path.join(SRC, 'data', f), 'utf8'));

const flats = read('flats.json');
const parkings = read('parkings.json');
const progress = read('progress.json');
const documents = read('documents.json');
const news = [...read('news.json').map(({ bodyHtml, images, video, ...n }) => n), ...EXTRA_NEWS];
const manifestPath = path.join(OUT, 'assets', 'img', 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const version = Date.now().toString(36);
const data = { flats, parkings, progress, documents, news };

// clean output (keep generated images)
fs.mkdirSync(path.join(OUT, 'assets', 'img'), { recursive: true });
for (const entry of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (entry.name === 'assets') continue;
  fs.rmSync(path.join(OUT, entry.name), { recursive: true, force: true });
}

// copy static assets (css/js/fonts/brand)
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, e.name), d = path.join(to, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
for (const dir of ['css', 'js', 'fonts', 'brand']) {
  fs.rmSync(path.join(OUT, 'assets', dir), { recursive: true, force: true });
  copyDir(path.join(SRC, 'assets', dir), path.join(OUT, 'assets', dir));
}
fs.copyFileSync(path.join(SRC, 'assets', 'placeholder.svg'), path.join(OUT, 'assets', 'img', 'placeholder.svg'));

const pages = [];
function write(route, render) {
  const depth = route === '' || route === '404.html' ? 0 : route.split('/').filter(Boolean).length;
  setContext({ depth, manifest, version, path: route });
  let html = render();
  if (route === '404.html') {
    // 404 is served from any URL: resolve assets against the site root at runtime
    html = html.replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<script>(function(){var h=location.hostname,p=location.pathname.split('/');var b=/github\\.io$/.test(h)&&p[1]?'/'+p[1]+'/':'/';document.write('<base href="'+b+'">');})();</script>`);
  }
  const file = route.endsWith('.html') ? path.join(OUT, route) : path.join(OUT, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (route !== '404.html') pages.push(route);
}

write('', () => home(data));
write('flats/', () => flatsPage(data));
for (const f of flats) write(`flats/${f.id}/`, () => flatDetail(f, data));
write('parking/', () => parkingPage(data));
write('about/', () => P.about(data));
write('energy/', () => P.energy(data));
write('technology/', () => P.technology(data));
write('general-plan/', () => P.generalPlan(data));
write('gallery/', () => P.gallery(data));
write('construction/', () => P.construction(data));
for (const p of progress) write(`construction/${p.slug}/`, () => P.constructionDetail(p, data));
write('terms/', () => P.terms(data));
write('news/', () => P.newsList(data));
for (const n of news) {
  if (NEWS_TO_PROGRESS[n.slug]) continue;
  if (!ARTICLES[n.slug]) { console.warn('  ! no article body for', n.slug); continue; }
  write(`news/${n.slug}/`, () => P.article(n, data));
}
write('documents/', () => P.documents(data));
write('developer/', () => P.developer(data));
write('contacts/', () => P.contacts(data));
write('404.html', () => P.notFound(data));

// data for client-side features
fs.mkdirSync(path.join(OUT, 'assets', 'data'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets', 'data', 'flats-lite.json'), JSON.stringify(flats.map((f) => ({ r: f.rooms, p: f.price }))));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.domain}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE.domain}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

console.log(`Built ${pages.length + 1} pages → docs/  (images in manifest: ${Object.keys(manifest).length})`);
