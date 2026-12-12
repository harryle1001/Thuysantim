// v2 layers for the Thủy Sản Tím company film: NEW logo only (TIM circle, nhan/logo-tim.svg), slower healing VO (vo2),
// 3-product scene on a clean background (no footage behind). Run from tim-ad-60s/: node overlay/render2.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PHI = 1.61803;
const TIM = 'D:/CLAUDE CODE/Thuysantim';
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
const b64 = (p, t) => `data:${t};base64,` + readFileSync(p).toString('base64');
let _svg = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8'); let _n = 0; _svg = _svg.replace(/fill="#ffffff"/g, () => (_n++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"')); // file is the white version; use its own plum gradients
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(_svg).toString('base64');
const P = { clear: b64('sp/clear.png', 'image/png'), mix: b64('sp/mix.png', 'image/png'), hepa: b64('sp/hepa.png', 'image/png') };
rmSync('overlay/png', { recursive: true, force: true });
mkdirSync('overlay/png', { recursive: true });

// voice-over line start times (must match build-final.mjs)
const OFF = { a1: 1.8, a2: 8.2, b1: 13.5, p0: 21.3, p1: 23.9, p2: 27.6, p3: 31.8, b3: 36.4, b4: 41.5, b5: 44.8, c1: 48.3, c2: 52.7 };
const T = JSON.parse(readFileSync('vo2/timing.json', 'utf8'));
const W = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const DUR = Object.fromEntries(T.segments.map((s) => [s.id, s.dur]));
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
:root{--phi:${PHI};--tim:#4a044e;--tim2:#6b2a8e;--gold:#c9a45c;--teal:#0e9f8e;--navy:#1e0b3a}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;font-family:BV,"Segoe UI",sans-serif;color:#fff;overflow:hidden}
.c{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.scrim{position:absolute;inset:0;background:radial-gradient(ellipse 780px 660px at 540px 740px,rgba(20,6,36,.55),rgba(20,6,36,0) 72%)}
.top{position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,36,.6),rgba(20,6,36,0) 42%)}
.chip{display:inline-block;font-weight:700;font-size:26px;letter-spacing:.12em;padding:10px 26px;border-radius:42px;background:var(--gold);color:#2a1440}
.num{font-weight:700;font-size:110px;line-height:1;color:var(--gold);text-shadow:0 6px 26px rgba(0,0,0,.5)}
.h{font-weight:700;line-height:1.35;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6)}
.pill{display:inline-flex;align-items:center;gap:16px;font-weight:700;font-size:42px;line-height:1.35;padding:16px 42px;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim);box-shadow:0 10px 42px rgba(0,0,0,.35)}
.pill i{font-style:normal;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--tim2);color:#fff;font-size:28px;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.card{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.4);color:var(--navy)}
.bub{max-width:700px;font-weight:600;font-size:34px;line-height:1.4;padding:20px 30px;border-radius:30px;text-align:left;box-shadow:0 10px 32px rgba(0,0,0,.3)}
.sub{position:absolute;left:100px;right:100px;top:1290px;display:flex;justify-content:center}
.sub span{font-weight:600;font-size:42px;line-height:1.4;padding:10px 26px;border-radius:16px;background:rgba(18,6,32,.78);color:#fff;text-align:center}
.sub b{color:#f3d48a}
.brand{display:flex;flex-direction:column;align-items:center}
.brand .nm{font-weight:600;font-size:42px;letter-spacing:.3em;color:var(--tim);margin-top:26px;padding-left:.3em}
.brand .sl{font-family:CG,serif;font-style:italic;font-size:42px;line-height:1.3;color:#a8823c;margin-top:10px}
.stage{position:absolute;inset:0;background:radial-gradient(ellipse 900px 900px at 540px 860px,#ffffff 0%,#f4eff9 55%,#e9e0f3 100%)}
.arc{position:absolute;border-radius:50%;border-style:solid}
.prods{position:absolute;left:100px;right:100px;top:600px;height:600px;display:flex;justify-content:center;align-items:flex-end;gap:26px}
.pr{display:flex;flex-direction:column;align-items:center}
.pr img{display:block;filter:drop-shadow(0 26px 26px rgba(40,10,60,.22))}
.pr .n{font-weight:700;font-size:30px;color:var(--tim);margin-top:16px;white-space:nowrap}
.pr.dim{opacity:.38}
`;
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const layers = [];
const add = (name, start, end, body) => layers.push({ name, start: +start.toFixed(3), end: +end.toFixed(3), body });
const head = (n, title, top = 300) => `<div class="top"></div><div class="c" style="top:${top}px"><div class="num">${n}</div><div class="h" style="font-size:68px;margin-top:16px">${title}</div></div>`;
const brand = (size, tag) => `<div class="brand"><img src="${LOGO}" style="width:${size}px;height:${size}px"><div class="nm">THỦY SẢN TÍM</div>${tag ? '<div class="sl">Tinh hoa sinh học · Vững vàng mùa vụ</div>' : ''}</div>`;

// Opening title (slow, calm)
add('open', 0.4, 8.0, `<div class="scrim"></div><div class="c" style="top:620px"><div class="h" style="font-size:96px">Đồng hành<br>cùng người nuôi</div></div>`);

// Brand card — new logo only
add('brand', 8.1, 13.4, `<div class="c" style="top:520px"><div class="card" style="width:760px;padding:52px 42px 46px">${brand(260, true)}</div></div>`);

// 01 · bio + factory
const b1a = at('b1', 'nhà'), b1b = at('b1', 'giúp');
const v1 = (k) => `${head('01', 'Sinh học chọn lọc')}<div class="c" style="top:660px">
${k >= 1 ? '<div class="pill"><i>✓</i>Nhà máy đạt chuẩn</div>' : ''}${k >= 2 ? '<div class="pill" style="margin-top:26px"><i>✓</i>Tôm cá khỏe từ gốc</div>' : ''}</div>`;
add('v1_0', 13.4, b1a + 0.262, v1(0));
add('v1_1', b1a, b1b + 0.262, v1(1));
add('v1_2', b1b, 20.95, v1(2));

// 02 · three products together on a clean stage (no footage behind)
const arcs = `<div class="arc" style="width:1300px;height:1300px;right:-760px;bottom:-760px;border-width:42px;border-color:#5b2a9e"></div>
<div class="arc" style="width:1130px;height:1130px;right:-675px;bottom:-675px;border-width:42px;border-color:#0e9f8e"></div>
<div class="arc" style="width:960px;height:960px;right:-590px;bottom:-590px;border-width:42px;border-color:#6b4a2a"></div>`;
const PR = [['clear', 'CLEAR 12H', 'Làm sạch đáy ao, sạch nhớt bạt', 268], ['mix', 'MIX 79', 'Giúp tôm lột xác, cứng vỏ', 268], ['hepa', 'HEPALIVER-FS', 'Bồi bổ gan cho tôm', 196]];
const stage = (k) => {
  const items = PR.map(([key, name, , w], i) => {
    const on = k === 0 || k === i + 1, big = k === i + 1;
    return `<div class="pr ${on ? '' : 'dim'}"><img src="${P[key]}" style="width:${Math.round(w * (big ? 1.1 : 1))}px"><div class="n">${name}</div></div>`;
  }).join('');
  const desc = k ? `<div class="c" style="top:1290px"><div style="font-family:CG,serif;font-style:italic;font-size:52px;line-height:1.35;color:var(--tim)">${PR[k - 1][2]}</div></div>` : '';
  return `<div class="stage"></div>${arcs}
<div class="c" style="top:190px"><img src="${LOGO}" style="width:110px;height:110px"><div class="chip" style="margin-top:26px">02 · BỘ BA SẢN PHẨM</div>
<div style="font-weight:700;font-size:68px;line-height:1.35;color:var(--tim);margin-top:26px">Ba người bạn<br>của ao nuôi</div></div>
<div class="prods">${items}</div>${desc}`;
};
const pt = [21.0, OFF.p1, OFF.p2, OFF.p3, 36.0];
for (let k = 0; k < 4; k++) add(`prod${k}`, pt[k], k < 3 ? pt[k + 1] + 0.262 : pt[k + 1], stage(k));

// 03 · technician via Zalo
const chat1 = `<div class="bub" style="align-self:flex-end;background:#e7f1ff;color:#13304f">Ảnh tôm + chỉ số nước ao</div>`;
const chat2 = `<div class="bub" style="align-self:flex-start;margin-top:16px;background:#fff;color:#4a044e"><b style="color:#0e9f8e;font-size:26px;letter-spacing:.08em">KỸ THUẬT VIÊN TÍM</b><br>Hướng dẫn xử lý đúng theo ao</div>`;
const v3 = (two) => `${head('03', 'Kỹ thuật viên tư vấn<br>miễn phí')}<div class="c" style="top:720px"><div style="width:760px;display:flex;flex-direction:column">${chat1}${two ? chat2 : ''}</div>
<div class="chip" style="margin-top:26px;background:#0068ff;color:#fff">QUA ZALO</div></div>`;
const z2 = OFF.b3 + 2.2;
add('v3_0', 36.0, z2 + 0.262, v3(false));
add('v3_1', z2, 41.15, v3(true));

// 04 · dose
add('v4', 41.15, 44.55, `${head('04', 'Tính liều vừa đủ')}<div class="c" style="top:660px"><div class="pill"><i>✓</i>Không lãng phí</div></div>`);

// 05 · delivery
add('v5', 44.55, 47.95, `${head('05', 'Giao tận ao')}<div class="c" style="top:660px"><div class="pill"><i>✓</i>Thu tiền khi nhận</div></div>`);

// Outcome
add('out', 47.95, 52.45, `<div class="scrim"></div><div class="c" style="top:640px"><div class="h" style="font-size:96px;line-height:1.3">Ao ổn định<br>Tôm lớn đều</div></div>`);

// End card — new logo only
add('end', 52.45, 62.5, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.12),rgba(30,8,52,.55) 50%,rgba(30,8,52,.18))"></div>
<div class="c" style="top:360px"><div class="card" style="width:820px;padding:52px 42px">${brand(230, true)}
<div style="height:3px;width:420px;margin:30px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.2em;color:var(--teal)">HOTLINE · ZALO</div>
<div style="font-weight:700;font-size:104px;line-height:1.2;color:var(--tim)">1900 252 667</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:34px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Tư vấn miễn phí · Giao tận ao</div>
<div style="margin-top:26px;font-weight:500;font-size:30px;color:#4b5a70">thuysantim.com</div></div></div>`);

// Subtitles — fixed band; not on the product stage (own caption) or the end card
const SUBS = {
  a1: ['Mỗi vụ tôm, là mồ hôi, là công sức,', 'và cả vốn liếng của bà con.'],
  a2: ['<b>Thủy Sản Tím</b> ra đời,', 'để cùng bà con đi trọn mùa vụ.'],
  b1: ['Sản phẩm sinh học chọn lọc,', 'sản xuất tại nhà máy đạt chuẩn,', 'giúp tôm cá khỏe từ gốc.'],
  b3: ['Kỹ thuật viên tư vấn miễn phí,', 'cho từng ao, qua Zalo.'],
  b4: ['Tính liều vừa đủ, không lãng phí.'],
  b5: ['Giao tận ao, thu tiền khi nhận.'],
  c1: ['Ao ổn định, tôm lớn đều,', 'bà con yên tâm.'],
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
  const bad = await page.evaluate(() => [...document.querySelectorAll('.h,.pill,.chip,.sub span,.card,.bub,.pr')].map((e) => e.getBoundingClientRect()).filter((r) => r.left < 99 || r.right > 981).length);
  out.push({ file, start: L.start, end: L.end });
  console.log(L.name, L.start, L.end, bad ? `OUT OF SAFE ZONE x${bad}` : '');
}
await browser.close();
writeFileSync('overlay/layers.json', JSON.stringify(out, null, 1));
