// Lớp chữ/đồ họa clip VH-YUCCA C (Thủy Sản Tím) -> overlay/png/*.png + layers.json. Chạy: node overlay/render.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PHI = 1.61803;
const TIM = 'D:/CLAUDE CODE/Thuysantim';
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
let _svg = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8'); let _n = 0; _svg = _svg.replace(/fill="#ffffff"/g, () => (_n++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"'));
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(_svg).toString('base64');
const PROD = 'data:image/png;base64,' + readFileSync('sp/yucca-cut.png').toString('base64'); // chai mặt trước, đã tách nền (BiRefNet)
mkdirSync('overlay/png', { recursive: true });

export const OFF = { h1: 0.3, p1: 8.16, p2: 16.0, u1: 21.5, u2: 26.88, u3: 31.7, c1: 35.88 };
const T = JSON.parse(readFileSync('vo/timing.json', 'utf8'));
const W = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const wi = (id, i) => OFF[id] + W[id].words[i].s;
const at = (id, word) => OFF[id] + W[id].words.find((w) => w.w.toLowerCase().startsWith(word)).s;
const endOf = (id) => OFF[id] + W[id].dur;

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const faces = [400, 500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('');

// thang φ: chữ 16 26 42 68 110 178 · khoảng 6 10 16 26 42 68 · đường vàng y = 0.382·1920 ≈ 733, 0.618·1920 ≈ 1187
const CSS = `${faces}
:root{--phi:${PHI};--tim:#5b2a9e;--tim-d:#3a145f;--gold:#c9a45c;--leaf:#7a9a1e;--navy:#13304f}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;font-family:BV,"Segoe UI",sans-serif;color:#fff;overflow:hidden}
.c{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.scrim{position:absolute;inset:0;background:radial-gradient(ellipse 760px 700px at 540px 733px,rgba(20,6,36,.6),rgba(20,6,36,0) 72%)}
.chip{display:inline-block;font-weight:700;font-size:26px;letter-spacing:.12em;padding:10px 26px;border-radius:42px;background:var(--gold);color:#2a1440}
.chip.g{background:var(--leaf);color:#fff}
.h{font-weight:700;line-height:1.25;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6)}
.pill{display:inline-flex;align-items:center;gap:16px;font-weight:700;font-size:42px;line-height:1.35;padding:16px 42px;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim-d);box-shadow:0 10px 42px rgba(0,0,0,.35)}
.pill i{font-style:normal;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--leaf);color:#fff;font-size:28px;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.card{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.45);color:var(--navy)}
.sub{position:absolute;left:100px;right:100px;top:1187px;display:flex;justify-content:center}
.sub span{font-weight:600;font-size:42px;line-height:1.4;padding:10px 26px;border-radius:16px;background:rgba(18,6,32,.78);color:#fff;text-align:center}
.sub b{color:#d9ec8a}
`;
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const layers = [];
const add = (name, start, end, body) => layers.push({ name, start: +start.toFixed(3), end: +end.toFixed(3), body });

// 0 · Hook: tiêu đề mở đầu
const coi = at('h1', 'coi');
const hook = (warn) => `<div class="scrim"></div><div class="c" style="top:${warn ? 420 : 480}px"><div class="chip">SÁNG SỚM RA AO</div>
<div class="h" style="font-size:110px;margin-top:26px">Tôm nổi đầu,<br>tấp mé bờ?</div>
${warn ? '<div class="pill" style="margin-top:42px"><i>!</i>Coi chừng khí độc NH3</div>' : ''}</div>`;
add('hook0', 0.05, coi + 0.262, hook(false));
add('hook1', coi, 8.05, hook(true));

// 1 · Thẻ sản phẩm (ảnh chai thật trên thuysantim.com, chỉ lấy chai mặt trước)
const chiet = at('p1', 'chiết');
add('product', 8.1, chiet + 0.262, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,36,.55),rgba(20,6,36,.15) 42%,rgba(20,6,36,0) 62%)"></div>
<div class="c" style="top:420px"><div class="chip g">THỦY SẢN TÍM · CHAI 1 LÍT</div>
<div class="h" style="font-size:110px;line-height:1.15;margin-top:16px">VH-YUCCA C</div>
<div class="h" style="font-size:42px;font-weight:600">Hấp thu khí độc NH3</div></div>
<div style="position:absolute;left:340px;width:400px;top:1488px;height:68px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,0))"></div>
<img src="${PROD}" style="position:absolute;height:760px;left:50%;transform:translateX(-50%);top:820px;filter:drop-shadow(0 16px 26px rgba(0,0,0,.35))">`);

// 2 · Công dụng / giúp bà con: hiện theo lời đọc, danh sách lớn dần
const list = (title, items, k, top) => `<div class="scrim"></div><div class="c" style="top:${top - k * 42}px"><div class="chip g">${title}</div>${items.slice(0, k + 1).map((q) => `<div class="pill" style="margin-top:26px"><i>${q[0]}</i>${q[1]}</div>`).join('')}</div>`;
const B1 = [['✿', 'Chiết xuất cây Yucca', chiet], ['↓', 'Hút khí độc NH3', at('p1', 'hút')], ['≈', 'Nước ao sạch hơn', at('p1', 'làm')]];
B1.forEach((p, k) => add(`ben${k}`, p[2], k < 2 ? B1[k + 1][2] + 0.262 : 15.65, list('CÔNG DỤNG', B1, k, 520)));
const B2 = [['✓', 'Tôm dễ thở, ăn mạnh', OFF.p2], ['✓', 'Bà con yên tâm', at('p2', 'bà')], ['☾', 'Khỏi thức canh ao', at('p2', 'khỏi')]];
B2.forEach((p, k) => add(`help${k}`, k ? p[2] : 15.6, k < 2 ? B2[k + 1][2] + 0.262 : 21.35, list('GIÚP BÀ CON', B2, k, 520)));

// 3 · Cách dùng + liều
const tat = at('u1', 'tạt');
const use = (two) => `<div class="scrim"></div><div class="c" style="top:${two ? 440 : 480}px"><div class="chip">CÁCH DÙNG</div>
<div class="h" style="font-size:68px;margin-top:26px">1 chai pha với<br>20 lít nước</div>
${two ? '<div class="pill" style="margin-top:42px"><i>≈</i>Tạt đều khắp ao</div>' : ''}</div>`;
add('use0', 21.3, tat + 0.262, use(false));
add('use1', tat, 26.75, use(true));
const dose = (chip, a, b) => `<div class="scrim"></div><div class="c" style="top:440px"><div class="chip">${chip}</div>
<div class="h" style="font-size:178px;line-height:1.1;margin-top:16px">1 lít</div>
<div class="h" style="font-size:68px">cho ${a}</div>${b ? `<div class="pill" style="margin-top:42px"><i>◷</i>${b}</div>` : ''}</div>`;
add('dose1', 26.7, 31.6, dose('DÙNG ĐỊNH KỲ', '4.000 – 6.000 m³', '7 ngày một lần'));
add('dose2', 31.55, 35.75, dose('KHI KHÍ ĐỘC CAO', '3.000 – 4.000 m³', ''));

// 4 · Kêu gọi
add('cta', 35.7, 42.0, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.15),rgba(30,8,52,.62) 50%,rgba(30,8,52,.2))"></div>
<div class="c" style="top:400px"><div class="card" style="width:880px;padding:42px 42px 52px">
<img src="${LOGO}" style="width:178px;height:178px;display:block;margin:0 auto"><div style="font-weight:600;font-size:42px;letter-spacing:.3em;padding-left:.3em;color:#4a044e;margin-top:16px">THỦY SẢN TÍM</div>
<div style="height:3px;width:420px;margin:26px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.2em;color:var(--leaf)">VH-YUCCA C · HÚT KHÍ ĐỘC NH3</div>
<div style="font-weight:700;font-size:68px;line-height:1.3;color:var(--tim)">Tư vấn miễn phí</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:38px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Giao tận ao · Thu tiền khi nhận</div>
<div style="margin-top:26px;font-weight:500;font-size:26px;color:#4b5a70">thuysantim.com</div></div></div>`);

// Phụ đề: một dải cố định trên đường 0.618, mỗi cụm bắt đầu đúng chữ đầu tiên
const SUBS = {
  p1: [['Có <b>VH-YUCCA C</b> của Thủy Sản Tím.', 10], ['Chiết xuất từ cây yucca,', 6], ['hút khí độc NH3,', 6], ['làm nước ao sạch hơn.', 5]],
  p2: [['Tôm dễ thở, khỏe lại, ăn mạnh.', 7], ['Bà con yên tâm,', 4], ['khỏi thức canh ao cả đêm.', 6]],
  u1: [['Cách dùng dễ lắm.', 4], ['Pha 1 chai với 20 lít nước,', 8], ['rồi tạt đều khắp ao.', 5]],
  u2: [['Dùng định kỳ, 1 chai', 5], ['cho 4.000 – 6.000 m³ nước,', 7], ['7 ngày một lần.', 4]],
  u3: [['Khi khí độc cao,', 4], ['tăng lên 1 chai', 4], ['cho 3.000 – 4.000 m³.', 6]],
};
for (const [id, chunks] of Object.entries(SUBS)) {
  let w = 0;
  const starts = chunks.map(([, n]) => { const s = wi(id, w); w += n; return s; });
  if (w !== W[id].words.length) throw new Error(`${id}: ${w} != ${W[id].words.length}`);
  chunks.forEach(([txt], k) => (id === 'p1' && k === 0) || add(`sub_${id}_${k}`, starts[k], k < chunks.length - 1 ? starts[k + 1] : endOf(id) + 0.262, `<div class="sub"><span>${txt}</span></div>`));
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const out = [];
for (const L of layers) {
  await page.setContent(html(L.body), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = `overlay/png/${L.name}.png`;
  await page.screenshot({ path: file, omitBackground: true });
  const bad = await page.evaluate(() => [...document.querySelectorAll('.h,.pill,.chip,.sub span,.card')].map((e) => e.getBoundingClientRect()).filter((r) => r.left < 99 || r.right > 981).length);
  out.push({ file, start: L.start, end: L.end });
  console.log(L.name, L.start, L.end, bad ? `OUT OF SAFE ZONE x${bad}` : '');
}
await browser.close();
writeFileSync('overlay/layers.json', JSON.stringify(out, null, 1));
