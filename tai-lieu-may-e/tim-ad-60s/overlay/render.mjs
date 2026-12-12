// Text/graphic layers for the 60 s Thủy Sản Tím company film (what Tím brings to farmers).
// Each layer -> transparent 1080x1920 PNG + overlay/layers.json [{file,start,end}]. Run from tim-ad-60s/: node overlay/render.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PHI = 1.61803;
const TIM = 'D:/CLAUDE CODE/Thuysantim';
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
const LOGO = 'data:image/png;base64,' + readFileSync(`${TIM}/public/brand/thuysantim-lockup-transparent-4k.png`).toString('base64');
const PROD = 'data:image/webp;base64,' + readFileSync(`${TIM}/public/img/products/clear-12h.webp`).toString('base64');
mkdirSync('overlay/png', { recursive: true });

// voice-over line start times (must match build-final.mjs)
const OFF = { a1: 2.6, a2: 7.7, b1: 13.9, b2: 21.8, b3: 28.6, b4: 35.9, b5: 41.9, c1: 45.3, c2: 50.2 };
const DUR = { a1: 3.84, a2: 4.72, b1: 6.64, b2: 5.52, b3: 6.08, b4: 4.8, b5: 2.16, c1: 3.36, c2: 5.68 };
const T = JSON.parse(readFileSync('vo/timing.json', 'utf8'));
const W = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const at = (id, word) => OFF[id] + W[id].words.find((w) => w.w.toLowerCase().startsWith(word)).s;

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const faces = [400, 500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('') + `
@font-face{font-family:CG;font-style:italic;font-weight:500;src:url(${F('cormorant-garamond-vietnamese-500-italic.woff2')});unicode-range:${VI}}
@font-face{font-family:CG;font-style:italic;font-weight:500;src:url(${F('cormorant-garamond-latin-500-italic.woff2')});unicode-range:${LA}}`;

// φ scales — type 16 26 42 68 110, space 6 10 16 26 42 68 110
const CSS = `${faces}
:root{--phi:${PHI};--tim:#5b2a9e;--tim-d:#3a145f;--gold:#c9a45c;--teal:#0e9f8e;--navy:#13304f}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;font-family:BV,"Segoe UI",sans-serif;color:#fff;overflow:hidden}
.c{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.scrim{position:absolute;inset:0;background:radial-gradient(ellipse 780px 660px at 540px 740px,rgba(20,6,36,.58),rgba(20,6,36,0) 72%)}
.top{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,36,.62),rgba(20,6,36,0) 42%)}
.chip{display:inline-block;font-weight:700;font-size:26px;letter-spacing:.12em;padding:10px 26px;border-radius:42px;background:var(--gold);color:#2a1440}
.num{font-weight:700;font-size:110px;line-height:1;color:var(--gold);text-shadow:0 6px 26px rgba(0,0,0,.5)}
.h{font-weight:700;line-height:1.35;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6)}
.pill{display:inline-flex;align-items:center;gap:16px;font-weight:700;font-size:42px;line-height:1.35;padding:16px 42px;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim-d);box-shadow:0 10px 42px rgba(0,0,0,.35)}
.pill i{font-style:normal;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--tim);color:#fff;font-size:28px;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.card{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.45);color:var(--navy)}
.bub{max-width:700px;font-weight:600;font-size:34px;line-height:1.4;padding:20px 30px;border-radius:30px;text-align:left;box-shadow:0 10px 32px rgba(0,0,0,.3)}
.sub{position:absolute;left:100px;right:100px;top:1290px;display:flex;justify-content:center}
.sub span{font-weight:600;font-size:42px;line-height:1.4;padding:10px 26px;border-radius:16px;background:rgba(18,6,32,.78);color:#fff;text-align:center}
.sub b{color:#f3d48a}
`;
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const layers = [];
const add = (name, start, end, body) => layers.push({ name, start: +start.toFixed(3), end: +end.toFixed(3), body });
const head = (n, title, top = 300) => `<div class="top"></div><div class="c" style="top:${top}px"><div class="num">${n}</div><div class="h" style="font-size:68px;margin-top:16px">${title}</div></div>`;

// Opening title
add('open', 0.3, 2.55, `<div class="scrim"></div><div class="c" style="top:600px"><div class="chip">THỦY SẢN TÍM</div>
<div class="h" style="font-size:96px;margin-top:42px">Đồng hành<br>cùng người nuôi</div></div>`);

// Brand card
add('brand', 7.6, 13.8, `<div class="c" style="top:560px"><div class="card" style="width:880px;padding:42px">
<img src="${LOGO}" style="width:760px;display:block;margin:0 auto">
<div style="height:3px;width:420px;margin:26px auto 16px;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-family:CG,serif;font-style:italic;font-size:52px;line-height:1.3;color:var(--tim)">Từ phòng thí nghiệm<br>đến từng ao nuôi</div></div></div>`);

// 01 · biological products — pills appear on the spoken word
const p1 = [['✿', 'Men vi sinh', at('b1', 'men')], ['◆', 'Khoáng chất', at('b1', 'khoáng')], ['❦', 'Thảo dược', at('b1', 'thảo')]];
p1.forEach((p, k) => {
  const end = k < p1.length - 1 ? p1[k + 1][2] + 0.262 : 21.75;
  const list = p1.slice(0, k + 1).map((q) => `<div class="pill" style="margin-top:26px"><i>${q[0]}</i>${q[1]}</div>`).join('');
  add(`v1_${k}`, k ? p[2] : 13.85, end, `${head('01', 'Sinh học chọn lọc')}<div class="c" style="top:640px">${list}</div>`);
});

// 02 · certified factory + registered products
add('v2', 21.75, 28.55, `${head('02', 'Nhà máy đạt chuẩn')}<div class="c" style="top:640px"><div class="card" style="width:760px;padding:26px;display:flex;gap:26px;align-items:center;text-align:left">
<img src="${PROD}" style="width:260px;height:260px;object-fit:cover;border-radius:26px">
<div><div style="font-weight:700;font-size:26px;letter-spacing:.14em;color:var(--teal)">MÃ SỐ CÔNG BỐ</div>
<div style="font-weight:700;font-size:52px;line-height:1.25;color:var(--tim)">CLEAR 12H</div>
<div style="font-weight:600;font-size:34px;line-height:1.4">02-014385</div>
<div style="font-weight:500;font-size:26px;line-height:1.4;color:#4b5a70">Sản xuất tại Củ Chi, TP.HCM</div></div></div></div>`);

// 03 · free technician advice via Zalo (illustrative chat)
const chat1 = `<div class="bub" style="align-self:flex-end;background:#e7f1ff;color:#13304f">Ảnh tôm + chỉ số nước ao</div>`;
const chat2 = `<div class="bub" style="align-self:flex-start;margin-top:16px;background:#fff;color:#3a145f"><b style="color:#0e9f8e;font-size:26px;letter-spacing:.08em">KỸ THUẬT VIÊN TÍM</b><br>Hướng dẫn xử lý đúng theo ao</div>`;
const v3 = (two) => `${head('03', 'Kỹ thuật viên tư vấn<br>miễn phí')}<div class="c" style="top:720px"><div style="width:760px;display:flex;flex-direction:column">${chat1}${two ? chat2 : ''}</div>
<div class="chip" style="margin-top:26px;background:#0068ff;color:#fff">QUA ZALO</div></div>`;
const z2 = at('b3', 'gửi') + 1.6;
add('v3_0', 28.55, z2 + 0.262, v3(false));
add('v3_1', z2, 35.85, v3(true));

// 04 · dose by pond (worked from the CLEAR 12H label: 15–20 L per 1.000 m³ for lined ponds)
add('v4', 35.85, 41.85, `${head('04', 'Tính liều đúng theo ao')}<div class="c" style="top:660px"><div class="card" style="width:760px;padding:34px 42px">
<div style="font-weight:600;font-size:30px;color:#4b5a70">Ao bạt 3.000 m² × sâu 1,5 m</div>
<div style="font-weight:700;font-size:52px;line-height:1.3;color:var(--navy)">= 4.500 m³ nước</div>
<div style="height:2px;background:#e3dcef;margin:16px 0"></div>
<div style="font-weight:600;font-size:30px;color:var(--teal)">CLEAR 12H đã ủ, mỗi lần</div>
<div style="font-weight:700;font-size:68px;line-height:1.25;color:var(--tim)">68 – 90 lít</div>
<div style="font-weight:500;font-size:26px;color:#4b5a70">Không thừa, không thiếu · đúng giai đoạn</div></div></div>`);

// 05 · delivery
add('v5', 41.85, 45.25, `${head('05', 'Giao tận ao')}<div class="c" style="top:640px"><div class="pill"><i>✓</i>Thu tiền khi nhận</div></div>`);

// Outcome
add('out', 45.25, 50.1, `<div class="scrim"></div><div class="c" style="top:620px"><div class="h" style="font-size:96px;line-height:1.3">Ao ổn định<br>Tôm lớn đều</div>
<div class="chip" style="margin-top:42px">VỮNG VÀNG MÙA VỤ</div></div>`);

// End card
add('end', 50.1, 60, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.15),rgba(30,8,52,.62) 50%,rgba(30,8,52,.2))"></div>
<div class="c" style="top:420px"><div class="card" style="width:880px;padding:42px 42px 52px">
<img src="${LOGO}" style="width:760px;display:block;margin:0 auto">
<div style="font-family:CG,serif;font-style:italic;font-size:46px;line-height:1.3;color:var(--tim);margin-top:16px">Tinh hoa sinh học, vững vàng mùa vụ</div>
<div style="height:3px;width:420px;margin:26px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.2em;color:var(--teal)">HOTLINE · ZALO</div>
<div style="font-weight:700;font-size:110px;line-height:1.2;color:var(--tim)">1900 252 667</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:36px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Tư vấn miễn phí · Giao tận ao</div>
<div style="margin-top:26px;font-weight:500;font-size:30px;color:#4b5a70">thuysantim.com</div></div></div>`);

// Subtitles — fixed band, not on the end card
const SUBS = {
  a1: ['Mỗi vụ tôm là mồ hôi, công sức,', 'và cả vốn liếng của bà con.'],
  a2: ['<b>Thủy Sản Tím</b> ra đời', 'để đồng hành cùng người nuôi,', 'từ phòng thí nghiệm đến từng ao nuôi.'],
  b1: ['Sản phẩm sinh học chọn lọc:', 'men vi sinh, khoáng chất, thảo dược,', 'giúp tôm cá khỏe từ gốc,', 'bớt phụ thuộc kháng sinh.'],
  b2: ['Sản xuất tại nhà máy đạt chuẩn ở Củ Chi,', 'mỗi sản phẩm đều có', 'mã số công bố rõ ràng.'],
  b3: ['Kỹ thuật viên tư vấn miễn phí theo từng ao.', 'Gửi ảnh tôm, chỉ số nước qua Zalo,', 'là có hướng dẫn.'],
  b4: ['Tính liều đúng theo ao,', 'dùng đúng giai đoạn, không lãng phí,', 'giảm chi phí mỗi vụ.'],
  b5: ['Và giao tận ao, thu tiền khi nhận.'],
  c1: ['Ao ổn định, tôm lớn đều,', 'bà con yên tâm tới ngày thu hoạch.'],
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
  const bad = await page.evaluate(() => [...document.querySelectorAll('.h,.pill,.chip,.sub span,.card,.bub')].map((e) => e.getBoundingClientRect()).filter((r) => r.left < 99 || r.right > 981).length);
  out.push({ file, start: L.start, end: L.end });
  console.log(L.name, L.start, L.end, bad ? `OUT OF SAFE ZONE x${bad}` : '');
}
await browser.close();
writeFileSync('overlay/layers.json', JSON.stringify(out, null, 1));
