// Banner trang trí shop Tím "Vụ Tết an tâm" cho 3 sàn.
// node banner.mjs            → dựng toàn bộ bộ banner trong cau-hinh.json vào ./xuat/<Sàn>/
// Nền: Flow T2-a (đèn lồng đỏ, bục trống), SP = ảnh tách nền thật (shopee/spt), chữ bên phải theo φ.
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(D, '../..');
const PHI = 1.61803;
const url = (p) => pathToFileURL(p).href;
const F = path.join(ROOT, 'nhan/fonts');
const font = (n, w, f) => `@font-face{font-family:${n};font-weight:${w};src:url(${url(path.join(F, f))})}`;
const NEN = url('E:/CLAUDE CODE/flow-ref/le-noel-tet/sach/T2-a.png');
const LOGO = url(path.join(ROOT, 'public/brand/logo-tim-4k/png/logo-tim-1024px-nen-trong.png'));
const SP = (s) => url(path.join(ROOT, 'shopee/spt', s + '.png'));
const cfg = JSON.parse(readFileSync(path.join(D, 'cau-hinh.json'), 'utf8'));

function html(b, W, H) {
  // nền 16:9 phủ theo chiều ngang, mặt bục (y≈0.585 ảnh gốc) đặt ở 0.80H
  const bgH = W * 900 / 1600, matBuc = 0.585 * bgH;
  const y0 = Math.min(0, Math.max(H - bgH, 0.80 * H - matBuc));
  const by = matBuc + y0;                       // mặt bục trên banner
  const bx = 0.315 * W;                         // tâm bục
  const spH = H * 0.618 * 0.92;                        // SP chính cao 61,8% khung
  const items = b.sp.map((s, i) => {
    const chinh = i === 0, h = chinh ? spH : spH / PHI * 1.236;
    const dx = chinh ? 0 : (i === 1 ? -1 : 1) * h * 0.62;
    return `<img class=sp src="${SP(s)}" style="height:${h}px;left:${bx + dx}px;top:${by - h + H * 0.05}px;z-index:${chinh ? 3 : 2}">`;
  }).join('');
  const x = Math.round(W * 0.5), cw = W - x - 42;
  const s = H / 600;                            // thang chữ theo chiều cao (600 = chuẩn)
  return `<!doctype html><meta charset=utf-8><style>
${font('BVP', 500, 'be-vietnam-pro-vietnamese-500-normal.woff2')}${font('BVP', 700, 'be-vietnam-pro-vietnamese-700-normal.woff2')}
${font('BVPL', 500, 'be-vietnam-pro-latin-500-normal.woff2')}${font('BVPL', 700, 'be-vietnam-pro-latin-700-normal.woff2')}
:root{--phi:${PHI};--tim:#4b1a5e;--do:#b3202a;--vang:#e8b84a}
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:BVPL,BVP,sans-serif;color:var(--tim);
 background:url(${NEN}) 0 ${y0}px/100% auto no-repeat}
.mo{position:absolute;inset:0;background:linear-gradient(90deg,transparent 42%,rgba(255,250,240,.55) 58%,rgba(255,250,240,.82) 100%)}
.sp{position:absolute;transform:translateX(-50%);filter:drop-shadow(0 ${10*s}px ${16*s}px rgba(60,20,20,.35))}
.col{position:absolute;left:${x}px;top:0;bottom:0;width:${cw}px;display:flex;flex-direction:column;justify-content:center;gap:${10*s}px}
.br{display:flex;align-items:center;gap:${10*s}px;font-size:${16*s}px;font-weight:700;letter-spacing:.24em;color:var(--tim)}
.br img{height:${42*s}px}
.tieu{white-space:nowrap;font-size:${(b.co||68)*s}px;line-height:1.08;font-weight:700;color:var(--do);letter-spacing:-.01em;transform-origin:left}
.phu{font-size:${26*s}px;line-height:1.35;font-weight:500;color:#5a2e6e}
.chips{display:flex;flex-wrap:wrap;gap:${10*s}px;margin-top:${6*s}px}
.chip{font-size:${16*s}px;font-weight:700;padding:${8*s}px ${16*s}px;border-radius:${42*s}px;background:var(--do);color:#fff8e8}
.chip.v{background:transparent;color:var(--tim);border:2px solid var(--tim)}
.ngay{font-size:${16*s}px;font-weight:700;letter-spacing:.08em;color:var(--tim);margin-top:${6*s}px}
.ngay b{color:var(--do)}
</style><div class=mo></div>${items}
<div class=col><div class=br><img src="${LOGO}">THỦY SẢN TÍM</div>
<div class=tieu>${b.tieu}</div>${b.phu ? `<div class=phu>${b.phu.replace(/ (\S+)$/, '\u00a0$1')}</div>` : ''}
<div class=chips>${(b.chips || []).map((c, i) => `<span class="chip${i ? ' v' : ''}">${c}</span>`).join('')}</div>
${b.ngay ? `<div class=ngay>${b.ngay}</div>` : ''}</div>`;
}

const br = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const pg = await br.newPage();
for (const [san, o] of Object.entries(cfg)) {
  mkdirSync(path.join(D, 'xuat', san), { recursive: true });
  for (const [W, H] of o.co) for (const b of o.banner) {
    await pg.setViewportSize({ width: W, height: H });
    const tmp = path.join(D, '_tam.html'); writeFileSync(tmp, html(b, W, H)); await pg.goto(url(tmp), { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    // co chữ tiêu đề nếu tràn cột
    await pg.evaluate(() => { const t = document.querySelector('.tieu'), c = document.querySelector('.col');
      let f = parseFloat(getComputedStyle(t).fontSize); while (t.scrollWidth > c.clientWidth && f > 26) { f -= 2; t.style.fontSize = f + 'px'; }
 });
    const ra = path.join(D, 'xuat', san, `${san}_${b.ten}_${W}x${H}.jpg`);
    await pg.screenshot({ path: ra, type: 'jpeg', quality: 92 });
    console.log(ra);
  }
}
await br.close();
