// Renders every text/graphic layer of the Thủy Sản Tím dry-season ad as a transparent 1080x1920 PNG
// and writes layers.json [{file,start,end}] for ffmpeg. Run from tim-ad-mua-kho/: node overlay/render.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PHI = 1.61803;
const TIM = 'D:/CLAUDE CODE/Thuysantim';
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
let _svg = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8'); let _n = 0; _svg = _svg.replace(/fill="#ffffff"/g, () => (_n++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"')); // new TIM logo (plum)
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(_svg).toString('base64');
const PROD = 'data:image/webp;base64,' + readFileSync(`${TIM}/public/img/products/clear-12h.webp`).toString('base64');
mkdirSync('overlay/png', { recursive: true });

// voice-over line start times in the final mix (must match the audio build)
const OFF = { h1: 0.2, p1: 4.3, s1: 12.0, s2: 20.25, v1: 25.3, c1: 30.35 };
const DUR = { h1: 3.79, p1: 7.41, s1: 7.93, s2: 4.76, v1: 4.76, c1: 4.61 };
const T = JSON.parse(readFileSync('vo/timing.json', 'utf8'));
const W = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const at = (id, word) => OFF[id] + W[id].words.find((w) => w.w.toLowerCase().startsWith(word)).s;

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const faces = [400, 500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('');

// φ scales — type 16 26 42 68 110, space 6 10 16 26 42 68 110
const CSS = `${faces}
:root{--phi:${PHI};--tim:#5b2a9e;--tim-d:#3a145f;--gold:#c9a45c;--teal:#0e9f8e;--navy:#13304f}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;font-family:BV,"Segoe UI",sans-serif;color:#fff;overflow:hidden}
.c{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.scrim{position:absolute;inset:0;background:radial-gradient(ellipse 760px 640px at 540px 780px,rgba(20,6,36,.58),rgba(20,6,36,0) 72%)}
.chip{display:inline-block;font-weight:700;font-size:26px;letter-spacing:.12em;padding:10px 26px;border-radius:42px;background:var(--gold);color:#2a1440}
.h{font-weight:700;line-height:1.35;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6)}
.pill{display:inline-flex;align-items:center;gap:16px;font-weight:700;font-size:42px;line-height:1.35;padding:16px 42px;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim-d);box-shadow:0 10px 42px rgba(0,0,0,.35)}
.pill i{font-style:normal;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--tim);color:#fff;font-size:28px;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.card{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.45);color:var(--navy)}
.sub{position:absolute;left:100px;right:100px;top:1290px;display:flex;justify-content:center}
.sub span{font-weight:600;font-size:42px;line-height:1.4;padding:10px 26px;border-radius:16px;background:rgba(18,6,32,.78);color:#fff;text-align:center}
.sub b{color:#f3d48a}
`;
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const layers = [];
const add = (name, start, end, body) => layers.push({ name, start: +start.toFixed(3), end: +end.toFixed(3), body });

// 0 · Hook (no subtitles on the hook)
add('hook', 0.1, 4.2, `<div class="scrim"></div>
<div class="c" style="top:560px"><div class="chip">ĐÁY BẠT NHỚT · NƯỚC NẶNG MÙI</div>
<div class="h" style="font-size:96px;margin-top:42px">Ao bạn có<br>bị vậy không?</div></div>`);

// 1 · Problem: each chip appears on its spoken word, earlier chips stay, list grows upward
const probs = [['☀', 'Nắng gắt', at('p1', 'nắng')], ['≈', 'Độ mặn tăng', at('p1', 'mặn')], ['✿', 'Tảo phát rồi tàn', at('p1', 'tảo')], ['!', 'Mùn đáy · khí độc', at('p1', 'mùn')]];
probs.forEach((p, k) => {
  const end = k < probs.length - 1 ? probs[k + 1][2] + 0.262 : 11.95;
  const list = probs.slice(0, k + 1).map((q) => `<div class="pill" style="margin-top:26px"><i>${q[0]}</i>${q[1]}</div>`).join('');
  add(`prob${k}`, k ? p[2] : 4.3, end, `<div class="scrim"></div><div class="c" style="top:${560 - k * 52}px"><div class="chip">MÙA KHÔ</div>${list}</div>`);
});

// 2 · Product card (real pack photo from thuysantim.com)
add('product', 12.0, 15.45, `<div class="c" style="top:250px"><div class="card" style="width:760px;padding:26px 42px 42px">
<img src="${PROD}" style="width:660px;height:600px;object-fit:cover;object-position:50% 50%;display:block;margin:0 auto;border-radius:26px">
<div style="font-weight:700;font-size:26px;letter-spacing:.16em;color:var(--teal);margin-top:16px">THỦY SẢN TÍM</div>
<div style="font-weight:700;font-size:96px;line-height:1.2;color:var(--tim)">CLEAR 12H</div>
<div style="font-weight:500;font-size:34px;line-height:1.4;color:var(--navy)">Vi sinh xử lý đáy ao, làm sạch nhớt bạt</div></div></div>`);

// 3 · How to brew
add('brew', 15.4, 20.25, `<div class="scrim"></div><div class="c" style="top:520px"><div class="chip">CÁCH Ủ</div>
<div class="h" style="font-size:68px;margin-top:26px">1 gói + 3 kg đường<br>+ 50 lít nước</div>
<div class="pill" style="margin-top:42px"><i>◎</i>Sục khí 12 – 24 giờ</div></div>`);

// 4 · Dose
add('dose', 20.2, 25.3, `<div class="scrim"></div><div class="c" style="top:470px"><div class="chip">AO LÓT BẠT</div>
<div class="h" style="font-size:150px;line-height:1.2;margin-top:16px">15–20 lít</div>
<div class="h" style="font-size:68px">cho 1.000 m³ nước</div>
<div style="margin-top:26px;font-weight:600;font-size:30px;line-height:1.4;padding:10px 26px;border-radius:26px;background:rgba(18,6,32,.6)">Ao đất: 10–15 lít / 1.000 m³ · tạt khi có nắng</div></div>`);

// 5 · Proof
const v1b = OFF.v1 + 1.3;
const proof = (two) => `<div class="scrim"></div><div class="c" style="top:${two ? 480 : 520}px"><div class="chip">SAU 2–3 NGÀY</div>
<div class="h" style="font-size:68px;margin-top:26px">Test lại khí độc NH3</div>
<div class="pill" style="margin-top:42px"><i>✓</i>Đáy sạch nhớt</div>${two ? '<div class="pill" style="margin-top:26px"><i>✓</i>Khí độc giảm</div>' : ''}</div>`;
add('proof0', 25.25, v1b + 0.262, proof(false));
add('proof1', v1b, 30.35, proof(true));

// 6 · CTA
add('cta', 30.3, 36.4, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.15),rgba(30,8,52,.62) 50%,rgba(30,8,52,.2))"></div>
<div class="c" style="top:430px"><div class="card" style="width:880px;padding:42px 42px 52px">
<img src="${LOGO}" style="width:200px;height:200px;display:block;margin:0 auto"><div style="font-weight:600;font-size:42px;letter-spacing:.3em;padding-left:.3em;color:#4a044e;margin-top:16px">THỦY SẢN TÍM</div>
<div style="height:3px;width:420px;margin:26px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.2em;color:var(--teal)">TINH HOA SINH HỌC</div>
<div style="font-weight:700;font-size:68px;line-height:1.3;color:var(--tim)">Tư vấn miễn phí</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:38px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Giao tận ao · Thu tiền khi nhận</div>
<div style="margin-top:26px;font-weight:500;font-size:30px;color:#4b5a70">thuysantim.com</div></div></div>`);

// Subtitles — one fixed band, not on hook / CTA
const SUBS = {
  p1: ['Mùa khô nắng gắt, độ mặn tăng,', 'tảo phát rồi tàn nhanh.', 'Mùn đáy tích tụ, khí độc sinh ra,', 'tôm yếu dần.'],
  s1: ['Dùng ngay <b>CLEAR 12H</b> của Thủy Sản Tím.', 'Một gói ủ với 3 kg đường, 50 lít nước,', 'sục khí 12 tiếng.'],
  s2: ['Với ao lót bạt, tạt 15–20 lít', 'cho 1.000 m³ nước.'],
  v1: ['Đáy sạch nhớt, khí độc giảm.', '2–3 ngày sau, test lại là thấy.'],
};
for (const [id, chunks] of Object.entries(SUBS)) {
  const len = chunks.map((c) => c.replace(/<[^>]+>/g, '').length), tot = len.reduce((a, b) => a + b, 0);
  let t = OFF[id];
  chunks.forEach((c, k) => {
    const d = ((DUR[id] - 0.2) * len[k]) / tot, end = k === chunks.length - 1 ? OFF[id] + DUR[id] + 0.15 : t + d;
    add(`sub_${id}_${k}`, t, end, `<div class="sub"><span>${c}</span></div>`);
    t += d;
  });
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
  out.push({ file, start: L.start, end: L.end, sub: L.name.startsWith('sub') });
  console.log(L.name, L.start, L.end, bad ? `OUT OF SAFE ZONE x${bad}` : '');
}
await browser.close();
writeFileSync('overlay/layers.json', JSON.stringify(out, null, 1));
