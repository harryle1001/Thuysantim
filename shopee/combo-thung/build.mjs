// Poster "Combo thùng · giá sỉ giảm 30% · Freeship" cho Shopee THỦY SẢN TÍM.
// Chạy từ Thuysantim/: node shopee/combo-thung/build.mjs [lọc-tên] → shopee/combo-thung/xuat/*.jpg (+ 4k/*.png)
// Giá combo = giá thùng × 0,7. Ảnh SP: public/images/sp/<slug>.webp (bao bì thật, chép vào sp/).
// Mọi số đo theo φ = 1.61803. Không ghi hotline/web trên ảnh (Shopee cấm dẫn khách ra ngoài sàn).
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const PHI = 1.61803;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const TIM = path.resolve(HERE, '../..');
// trang dựng bằng setContent không đọc được file:// → nhúng ảnh/font dạng data URI
const MIME = { webp: 'image/webp', woff2: 'font/woff2', jpg: 'image/jpeg', png: 'image/png' };
const durl = (f) => `data:${MIME[f.split('.').pop()]};base64,` + readFileSync(f).toString('base64');
const url = (p) => durl(path.resolve(HERE, p));
const F = (n) => durl(`${TIM}/nhan/fonts/${n}`);
const GIAM = 0.3;

// Giá = giá đang đăng trên Shopee 02/12/2026 × số trong thùng (MIX 79, VITA C còn NET × 3; 4 SP kia NET × 3,3).
const SP = [
  ['mix-79', 'MIX 79', 'Khoáng tạt ao', 'Thùng 5 gói × 5 kg', 5 * 135000],
  ['vita-c-tat-new', 'VITA C TAT NEW', 'Vitamin C tạt, chống sốc', 'Thùng 5 gói × 5 kg', 5 * 210000],
  ['clear-12h', 'CLEAR 12H', 'Vi sinh xử lý đáy, nhớt bạt', 'Thùng 30 gói × 227 g', 30 * 313500],
  ['liver-max', 'LIVER - MAX', 'Hỗ trợ bồi bổ gan', 'Thùng 20 chai × 1 lít', 20 * 264000],
  ['ben-copper-500', 'BEN COPPER 500', 'Xử lý tảo, ổn định màu nước', 'Thùng 20 chai × 1 lít', 20 * 643500],
  ['nb-biobest', 'NB BIOBEST', 'Lợi khuẩn trộn thức ăn', 'Thùng 30 gói × 500 g', 30 * 214500],
].map(([slug, ten, cd, thung, gia]) => ({ slug, ten, cd, thung, gia, moi: Math.round(gia * (1 - GIAM)), so: +thung.match(/\d+/)[0], dv: thung.split(' ')[2] }));
const vnd = (n) => n.toLocaleString('vi-VN') + 'đ';
writeFileSync(path.join(HERE, 'gia-combo.json'), JSON.stringify(SP, null, 2));

const svgW = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8');
const svgG = svgW.replace(/fill="#ffffff"/g, 'fill="#e8cf8f"');
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(svgG).toString('base64');

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const FACES = [500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('');

const CSS = `${FACES}
:root{--phi:${PHI};--tim:#4a044e;--tim2:#86198f;--deep:#1e0b3a;--gold:#c9a45c;--gold2:#e8cf8f;--red:#e11d48}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:BV,sans-serif;color:#2a0d3a;-webkit-font-smoothing:antialiased}
.cv{position:relative;overflow:hidden;background:linear-gradient(135deg,#ffffff 0%,#f7f3fa 38.2%,#efe7f5 100%)}
.panel{position:absolute;overflow:hidden;background:radial-gradient(ellipse 90% 80% at 30% 30%,#86198f 0%,#4a044e 61.8%,#1e0b3a 100%);color:#fff}
.ring{position:absolute;border-radius:50%;border:1.5px solid rgba(232,207,143,.3)}
.brand{display:flex;align-items:center;gap:16px;font-weight:700;letter-spacing:.26em;font-size:16px;color:var(--gold2)}
.brand img{width:68px;height:68px}
.k{font-weight:600;letter-spacing:.26em;font-size:16px;color:var(--gold2)}
.h{font-weight:700;line-height:1.05}
.pct{font-weight:700;line-height:.9;background:linear-gradient(180deg,#f8e7b5,#c9a45c);-webkit-background-clip:text;color:transparent}
.ship{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(90deg,#0e9f6e,#0b7a55);color:#fff;font-weight:700;border-radius:999px;letter-spacing:.06em}
.ship svg{flex:none}
.cta{display:inline-block;background:linear-gradient(135deg,#f3dc9f,#c9a45c);color:#2a0d3a;font-weight:700;border-radius:999px}
.card{position:absolute;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 16px 42px rgba(74,4,78,.14);display:flex;flex-direction:column}
.card .im{position:relative;background:#ece6ed center/contain no-repeat}
.card .tag{position:absolute;top:16px;right:16px;background:var(--red);color:#fff;font-weight:700;border-radius:10px;padding:6px 10px;font-size:16px}
.card .bd{flex:1;display:flex;flex-direction:column;justify-content:center}
.nm{font-weight:700;color:var(--tim);white-space:nowrap}
.mu{color:#6b5a78;font-weight:500;white-space:nowrap}
.old{color:#9a8aa6;text-decoration:line-through;font-weight:500;white-space:nowrap}
.new{font-weight:700;color:var(--red);white-space:nowrap}
.note{font-weight:500;color:rgba(255,255,255,.82)}`;

const TRUCK = (s, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`;
const page = (w, h, body) => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="cv" style="width:${w}px;height:${h}px">${body}</div></body></html>`;

// thẻ sản phẩm: ảnh + tên + quy cách thùng + giá combo + giá gạch
function card(p, x, y, w, h, s) {
  const ih = Math.round(h * 0.618);
  return `<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
    <div class="im" style="height:${ih}px;background-size:${C === 3 ? 'cover' : 'contain'};background-image:url(${url(`sp/${p.slug}.webp`)})"><div class="tag">-30%</div></div>
    <div class="bd" style="padding:${s.pad}px ${s.pad + 6}px;gap:${s.gap}px">
      <div class="nm" style="font-size:${s.nm}px">${p.ten}</div>
      <div class="mu" style="font-size:${s.mu}px">${p.thung}</div>
      <div style="display:flex;align-items:baseline;gap:${s.gap + 6}px">
        <span class="new" style="font-size:${s.nw}px">${vnd(p.moi)}</span>
        <span class="old" style="font-size:${s.mu}px">${vnd(p.gia)}</span></div>
    </div></div>`;
}

const D = [];
const C = SP.length > 4 ? 3 : 2; // số cột lưới
// 1) Banner trượt 2000×1000: trái 38.2% bảng tím, phải 61.8% lưới
{
  const W = 2000, H = 1000, L = Math.round(W * 0.382), pad = 42, gap = 26;
  const cw = Math.floor((W - L - pad * 2 - gap * (C - 1)) / C), ch = Math.floor((H - pad * 2 - gap) / 2);
  const cards = SP.map((p, i) => card(p, L + pad + (i % C) * (cw + gap), pad + Math.floor(i / C) * (ch + gap), cw, ch, { pad: 16, gap: 6, nm: 26, mu: 16, nw: 32 })).join('');
  D.push(['banner-combo-thung-2000x1000', W, H, `
    <div class="panel" style="left:0;top:0;width:${L}px;height:${H}px;padding:68px">
      <div class="ring" style="width:1100px;height:1100px;left:-420px;top:280px"></div>
      <div class="ring" style="width:680px;height:680px;left:260px;top:-340px"></div>
      <div class="brand"><img src="${LOGO}">THỦY SẢN TÍM</div>
      <div class="k" style="margin-top:68px">CHƯƠNG TRÌNH MÙA KHÔ</div>
      <div class="h" style="font-size:68px;margin-top:16px">Combo thùng<br>giá sỉ</div>
      <div style="display:flex;align-items:flex-end;gap:16px;margin-top:16px"><span style="font-size:42px;font-weight:700;color:var(--gold2);padding-bottom:26px">GIẢM</span><span class="pct" style="font-size:178px">30%</span></div>
      <div class="ship" style="margin-top:26px;font-size:26px;padding:16px 26px">${TRUCK(32)}FREESHIP · GIẢM TỚI 150K PHÍ SHIP</div>
      <div class="note" style="position:absolute;left:68px;right:68px;bottom:68px;font-size:26px;line-height:1.618">Mua nguyên thùng, giá như đại lý.<br><span class="cta" style="font-size:26px;padding:10px 26px;margin-top:16px">Chat với shop để đặt</span></div>
    </div>${cards}`]);
}
// 2) Vuông 1200×1200: trên 38.2% dải tím, dưới 61.8% lưới
{
  const W = 1200, H = 1200, T = Math.round(H * 0.382), pad = 42, gap = 16;
  const cw = Math.floor((W - pad * 2 - gap * (C - 1)) / C), ch = Math.floor((H - T - pad - gap - 26) / 2);
  const cards = SP.map((p, i) => card(p, pad + (i % C) * (cw + gap), T + 26 + Math.floor(i / C) * (ch + gap), cw, ch, { pad: 10, gap: 4, nm: 23, mu: 16, nw: 26 })).join('');
  D.push(['poster-combo-thung-1200x1200', W, H, `
    <div class="panel" style="left:0;top:0;width:${W}px;height:${T}px;padding:42px 68px">
      <div class="ring" style="width:900px;height:900px;left:560px;top:-300px"></div>
      <div class="brand"><img src="${LOGO}" style="width:42px;height:42px">THỦY SẢN TÍM</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px">
        <div><div class="k">CHƯƠNG TRÌNH MÙA KHÔ</div><div class="h" style="font-size:68px;margin-top:10px">Combo thùng<br>giá sỉ</div></div>
        <div style="text-align:right"><div style="font-size:26px;font-weight:700;color:var(--gold2);letter-spacing:.16em">GIẢM</div><div class="pct" style="font-size:178px">30%</div></div>
      </div>
      <div class="ship" style="position:absolute;left:68px;bottom:26px;font-size:20px;padding:10px 26px">${TRUCK(26)}FREESHIP · GIẢM TỚI 150K PHÍ SHIP</div>
    </div>${cards}`]);
}
// 3) Ảnh bìa combo cho từng sản phẩm 1200×1200 (ảnh 1 của deal trên Shopee)
for (const p of SP) {
  const W = 1200, H = 1200, L = Math.round(W * 0.618);
  D.push([`combo-${p.slug}-1200`, W, H, `
    <div style="position:absolute;left:0;top:0;width:${L}px;height:${H}px;background:#ece6ed url(${url(`sp/${p.slug}.webp`)}) center/cover no-repeat"></div>
    <div class="panel" style="left:${L}px;top:0;width:${W - L}px;height:${H}px;padding:68px 42px;display:flex;flex-direction:column;gap:16px">
      <div class="ring" style="width:700px;height:700px;left:-120px;top:620px"></div>
      <div class="brand" style="letter-spacing:.2em"><img src="${LOGO}" style="width:42px;height:42px">THỦY SẢN TÍM</div>
      <div class="k" style="margin-top:42px">COMBO THÙNG GIÁ SỈ</div>
      <div class="h" style="font-size:42px">${p.ten}</div>
      <div class="note" style="font-size:20px">${p.cd}</div>
      <div style="font-size:20px;font-weight:600;color:var(--gold2);margin-top:10px">${p.thung}</div>
      <div style="display:flex;align-items:flex-end;gap:10px"><span style="font-size:26px;font-weight:700;color:var(--gold2);padding-bottom:16px">GIẢM</span><span class="pct" style="font-size:110px">30%</span></div>
      <div class="old" style="font-size:26px;color:rgba(255,255,255,.6)">${vnd(p.gia)}</div>
      <div style="font-size:42px;font-weight:700;color:#fff">${vnd(p.moi)}</div>
      <div style="font-size:20px;font-weight:600;color:var(--gold2)">chỉ ${vnd(Math.round(p.moi / p.so / 100) * 100)}/${p.dv}</div>
      <div class="ship" style="margin-top:auto;font-size:16px;padding:10px 16px;align-self:flex-start">${TRUCK(26)}FREESHIP · GIẢM TỚI 150K</div>
    </div>`]);
}

const OUT = path.join(HERE, 'xuat'); mkdirSync(path.join(OUT, '4k'), { recursive: true });
const only = process.argv[2];
const browser = await chromium.launch();
for (const [name, w, h, body] of D) {
  if (only && !name.includes(only)) continue;
  const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 3840 / Math.max(w, h) });
  await pg.setContent(page(w, h, body), { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.fonts.ready);
  const png = path.join(OUT, '4k', `${name}.png`), jpg = path.join(OUT, `${name}.jpg`);
  await pg.screenshot({ path: png });
  await pg.close();
  for (const q of [2, 4, 6]) {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-vf', `scale=${w}:${h}:flags=lanczos`, '-q:v', String(q), jpg]);
    if (statSync(jpg).size < 2e6) break;
  }
  console.log(name, (statSync(jpg).size / 1e6).toFixed(2) + ' MB');
}
await browser.close();
