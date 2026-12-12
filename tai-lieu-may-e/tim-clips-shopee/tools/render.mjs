// Lớp chữ/đồ họa cho 1 clip sản phẩm (bố cục giống clip VH-YUCCA C đã duyệt). Không ghi web/SĐT (đăng được cả Shopee Video).
// node tools/render.mjs <slug>  -> clips/<slug>/overlay/png/*.png + layers.json + timeline.json
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const slug = process.argv[2];
const S = JSON.parse(readFileSync('scripts.json', 'utf8')).find((x) => x.slug === slug);
const DIR = `clips/${slug}`;
const PHI = 1.61803, GAP = 0.424, TAIL = 1.7;
const TIM = 'D:/CLAUDE CODE/Thuysantim';
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
let _svg = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8'); let _n = 0; _svg = _svg.replace(/fill="#ffffff"/g, () => (_n++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"'));
const LOGO = 'data:image/svg+xml;base64,' + Buffer.from(_svg).toString('base64');
const PROD = 'data:image/png;base64,' + readFileSync(`${DIR}/sp-cut.png`).toString('base64');
const PB = JSON.parse(readFileSync(`${DIR}/sp-box.json`, 'utf8')); // vùng sản phẩm thật trong ảnh tách nền {w,h,x0,y0,x1,y1}
rmSync(`${DIR}/overlay/png`, { recursive: true, force: true });
mkdirSync(`${DIR}/overlay/png`, { recursive: true });

// Mốc thời gian: các câu nối nhau, cách nhau 0,424 s
const T = JSON.parse(readFileSync(`${DIR}/vo/timing.json`, 'utf8'));
const W = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const ORDER = ['h1', 'p1', 'p2', 'u1', 'u2', 'u3', 'c1'];
const OFF = {}; let t = 0.3;
for (const id of ORDER) { OFF[id] = +t.toFixed(3); t += W[id].dur + GAP; }
const TOTAL = +(OFF.c1 + W.c1.dur + TAIL).toFixed(2);

const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const at = (id, key) => { // "từ" hoặc "từ#2" (lần xuất hiện thứ 2)
  const [p, n] = key.split('#'); let c = 0;
  for (const w of W[id].words) if (norm(w.w).startsWith(norm(p)) && ++c === (+n || 1)) return OFF[id] + w.s;
  throw new Error(`${slug}/${id}: không thấy từ "${key}"`);
};
const endOf = (id) => OFF[id] + W[id].dur;

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const faces = [400, 500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('');

// thang φ: chữ 26 42 68 110 178 · khoảng 6 10 16 26 42 68 · đường vàng y ≈ 733 (0.382) và 1187 (0.618)
const CSS = `${faces}
:root{--phi:${PHI};--tim:#5b2a9e;--tim-d:#3a145f;--gold:#c9a45c;--leaf:#7a9a1e;--navy:#13304f}
*{margin:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;font-family:BV,"Segoe UI",sans-serif;color:#fff;overflow:hidden}
.c{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;text-align:center}
.scrim{position:absolute;inset:0;background:radial-gradient(ellipse 760px 700px at 540px 733px,rgba(20,6,36,.6),rgba(20,6,36,0) 72%)}
.chip{display:inline-block;font-weight:700;font-size:26px;letter-spacing:.12em;padding:10px 26px;border-radius:42px;background:var(--gold);color:#2a1440}
.chip.g{background:var(--leaf);color:#fff}
.h{font-weight:700;line-height:1.25;text-shadow:0 6px 26px rgba(0,0,0,.55),0 2px 6px rgba(0,0,0,.6)}
.pill{display:inline-flex;align-items:center;gap:16px;font-weight:700;font-size:42px;line-height:1.35;padding:16px 42px;border-radius:68px;background:rgba(255,255,255,.96);color:var(--tim-d);box-shadow:0 10px 42px rgba(0,0,0,.35);max-width:880px}
.pill i{font-style:normal;flex:none;display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--leaf);color:#fff;font-size:28px;font-family:"Segoe UI Symbol","Segoe UI",sans-serif}
.card{background:rgba(255,255,255,.97);border-radius:42px;box-shadow:0 26px 68px rgba(0,0,0,.45);color:var(--navy)}
.sub{position:absolute;left:100px;right:100px;top:1187px;display:flex;justify-content:center}
.sub span{font-weight:600;font-size:42px;line-height:1.4;padding:10px 26px;border-radius:16px;background:rgba(18,6,32,.78);color:#fff;text-align:center}
.sub b{color:#d9ec8a}
`;
const html = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const layers = [];
const add = (name, start, end, body) => layers.push({ name, start: +start.toFixed(3), end: +end.toFixed(3), body });

// 0 · Mở đầu: tiêu đề + cảnh báo khi đọc tới từ khóa
const warnT = at('h1', S.hook.at);
const hookLen = Math.max(...S.hook.title.split("<br>").map((x) => x.length));
const hookSize = hookLen <= 13 ? 110 : hookLen <= 15 ? 96 : 84;
const hook = (warn) => `<div class="scrim"></div><div class="c" style="top:${warn ? 420 : 480}px"><div class="chip">${S.hook.chip}</div>
<div class="h" style="font-size:${hookSize}px;margin-top:26px">${S.hook.title}</div>
${warn ? `<div class="pill" style="margin-top:42px"><i>!</i>${S.hook.warn}</div>` : ''}</div>`;
add('hook0', 0.05, warnT + 0.262, hook(false));
add('hook1', warnT, OFF.p1 - 0.11, hook(true));

// 1 · Sản phẩm: tách nền, đứng ở nửa dưới (đáy y = 1520), tên trên đường 0.382
const b1t = at('p1', S.B1[0][2]);
const prodEnd = Math.max(b1t, OFF.p1 + 2.2);
writeFileSync(`${DIR}/timeline.json`, JSON.stringify({ OFF, TOTAL, prodEnd: +(prodEnd + 0.262).toFixed(3) }, null, 1));
const goi = PB.y1 - PB.y0 < 1.25 * (PB.x1 - PB.x0); // bao/gói: thấp, rộng
const ph = goi ? 640 : 760;
const sc = ph / (PB.y1 - PB.y0), base = 1520;
const imgW = PB.w * sc, imgH = PB.h * sc;
const left = 540 - ((PB.x0 + PB.x1) / 2) * sc, top = base - PB.y1 * sc;
const shW = (PB.x1 - PB.x0) * sc * 1.15;
add('product', OFF.p1 - 0.06, prodEnd + 0.262, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,6,36,.55),rgba(20,6,36,.15) 42%,rgba(20,6,36,0) 62%)"></div>
<div class="c" style="top:400px"><div class="chip g">THỦY SẢN TÍM · ${S.pack}</div>
<div class="h" style="font-size:${S.name.length > 11 ? 96 : 110}px;line-height:1.15;margin-top:16px">${S.name}</div>
<div class="h" style="font-size:42px;font-weight:600">${S.tag}</div></div>
<div style="position:absolute;left:${540 - shW / 2}px;width:${shW}px;top:${base - 34}px;height:68px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.5),rgba(0,0,0,0))"></div>
<img src="${PROD}" style="position:absolute;width:${imgW}px;height:${imgH}px;left:${left}px;top:${top}px;filter:drop-shadow(0 16px 26px rgba(0,0,0,.35))">`);

// 2 · Công dụng / giúp bà con: danh sách lớn dần theo lời đọc
const list = (title, items, k) => `<div class="scrim"></div><div class="c" style="top:${520 - k * 42}px"><div class="chip g">${title}</div>${items.slice(0, k + 1).map((q) => `<div class="pill" style="margin-top:26px"><i>${q[0]}</i>${q[1]}</div>`).join('')}</div>`;
const L1 = S.B1.map((q) => [q[0], q[1], at('p1', q[2])]);
L1.forEach((p, k) => add(`ben${k}`, k ? p[2] : prodEnd, k < L1.length - 1 ? L1[k + 1][2] + 0.262 : OFF.p2 - 0.05, list('CÔNG DỤNG', L1, k)));
const L2 = S.B2.map((q, k) => [q[0], q[1], k ? at('p2', q[2]) : OFF.p2 - 0.05]);
L2.forEach((p, k) => add(`help${k}`, p[2], k < L2.length - 1 ? L2[k + 1][2] + 0.262 : OFF.u1 - 0.05, list('GIÚP BÀ CON', L2, k)));

// 3 · Cách dùng + 2 liều
const useT = at('u1', S.use.at);
const use = (two) => `<div class="scrim"></div><div class="c" style="top:${two ? 440 : 480}px"><div class="chip">${S.use.chip || 'CÁCH DÙNG'}</div>
<div class="h" style="font-size:68px;margin-top:26px">${S.use.title}</div>
${two ? `<div class="pill" style="margin-top:42px"><i>≈</i>${S.use.pill}</div>` : ''}</div>`;
add('use0', OFF.u1 - 0.1, useT + 0.262, use(false));
add('use1', useT, OFF.u2 - 0.05, use(true));
const dose = (d) => `<div class="scrim"></div><div class="c" style="top:440px"><div class="chip">${d.chip}</div>
<div class="h" style="font-size:178px;line-height:1.1;margin-top:16px">${d.big}</div>
<div class="h" style="font-size:68px">${d.sub}</div>${d.pill ? `<div class="pill" style="margin-top:42px"><i>◷</i>${d.pill}</div>` : ''}</div>`;
add('dose1', OFF.u2 - 0.1, OFF.u3 - 0.05, dose(S.d1));
add('dose2', OFF.u3 - 0.1, OFF.c1 - 0.15, dose(S.d2));

// 4 · Kêu gọi (không web/SĐT)
add('cta', OFF.c1 - 0.2, TOTAL, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,8,52,.15),rgba(30,8,52,.62) 50%,rgba(30,8,52,.2))"></div>
<div class="c" style="top:420px"><div class="card" style="width:880px;padding:42px 42px 52px">
<img src="${LOGO}" style="width:178px;height:178px;display:block;margin:0 auto"><div style="font-weight:600;font-size:42px;letter-spacing:.3em;padding-left:.3em;color:#4a044e;margin-top:16px">THỦY SẢN TÍM</div>
<div style="height:3px;width:420px;margin:26px auto;background:linear-gradient(90deg,transparent,var(--gold),transparent)"></div>
<div style="font-weight:700;font-size:26px;letter-spacing:.16em;color:var(--leaf)">${S.name}</div>
<div style="font-weight:700;font-size:68px;line-height:1.3;color:var(--tim)">Tư vấn miễn phí</div>
<div style="display:inline-block;margin-top:16px;font-weight:700;font-size:38px;line-height:1.4;padding:12px 34px;border-radius:42px;background:var(--tim);color:#fff">Giao tận ao · Thu tiền khi nhận</div></div></div>`);

// Phụ đề: tách theo dấu câu, đếm theo chữ đọc; không phụ đề lúc mở đầu, lúc hiện sản phẩm, lúc kêu gọi
const words = (x) => x.trim().split(/\s+/).filter(Boolean).length;
for (const id of ['p1', 'p2', 'u1', 'u2', 'u3']) {
  const toks = []; let cur = { d: '', s: '' };
  const push = () => { if (cur.s.trim()) toks.push(cur); cur = { d: '', s: '' }; };
  const re = /\{([^|}]*)\|([^}]*)\}|([^{]+)/g; let m;
  while ((m = re.exec(S.seg[id]))) {
    if (m[1] !== undefined) { cur.d += m[1] === S.name ? `<b>${m[1]}</b>` : m[1]; cur.s += m[2]; continue; }
    for (const part of m[3].split(/(?<=[,.?!])\s+/)) { cur.d += part; cur.s += part; if (/[,.?!]\s*$/.test(part)) push(); }
  }
  push();
  let wi = 0; const st = [];
  for (const c of toks) { st.push(OFF[id] + W[id].words[wi].s); wi += words(c.s); }
  if (wi !== W[id].words.length) throw new Error(`${slug}/${id}: đếm chữ ${wi} != ${W[id].words.length}`);
  toks.forEach((c, k) => {
    const s0 = st[k], e0 = k < toks.length - 1 ? st[k + 1] : endOf(id) + 0.262;
    if (id === 'p1' && s0 < prodEnd - 0.1) return;
    add(`sub_${id}_${k}`, s0, e0, `<div class="sub"><span>${c.d.trim().replace(/^./, (x) => x.toUpperCase())}</span></div>`);
  });
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const out = []; let warn = 0;
for (const L of layers) {
  await page.setContent(html(L.body), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = `${DIR}/overlay/png/${L.name}.png`;
  await page.screenshot({ path: file, omitBackground: true });
  const bad = await page.evaluate(() => [...document.querySelectorAll('.h,.pill,.chip,.sub span,.card')].map((e) => e.getBoundingClientRect()).filter((r) => r.left < 99 || r.right > 981).length);
  if (bad) { warn++; console.log('  NGOÀI VÙNG AN TOÀN', L.name); }
  out.push({ file: `overlay/png/${L.name}.png`, start: L.start, end: L.end });
}
await browser.close();
writeFileSync(`${DIR}/overlay/layers.json`, JSON.stringify(out, null, 1));
console.log(slug, 'layers', out.length, 'TOTAL', TOTAL, warn ? `warn ${warn}` : '');
