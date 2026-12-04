/**
 * Optional static pre-render so every route ships crawlable HTML.
 * Usage:  npm run build && npm run prerender      (or: npm run build:seo)
 * Needs Playwright's Chromium once:  npx playwright install chromium
 * It serves ./dist locally, visits each route, and writes the rendered HTML to dist/<route>/index.html.
 */
import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const routes = ['/', '/about', '/capabilities', '/infrastructure', '/quality', '/gallery', '/contact', '/privacy', '/terms'];
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.mp4': 'video/mp4', '.webm': 'video/webm', '.ico': 'image/x-icon', '.glb': 'model/gltf-binary' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost').pathname;
  let file = path.join(root, url);
  try {
    const st = await fs.stat(file);
    if (st.isDirectory()) file = path.join(file, 'index.html');
  } catch {
    file = path.join(root, 'index.html'); // SPA fallback
  }
  try {
    const data = await fs.readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});

await new Promise((r) => server.listen(4173, r));
const browser = await chromium.launch();
const page = await browser.newPage();
for (const route of routes) {
  await page.goto(`http://localhost:4173${route}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('main h1');
  const html = '<!DOCTYPE html>\n' + (await page.evaluate(() => document.documentElement.outerHTML));
  const out = route === '/' ? path.join(root, 'index.html') : path.join(root, route, 'index.html');
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html);
  console.log('prerendered', route);
}
await browser.close();
server.close();
