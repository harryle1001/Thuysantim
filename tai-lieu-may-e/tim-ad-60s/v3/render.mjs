// Renders every block of v3/scene.json as a transparent 1080x1920 PNG (one per block, products split per highlight)
// and writes v3/layers.json [{file,start,end}]. Run from tim-ad-60s/: node v3/render.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { css, blockHtml, FX } from './scene-lib.mjs';
import { assets, fontFaces } from './assets.mjs';

const scene = JSON.parse(readFileSync('v3/scene.json', 'utf8'));
const A = assets();
rmSync('v3/png', { recursive: true, force: true });
mkdirSync('v3/png', { recursive: true });
const page0 = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}${css(fontFaces('file'))}</style></head><body><div class="stg">${inner}</div></body></html>`;

const jobs = [];
for (const b of scene.blocks) {
  if (b.hidden) continue;
  if (b.kind === 'prods' && b.hl?.length) {
    const cuts = b.hl.map((h) => Math.max(h.t, b.t0)).filter((t) => t < b.t1);
    cuts.forEach((t, i) => jobs.push({ name: `${b.id}-${i}`, b, t: t + 0.01, start: t, end: i < cuts.length - 1 ? cuts[i + 1] + 0.262 : b.t1, fade: i === 0 }));
  } else jobs.push({ name: b.id, b, t: b.t0, start: b.t0, end: b.t1, fade: true });
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const out = [];
for (const j of jobs) {
  await page.setContent(page0(blockHtml(j.b, A, j.t)), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = `v3/png/${j.name}.png`;
  await page.screenshot({ path: file, omitBackground: true });
  if (!FX.includes(j.b.kind)) {
    const r = await page.evaluate(() => { const e = document.querySelector('[data-id]'); const r = e.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; });
    if (r[0] < 99 || r[1] > 981) console.log('  ! ngoài vùng an toàn điện thoại:', j.name, r.map(Math.round).join(','));
  }
  out.push({ file, start: +j.start.toFixed(3), end: +j.end.toFixed(3), fx: FX.includes(j.b.kind) });
}
await browser.close();
writeFileSync('v3/layers.json', JSON.stringify(out, null, 1));
console.log('layers', out.length);
