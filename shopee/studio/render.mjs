// Ảnh Shopee studio 1200×1200: cảnh ghép (ghep.py) + chữ bên phải 38,2%.
// node shopee/studio/render.mjs <canh.png> <ra.jpg> '<json {ten, phu, quy, giam}>'
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [canh, ra, js] = process.argv.slice(2);
const o = JSON.parse(js);
o.ten = o.ten.replace(/ - /g, '\u00a0\u2011\u00a0').replace(/-/g, '\u2011').replace(/ (\S{1,2})$/, '\u00a0$1'); // không ngắt dòng giữa tên
o.phu = o.phu.replace(/ (\S+)$/, '\u00a0$1'); // tránh 1 chữ mồ côi cuối dòng
const PHI = 1.61803;
const W = 1200, COL = Math.round(W * (1 - 1 / PHI)); // 458 = 38,2%
const F = path.resolve('nhan/fonts');
const font = (n, w, f) => `@font-face{font-family:${n};font-weight:${w};src:url(${pathToFileURL(path.join(F, f))})}`;
const html = `<!doctype html><meta charset=utf-8><style>
${font('BVP', 500, 'be-vietnam-pro-vietnamese-500-normal.woff2')}${font('BVP', 700, 'be-vietnam-pro-vietnamese-700-normal.woff2')}
${font('BVPL', 500, 'be-vietnam-pro-latin-500-normal.woff2')}${font('BVPL', 700, 'be-vietnam-pro-latin-700-normal.woff2')}
:root{--phi:${PHI};--tim:#4b1a5e;--san:#ef6b5b}
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${W}px;position:relative;overflow:hidden;font-family:BVPL,BVP,sans-serif;color:var(--tim)}
.bg{position:absolute;inset:0;width:100%;height:100%}
.col{position:absolute;right:42px;top:178px;width:${COL - 68}px;display:flex;flex-direction:column;gap:16px}
.br{font-size:16px;font-weight:700;letter-spacing:.26em}
.ten{font-size:68px;line-height:1.05;font-weight:700;letter-spacing:-.01em}
.phu{font-size:26px;line-height:1.38;font-weight:500;color:#6b3f80}
.quy{align-self:flex-start;font-size:16px;font-weight:700;letter-spacing:.08em;padding:10px 26px;border-radius:42px;border:2px solid var(--tim)}
.badge{position:absolute;right:68px;top:${W - 178 - 288}px;width:288px;height:178px;border-radius:110px;background:var(--san);color:#fff;
 display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 16px 42px rgba(239,107,91,.35)}
.badge b{font-size:26px;letter-spacing:.2em;font-weight:700}
.badge i{font-style:normal;font-size:68px;line-height:1;font-weight:700}
.chat{position:absolute;right:68px;bottom:68px;font-size:16px;font-weight:700;letter-spacing:.16em;color:var(--tim)}
</style><img class=bg src="${pathToFileURL(path.resolve(canh))}">
<div class=col><div class=br>THỦY SẢN TÍM</div><div class=ten id=ten>${o.ten}</div><div class=phu>${o.phu}</div><div class=quy>${o.quy}</div></div>
${o.giam ? `<div class=badge><b>GIẢM</b><i>${o.giam}%</i></div>` : ""}<div class=chat>CHAT VỚI SHOP ĐỂ ĐƯỢC TƯ VẤN</div>`;
const tmp = path.resolve(ra + '.html');
writeFileSync(tmp, html);
const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: W, height: W } });
await p.goto(pathToFileURL(tmp).href);
await p.evaluate(async () => {
  await document.fonts.ready;
  const t = document.getElementById('ten'), c = t.parentElement;
  let s = 68; // co chữ tên theo bậc φ nếu tràn cột
  while ((t.scrollWidth > c.clientWidth + 1) && s > 42) { s -= 2; t.style.fontSize = s + 'px'; }
});
await p.screenshot({ path: ra, type: 'jpeg', quality: 90 });
await b.close();
console.log('ok', ra);
