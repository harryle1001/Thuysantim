// Ảnh bìa danh mục shop Tím (vuông 800×800), cùng bộ Tết với banner.
// node bia.mjs → ./xuat/danh-muc/<so>-<ten>.jpg + XEM-TRUOC-danh-muc.jpg
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
const D = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(D, '../..');
const PHI = 1.61803, S = 800;
const url = (p) => pathToFileURL(p).href;
const F = path.join(ROOT, 'nhan/fonts');
const font = (n, w, f) => `@font-face{font-family:${n};font-weight:${w};src:url(${url(path.join(F, f))})}`;
const NEN = url('E:/CLAUDE CODE/flow-ref/le-noel-tet/sach/T2-a.png');
const LOGO = url(path.join(ROOT, 'public/brand/logo-tim-4k/png/logo-tim-1024px-nen-trong.png'));
const SP = (s) => url(path.join(ROOT, 'shopee/spt', s + '.png'));
export const DM = [
  { so: 1, ten: 'khuyen-mai-hot', dong1: 'KHUYẾN MÃI', dong2: 'HOT', nhan: 'Flash sale −15%', sp: ['mix-79', 'vita-c-tat-new', 'clear-12h'], do: true },
  { so: 2, ten: 'mua-thung', dong1: 'MUA THÙNG', dong2: '−30%', nhan: 'Tích hàng cả vụ', sp: ['clear-12h', 'nb-biobest', 'vh-liver-pro'], do: true },
  { so: 3, ten: 'combo-vu-tet', dong1: 'COMBO', dong2: 'VỤ TẾT', nhan: 'Mua kèm −20%', sp: ['vita-c-tat-new', 'mix-79', 'rovazyme'], do: true },
  { so: 4, ten: 'khoang-vitamin', dong1: 'Khoáng', dong2: 'Vitamin', nhan: 'Lột xác, cứng vỏ', sp: ['mix-79', 'vita-c-tat-new', 'vh-canci-milk'] },
  { so: 5, ten: 'vi-sinh-day-ao', dong1: 'Vi sinh', dong2: 'đáy ao', nhan: 'Đáy sạch, giảm khí độc', sp: ['clear-12h', 'rovazyme', 'vh-yucca-c'] },
  { so: 6, ten: 'men-loi-khuan', dong1: 'Men', dong2: 'lợi khuẩn', nhan: 'Hỗ trợ tiêu hóa', sp: ['nb-biobest', 'prozym', 'biotic-99'] },
  { so: 7, ten: 'gan-khoe', dong1: 'Gan', dong2: 'khỏe', nhan: 'Hỗ trợ chức năng gan', sp: ['vh-liver-pro', 'liver-max', 'amin-care'] },
  { so: 8, ten: 'xu-ly-nuoc', dong1: 'Xử lý nước', dong2: 'cắt tảo', nhan: 'Ổn định màu nước', sp: ['vh-dio-99', 'ben-bkc', 'super-cut-alga'] },
];
function html(b) {
  const spH = S * 0.42, by = S * 0.97, bx = S * 0.5;
  const items = b.sp.map((s, i) => { const c = i === 0, h = c ? spH : spH / PHI * 1.236, dx = c ? 0 : (i === 1 ? -1 : 1) * h * 0.78;
    return `<img class=sp src="${SP(s)}" style="height:${h}px;left:${bx + dx}px;top:${by - h}px;z-index:${c ? 3 : 2}">`; }).join('');
  return `<!doctype html><meta charset=utf-8><style>
${font('BVP', 500, 'be-vietnam-pro-vietnamese-500-normal.woff2')}${font('BVP', 700, 'be-vietnam-pro-vietnamese-700-normal.woff2')}
${font('BVPL', 500, 'be-vietnam-pro-latin-500-normal.woff2')}${font('BVPL', 700, 'be-vietnam-pro-latin-700-normal.woff2')}
:root{--phi:${PHI};--tim:#4b1a5e;--do:#b3202a}
*{margin:0;box-sizing:border-box}
body{width:${S}px;height:${S}px;position:relative;overflow:hidden;font-family:BVPL,BVP,sans-serif;
 background:url(${NEN}) 30% 100%/auto 100% no-repeat}
.mo{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,250,240,.92) 0%,rgba(255,250,240,.75) 34%,transparent 56%)}
.sp{position:absolute;transform:translateX(-50%);filter:drop-shadow(0 10px 16px rgba(60,20,20,.35))}
.top{position:absolute;left:0;right:0;top:${26}px;text-align:center}
.br{display:flex;justify-content:center;align-items:center;gap:10px;font-size:16px;font-weight:700;letter-spacing:.24em;color:var(--tim)}
.br img{height:42px}
.d1{display:inline-block;font-size:110px;line-height:1.02;font-weight:700;color:${b.do ? 'var(--do)' : 'var(--tim)'};margin-top:10px;white-space:nowrap;letter-spacing:-.02em}
.d2{display:inline-block;font-size:110px;line-height:1.02;font-weight:700;color:var(--do);white-space:nowrap;letter-spacing:-.02em}
.nhan{display:inline-block;margin-top:16px;font-size:26px;font-weight:700;padding:10px 26px;border-radius:42px;background:var(--tim);color:#fff8e8}
</style><div class=mo></div>${items}
<div class=top><div class=br><img src="${LOGO}">THỦY SẢN TÍM</div><div class=d1>${b.dong1}</div><br><div class=d2>${b.dong2}</div><br><div class=nhan>${b.nhan}</div></div>`;
}
const br = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const pg = await br.newPage({ viewport: { width: S, height: S } });
const out = path.join(D, 'xuat', 'danh-muc'); mkdirSync(out, { recursive: true });
const files = [];
for (const b of DM) {
  const tmp = path.join(D, '_tam.html'); writeFileSync(tmp, html(b)); await pg.goto(url(tmp)); await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => document.querySelectorAll('.d1,.d2').forEach(t => { let f = parseFloat(getComputedStyle(t).fontSize); while (t.scrollWidth > 720 && f > 26) { f -= 2; t.style.fontSize = f + 'px'; } }));
  const f = path.join(out, `${b.so}-${b.ten}.jpg`); await pg.screenshot({ path: f, type: 'jpeg', quality: 90 }); files.push(f);
}
// ảnh xem trước 4×2
await pg.setViewportSize({ width: 1640, height: 820 });
writeFileSync(path.join(D, '_tam.html'), `<body style="margin:0;display:grid;grid-template-columns:repeat(4,400px);gap:10px;padding:5px;background:#eee">${files.map(f => `<img src="${url(f)}" width=400>`).join('')}`);
await pg.goto(url(path.join(D, '_tam.html'))); await pg.waitForTimeout(500);
await pg.screenshot({ path: path.join(D, 'xuat', 'XEM-TRUOC-danh-muc.jpg'), type: 'jpeg', quality: 85 });
await br.close(); console.log(files.join('\n'));
