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
const SPT = (s) => 'data:image/png;base64,' + readFileSync(`${TIM}/shopee/spt/${s}.png`).toString('base64');
mkdirSync('overlay/png', { recursive: true });

// voice-over line start times in the final mix (must match the audio build)
const OFF = { a1: 0.25, a2: 5.6, b1: 13.2, p1: 17.5, p2: 25.2, p3: 33.6, m1: 42.5, r1: 48.4, c1: 53.5 };
const DUR = { a1: 5.06, a2: 7.33, b1: 4.01, p1: 7.40, p2: 8.09, p3: 8.61, m1: 5.59, r1: 4.83, c1: 5.88 };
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


// 0 · Hook
add('hook', 0.1, 5.5, `<div class="scrim"></div>
<div class="c" style="top:560px"><div class="chip">BỮA ĂN CỦA TÔM</div>
<div class="h" style="font-size:96px;margin-top:42px">Tôm ăn nhiều<br>mà vẫn chậm lớn?</div></div>`);

// 1 · Title
add('title', 13.15, 17.45, `<div class="scrim"></div>
<div class="c" style="top:560px"><div class="chip">THỦY SẢN TÍM GỢI Ý</div>
<div class="h" style="font-size:110px;line-height:1.2;margin-top:26px">3 bước</div>
<div class="h" style="font-size:68px">trộn ăn mỗi ngày</div></div>`);

// 2 · Product cards
const card = (n, slug, name, line, dose, color, a, b) => add('p_' + slug, a, b, `<div class="c" style="top:200px"><div class="card" style="width:820px;padding:42px 42px 42px;display:flex;flex-direction:column;align-items:center">
<div style="display:flex;align-items:center;gap:42px">
<img src="${SPT(slug)}" style="height:560px;display:block;filter:drop-shadow(0 16px 26px rgba(0,0,0,.25))">
<div style="text-align:left;width:320px">
<div style="font-weight:700;font-size:110px;line-height:1;color:${color}">0${n}</div>
<div style="font-weight:700;font-size:26px;letter-spacing:.16em;color:var(--teal);margin-top:16px">THỦY SẢN TÍM</div>
<div style="font-weight:700;font-size:46px;line-height:1.2;white-space:nowrap;color:var(--tim-d)">${name}</div>
<div style="font-weight:500;font-size:30px;line-height:1.4;color:var(--navy);margin-top:10px">${line}</div></div></div>
<div style="display:inline-block;margin-top:26px;font-weight:700;font-size:42px;line-height:1.4;padding:12px 42px;border-radius:42px;background:${color};color:#fff">${dose}</div></div></div>`);
card(1, 'biotic-99', 'BIOTIC 99', 'Lợi khuẩn dạng nước, hỗ trợ tiêu hóa', '3 ml / kg thức ăn', '#d63f8c', 17.4, 25.15);
card(2, 'amin-care', 'AMIN CARE', 'Đạm cá, acid amin thiết yếu', '3–5 ml / kg thức ăn', '#e8862a', 25.1, 33.55);
card(3, 'liver-max', 'LIVER - MAX', 'Sorbitol · Methionine · Betaine, hỗ trợ chức năng gan tụy', '10 ml / kg thức ăn', '#c9333f', 33.5, 42.45);

// 3 · How to mix: steps appear on their words
const steps = [['1', 'Hòa với chút nước sạch', at('m1', 'hòa')], ['2', 'Trộn đều lên thức ăn', at('m1', 'trộn')], ['3', 'Để yên 15 phút rồi cho ăn', at('m1', 'để')]];
steps.forEach((p, k) => {
  const end = k < steps.length - 1 ? steps[k + 1][2] + 0.262 : 48.35;
  const list = steps.slice(0, k + 1).map((q) => `<div class="pill" style="margin-top:26px"><i>${q[0]}</i>${q[1]}</div>`).join('');
  add('mix' + k, k ? p[2] : 42.45, end, `<div class="scrim"></div><div class="c" style="top:${560 - k * 52}px"><div class="chip">CÁCH TRỘN</div>${list}</div>`);
});

// 4 · Result
add('result', 48.35, 53.45, `<div class="scrim"></div><div class="c" style="top:560px"><div class="chip">KẾT QUẢ</div>
<div class="h" style="font-size:96px;margin-top:26px">Tôm ăn đều<br>hấp thụ tốt</div>
<div class="pill" style="margin-top:42px"><i>✓</i>Ao nhẹ gánh · người nuôi nhẹ lòng</div></div>`);

// 5 · CTA (no phone number)
add('cta', 53.45, 60.6, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.15),rgba(30,8,52,.62) 50%,rgba(30,8,52,.2))"></div>
<div class="c" style="top:330px"><div class="card" style="width:880px;padding:42px 42px 52px">
<img src="${LOGO}" style="width:178px;height:178px;display:block;margin:0 auto"><div style="font-weight:600;font-size:42px;letter-spacing:.3em;padding-left:.3em;color:#4a044e;margin-top:16px">THỦY SẢN TÍM</div>
<div style="height:3px;width:420px;margin:26px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="display:flex;justify-content:center;gap:26px;margin-bottom:16px"><img src="${SPT('biotic-99')}" style="height:260px"><img src="${SPT('amin-care')}" style="height:260px"><img src="${SPT('liver-max')}" style="height:260px"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.2em;color:var(--teal)">TINH HOA SINH HỌC</div>
<div style="font-weight:700;font-size:68px;line-height:1.3;color:var(--tim)">Tư vấn miễn phí</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:38px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Giao tận ao</div>
<div style="margin-top:26px;font-weight:500;font-size:30px;color:#4b5a70">thuysantim.com</div></div></div>`);

// Subtitles — one fixed band
const SUBS = {
  a2: ['Mỗi ngày, bà con đổ xuống ao', 'bao nhiêu là thức ăn.', 'Tôm hấp thụ được bao nhiêu,', 'mới là điều quyết định.'],
  p1: ['<b>BIOTIC 99</b>, lợi khuẩn dạng nước.', '3 ml cho mỗi ký thức ăn,', 'giúp tôm tiêu hóa tốt hơn.'],
  p2: ['<b>AMIN CARE</b>, đạm cá', 'và acid amin thiết yếu.', '3–5 ml mỗi ký,', 'tôm bắt mồi nhanh, ham ăn.'],
  p3: ['<b>LIVER - MAX</b>, bổ sung sorbitol,', 'methionine, betaine,', 'hỗ trợ chức năng gan tụy.', '10 ml mỗi ký.'],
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
