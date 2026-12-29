// Draws the home screen icons from the same butterfly and flower as the app. Needs Playwright.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
globalThis.document = { querySelector() {}, querySelectorAll: () => [] };
const { DEFS, figure } = await import('../js/art.js');
const b = await chromium.launch(), out = new URL('../icons/', import.meta.url).pathname;
for (const [name, size, k] of [['icon-512', 512, 1], ['icon-192', 192, 1], ['apple-touch-icon', 180, 1], ['maskable-512', 512, .8]]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>body{margin:0;--sky1:#ffe58a;--sky2:#ffd95e;--leaf:#4c8f58;--leaf2:#33734a;--vein:#8fc284}svg{display:block}</style>${DEFS}<svg width="${size}" height="${size}" viewBox="-100 -100 200 200"><rect x="-100" y="-100" width="200" height="200" fill="url(#sky)"/><g transform="scale(${k})"><g transform="translate(-4 34)"><use href="#lf" transform="rotate(-158) scale(.72)"/><use href="#lf" transform="rotate(150) scale(.66 -.66)"/><use href="#lf" transform="rotate(28) scale(.68)"/><use href="#lf" transform="rotate(92) scale(.5)"/><use href="#flower" transform="scale(1.24)"/></g><g transform="translate(6 -14) rotate(-10) scale(.86)">${figure('blue')}</g></g></svg>`);
  await p.screenshot({ path: `${out}${name}.png` });
  await p.close();
}
await b.close();
