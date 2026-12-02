// Bộ ảnh Shopee THỦY SẢN TÍM — 3 KIỂU MỚI (khác bộ gốc build.js), mỗi kiểu đủ mọi mô-đun trang trí shop.
// Chạy từ Thuysantim/: node shopee/build-kieu-moi.mjs [a|b|c] [lọc-tên]  → shopee/xuat-kieu-moi/<kiểu>/<nhóm>/*.jpg
// Sản phẩm: ảnh bao bì đã tách nền (BiRefNet) ở shopee/spt/. Nền ảnh: Pexels (shopee/bg/, xem README).
// Mọi số đo theo φ = 1.61803 (chữ 16·26·42·68·110, khoảng 6·10·16·26·42·68·110).
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const PHI = 1.61803;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const TIM = path.resolve(HERE, '..');
const url = (p) => pathToFileURL(path.resolve(HERE, p)).href;
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
const SP = Object.fromEntries(JSON.parse(readFileSync(`${TIM}/nhan/san-pham.json`, 'utf8')).san_pham.map((p) => [p.slug, p]));
const img = (slug) => url(`spt/${slug}.png`);
const BG = (id) => url(`bg/${id}.jpg`);

// logo: file gốc là bản trắng; bản màu dùng gradient có sẵn trong file, bản vàng cho nền tối
const svgW = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8');
let k = 0; const svgC = svgW.replace(/fill="#ffffff"/g, () => (k++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"'));
const svgG = svgW.replace(/fill="#ffffff"/g, 'fill="#e8cf8f"');
const d64 = (s) => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const LOGO = { c: d64(svgC), w: d64(svgW), g: d64(svgG) };

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const FACES = [400, 500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('') +
  ['500-italic', '600-normal'].map((v) => {
    const [w, st] = v.split('-'); return `
@font-face{font-family:CG;font-style:${st};font-weight:${w};src:url(${F(`cormorant-garamond-vietnamese-${v}.woff2`)});unicode-range:${VI}}
@font-face{font-family:CG;font-style:${st};font-weight:${w};src:url(${F(`cormorant-garamond-latin-${v}.woff2`)});unicode-range:${LA}}`;
  }).join('');

// a: Tím hoàng gia — nền tím đậm, vòng vàng, sản phẩm nổi khối
// b: Mát lành — nền trắng xanh ngọc (màu bao bì), ảnh ao cắt chéo bên phải
// c: Tinh khôi — nền trắng tím nhạt, vòng màu như trên bao bì
const THEMES = {
  a: { name: 'a-tim-hoang-gia', dark: true, acc: '#e8cf8f' },
  b: { name: 'b-mat-lanh-xanh-ngoc', dark: false, acc: '#0e7f71' },
  c: { name: 'c-tinh-khoi', dark: false, acc: '#86198f' },
};

const CSS = (t) => `${FACES}
:root{--phi:${PHI};--tim:#4a044e;--tim2:#86198f;--deep:#1e0b3a;--gold:#c9a45c;--gold2:#e8cf8f;--teal:#5fc4b4;--brown:#6e4320;
--fg:${t.dark ? '#ffffff' : '#2a0d3a'};--fg2:${t.dark ? 'rgba(255,255,255,.82)' : '#5b4a68'};--acc:${t.acc};
--card:${t.dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.92)'};--line:${t.dark ? 'rgba(232,207,143,.42)' : 'rgba(74,4,78,.14)'}}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:transparent}
body{font-family:BV,"Segoe UI",sans-serif;color:var(--fg);-webkit-font-smoothing:antialiased}
.cv{position:relative;overflow:hidden}
.bgA{position:absolute;inset:0;background:radial-gradient(ellipse 80% 110% at 78% 50%,#86198f 0%,#4a044e 46%,#1e0b3a 100%)}
.bgB{position:absolute;inset:0;background:linear-gradient(120deg,#ffffff 0%,#f1faf8 38.2%,#dcf2ed 100%)}
.bgC{position:absolute;inset:0;background:linear-gradient(135deg,#ffffff 0%,#f7f3fa 38.2%,#efe7f5 100%)}
.photo{position:absolute;inset:0;background-size:cover;background-position:center}
.ring{position:absolute;border-radius:50%;border-style:solid;pointer-events:none}
.kick{font-weight:600;font-size:16px;letter-spacing:.26em;text-transform:uppercase;color:var(--acc);display:flex;align-items:center;gap:10px}
.kick:before{content:"";width:42px;height:2px;background:currentColor}
.h1{font-weight:700;font-size:68px;line-height:1.18;letter-spacing:-.01em}
.h2{font-weight:700;font-size:42px;line-height:1.25}
.serif{font-family:CG,serif;font-style:italic;font-weight:500;color:var(--acc)}
.p{font-weight:500;font-size:26px;line-height:1.5;color:var(--fg2)}
.cta{display:inline-flex;align-items:center;gap:10px;height:68px;padding:0 42px;border-radius:42px;font-weight:700;font-size:26px;
  background:${t.dark ? 'linear-gradient(135deg,#f3dc9f,#c9a45c)' : 'linear-gradient(135deg,#86198f,#4a044e)'};color:${t.dark ? '#2a0d3a' : '#fff'};
  box-shadow:0 10px 26px ${t.dark ? 'rgba(0,0,0,.35)' : 'rgba(74,4,78,.3)'}}
.cta:after{content:"›";font-size:42px;line-height:1;margin-top:-6px}
.chip{display:inline-flex;align-items:center;height:42px;padding:0 16px;border-radius:26px;font-weight:600;font-size:16px;letter-spacing:.06em;
  border:1.5px solid var(--line);color:var(--acc);background:${t.dark ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.8)'}}
.li{display:flex;align-items:center;gap:16px;font-weight:600;font-size:26px;line-height:1.4}
.li i{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:${t.dark ? 'var(--gold)' : 'var(--acc)'}}
.li i svg{width:26px;height:26px}
.brand{display:flex;align-items:center;gap:16px}
.brand img{display:block}
.brand b{display:block;font-weight:600;letter-spacing:.3em;font-size:16px}
.brand em{display:block;font-family:CG,serif;font-style:italic;font-weight:500;font-size:18px;color:var(--acc);margin-top:2px}
.prod{position:absolute;display:block;filter:drop-shadow(0 26px 26px ${t.dark ? 'rgba(0,0,0,.45)' : 'rgba(40,30,60,.24)'})}
.floor{position:absolute;border-radius:50%;background:radial-gradient(ellipse at center,${t.dark ? 'rgba(232,207,143,.30)' : 'rgba(40,20,60,.16)'},rgba(0,0,0,0) 68%)}
`;

const ICON = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  shield: (c) => `<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"><path d="M24 5l15 6v11c0 10-6.5 17.5-15 21-8.5-3.5-15-11-15-21V11z"/><path d="M17 24l5 5 9-10" stroke-linecap="round"/></svg>`,
  cash: (c) => `<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"><rect x="5" y="13" width="38" height="23" rx="4"/><circle cx="24" cy="24.5" r="5.5"/><path d="M11 19v11M37 19v11" stroke-linecap="round"/></svg>`,
  chat: (c) => `<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"><path d="M7 10h34v22H22l-9 7v-7H7z"/><path d="M15 19h18M15 25h11" stroke-linecap="round"/></svg>`,
  factory: (c) => `<svg viewBox="0 0 48 48" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"><path d="M5 41V21l11 7v-7l11 7v-7l11 7V8h5v33z"/><path d="M12 34h4M22 34h4M32 34h4" stroke-linecap="round"/></svg>`,
};
const li = (txt) => `<div class="li"><i>${ICON.check}</i><span>${txt}</span></div>`;

// nền ngang (banner) theo kiểu; photo = ảnh ao cho kiểu b
function base(t, photo) {
  if (t === 'a') return `<div class="bgA"></div>
    <div class="ring" style="width:1100px;height:1100px;right:-420px;top:50%;margin-top:-550px;border-width:1.5px;border-color:rgba(232,207,143,.22)"></div>
    <div class="ring" style="width:742px;height:742px;right:-240px;top:50%;margin-top:-371px;border-width:1.5px;border-color:rgba(232,207,143,.32)"></div>`;
  if (t === 'b') return `<div class="bgB"></div>
    <div class="photo" style="clip-path:polygon(70% 0,100% 0,100% 100%,56% 100%);background-image:url(${BG(photo)})"></div>
    <div style="position:absolute;inset:0;clip-path:polygon(70% 0,100% 0,100% 100%,56% 100%);background:linear-gradient(90deg,rgba(14,127,113,.35),rgba(30,11,58,.15))"></div>
    <div style="position:absolute;inset:0;clip-path:polygon(68.6% 0,70% 0,56% 100%,54.6% 100%);background:var(--gold)"></div>`;
  return `<div class="bgC"></div>
    <div class="ring" style="width:742px;height:742px;right:-260px;bottom:-371px;border-width:42px;border-color:#7a1f86"></div>
    <div class="ring" style="width:610px;height:610px;right:-194px;bottom:-305px;border-width:42px;border-color:var(--teal)"></div>
    <div class="ring" style="width:478px;height:478px;right:-128px;bottom:-239px;border-width:42px;border-color:var(--brown)"></div>
    <div class="ring" style="width:346px;height:346px;right:-62px;bottom:-173px;border-width:0;background:rgba(95,196,180,.22)"></div>`;
}
// nền vuông/dọc
function baseSq(t, photo) {
  if (t === 'a') return '<div class="bgA" style="background:radial-gradient(ellipse 70% 62% at 50% 42%,#a43aa8 0%,#4a044e 61.8%,#1e0b3a 100%)"></div>';
  if (t === 'b') return `<div class="bgB"></div>${photo ? `<div class="photo" style="height:38.2%;bottom:auto;background-image:url(${BG(photo)});clip-path:ellipse(90% 100% at 50% 0)"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:38.2%;background:linear-gradient(180deg,rgba(14,127,113,.2),rgba(14,127,113,.45));clip-path:ellipse(90% 100% at 50% 0)"></div>` : ''}`;
  return '<div class="bgC"></div><div class="ring" style="width:610px;height:610px;left:-305px;top:-305px;border-width:26px;border-color:rgba(95,196,180,.45)"></div>';
}
const logoFor = (t) => (t === 'a' ? LOGO.g : LOGO.c);
const brand = (t, s = 68) => `<div class="brand"><img src="${logoFor(t)}" style="width:${s}px;height:${s}px"><div><b>THỦY SẢN TÍM</b><em>Tinh hoa sinh học · Vững vàng mùa vụ</em></div></div>`;
// sản phẩm đứng trên "sàn": x = tâm, y = đáy, h = cao (ảnh cắt: gói 727×670, chai 549×814)
const prod = (slug, x, y, h) => {
  const w = SP[slug].dang === 'goi' ? h * 727 / 670 : h * 549 / 814;
  return `<img class="prod" src="${img(slug)}" style="height:${h}px;left:${(x - w / 2).toFixed(1)}px;top:${y - h}px">`;
};
const floor = (x, y, w) => `<div class="floor" style="left:${x - w / 2}px;top:${y - w * 0.09}px;width:${w}px;height:${w * 0.18}px"></div>`;

// ───────── mô-đun: nhóm, tên file, cỡ thiết kế (css px), bề rộng xuất ─────────
const M = [];
const add = (dir, file, w, h, outW, body) => M.push({ dir, file, w, h, outW, body });

// 1. Ảnh đại diện (Shopee cắt tròn) — xuất 1200×1200
add('1-nhan-dien', 'anh-dai-dien', 600, 600, 1200, (t) => `${t === 'a' ? '<div class="bgA"></div>' : t === 'b' ? '<div class="bgB"></div><div class="ring" style="inset:26px;border-width:10px;border-color:#5fc4b4"></div>' : '<div class="bgC"></div>'}
  <img src="${t === 'a' ? LOGO.g : LOGO.c}" style="position:absolute;left:68px;top:68px;width:464px;height:464px">`);

// 2. Ảnh bìa shop — Shopee yêu cầu 1200×518; bên trái chừa trống vì app đè avatar, tên shop, nút Theo dõi/Chat lên
add('1-nhan-dien', 'anh-bia-shop', 1200, 518, 1200, (t) => `${base(t, '35295069')}
  <div style="position:absolute;left:68px;bottom:42px;font-family:CG,serif;font-style:italic;font-weight:500;font-size:34px;color:var(--acc)">Tinh hoa sinh học · Vững vàng mùa vụ</div>
  ${floor(965, 470, 500)}${prod('liver-max', 880, 410, 250)}${prod('mix-79', 1065, 430, 200)}${prod('clear-12h', 960, 486, 250)}`);

// 3. Banner trượt (carousel) — thiết kế 1200×600, xuất 2000×1000
add('2-banner-truot', 'carousel-1-thuong-hieu', 1200, 600, 2000, (t) => `${base(t, '35295070')}
  <div style="position:absolute;left:68px;top:42px">${brand(t, 68)}</div>
  <div style="position:absolute;left:68px;top:162px;width:640px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Hàng chính hãng</div>
    <div class="h1">Tôm cá khỏe<br>từ <span class="serif" style="font-size:80px">gốc ao nuôi</span></div>
    <div class="p">15 sản phẩm: vi sinh, xử lý nước, khoáng, gan ruột</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Xem tất cả sản phẩm</span></div>
  ${floor(965, 548, 520)}${prod('ben-copper-500', 870, 470, 230)}${prod('amin-care', 1070, 470, 230)}${prod('clear-12h', 965, 566, 236)}`);

add('2-banner-truot', 'carousel-2-clear-12h', 1200, 600, 2000, (t) => `${base(t, '35295049')}
  <div style="position:absolute;left:68px;top:42px;width:680px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Mùa khô · nhớt bạt · khí độc</div>
    <div class="h1">Đáy sạch, bạt sạch<br><span class="serif" style="font-size:80px">cùng CLEAR 12H</span></div>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">
      ${li('Phân hủy mùn bã, thức ăn thừa, xác tảo')}${li('Giảm khí độc NH₃, H₂S, giảm mùi hôi')}${li('Hỗ trợ làm sạch nhớt bạt, nhớt nước')}
    </div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px;display:flex;align-items:center;gap:26px"><span class="cta">Mua ngay</span><span class="chip">Gói 227g · Bacillus spp. 1×10⁹ CFU/g</span></div>
  ${floor(970, 548, 520)}${prod('clear-12h', 970, 566, 350)}`);

add('2-banner-truot', 'carousel-3-gan-ruot', 1200, 600, 2000, (t) => `${base(t, '8351681')}
  <div style="position:absolute;left:68px;top:42px;width:660px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Gan ruột · tiêu hóa</div>
    <div class="h1" style="font-size:60px">Gan khỏe, ruột khỏe<br><span class="serif" style="font-size:80px">tôm ăn mạnh</span></div>
    <div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">
      ${li('LIVER-MAX: hỗ trợ bồi bổ gan')}${li('BIOTIC 99: lợi khuẩn dạng nước')}${li('AMIN CARE: đạm cá, acid amin')}
    </div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Chọn bộ gan ruột</span></div>
  ${floor(965, 548, 520)}${prod('liver-max', 870, 470, 230)}${prod('biotic-99', 1070, 470, 230)}${prod('amin-care', 965, 566, 250)}`);

add('2-banner-truot', 'carousel-4-mua-yen-tam', 1200, 600, 2000, (t) => {
  const ic = t === 'a' ? '#e8cf8f' : t === 'b' ? '#0e7f71' : '#86198f';
  const box = (i, a, b) => `<div style="display:flex;gap:16px;align-items:center;padding:16px 26px;border-radius:26px;background:var(--card);border:1.5px solid var(--line);${t === 'a' ? '' : 'box-shadow:0 10px 26px rgba(74,4,78,.08)'}">
    <div style="width:58px;height:58px;flex:none">${i}</div><div><div style="font-weight:700;font-size:24px;line-height:1.3">${a}</div><div style="font-size:16px;line-height:1.6;color:var(--fg2)">${b}</div></div></div>`;
  return `${base(t, '5844662')}
  <div style="position:absolute;left:68px;top:42px">${brand(t, 68)}</div>
  <div style="position:absolute;left:68px;top:148px" class="h2">Mua yên tâm tại <span class="serif" style="font-size:52px">shop chính hãng</span></div>
  <div style="position:absolute;left:68px;width:${t === 'a' ? 1064 : 600}px;top:236px;display:grid;grid-template-columns:${t === 'a' ? '1fr 1fr' : '1fr'};gap:${t === 'a' ? 16 : 10}px">
    ${box(ICON.shield(ic), 'Chính hãng 100%', 'Có mã số công bố in trên bao bì')}
    ${box(ICON.factory(ic), 'Nhà máy đạt chuẩn', 'Sản xuất tại Việt Nam, kiểm soát từng lô')}
    ${box(ICON.cash(ic), 'Thanh toán khi nhận hàng', 'Kiểm tra hàng rồi mới trả tiền')}
    ${t === 'a' ? box(ICON.chat(ic), 'Kỹ thuật viên tư vấn', 'Chat với shop để được tính liều theo ao') : ''}
  </div>
  ${t !== 'a' ? `<div style="position:absolute;left:68px;bottom:26px;display:flex;align-items:center;gap:16px"><div style="width:42px;height:42px">${ICON.chat(ic)}</div><div style="font-weight:600;font-size:21px">Chat với shop để kỹ thuật viên tính liều theo ao</div></div>` : ''}`;
});

// 4. Danh mục — 6 ô vuông (thiết kế 600, xuất 1200) + 2 banner nhóm 1200×600
const CATS = [
  ['danh-muc-vi-sinh', 'Vi sinh đáy ao', 'Mùn bã · nhớt bạt', ['rovazyme', 'clear-12h'], '35295049'],
  ['danh-muc-sat-trung', 'Sát trùng nước', 'Diệt khuẩn nguồn nước', ['vh-dio-99', 'ben-bkc', 'vh-glubenco-pro'], '35295069'],
  ['danh-muc-tao', 'Xử lý tảo', 'Ổn định màu nước', ['ben-copper-500', 'super-cut-alga'], '35295054'],
  ['danh-muc-khi-doc-khoang', 'Khí độc & khoáng', 'NH₃ · lột xác · cứng vỏ', ['super-yucca', 'mix-79'], '5844662'],
  ['danh-muc-loi-khuan', 'Lợi khuẩn', 'Tiêu hóa · đường ruột', ['biotic-99', 'us-lacto'], '8351680'],
  ['danh-muc-gan-dinh-duong', 'Gan & dinh dưỡng', 'Bồi bổ gan · acid amin', ['liver-max', 'hepaliver-fs', 'amin-care', 'premix-ora'], '8351681'],
];
for (const [file, name, sub, list, ph] of CATS) add('3-danh-muc', file, 600, 600, 1200, (t) => {
  const n = list.length, span = n === 2 ? 200 : n === 3 ? 140 : 110, h = n === 4 ? 160 : n === 3 ? 190 : 220;
  const ps = list.map((s, i) => prod(s, 300 + (i - (n - 1) / 2) * span, 410 + (n > 2 && i % 2 ? 16 : 0), SP[s].dang === 'goi' ? h * 0.85 : h)).join('');
  return `${baseSq(t, ph)}${floor(300, 412, 460)}${ps}
    <div style="position:absolute;left:0;right:0;bottom:42px;text-align:center"><div style="font-weight:700;font-size:42px;line-height:1.25">${name}</div><div style="font-size:21px;color:var(--acc);font-weight:600;margin-top:6px">${sub}</div></div>`;
});
const GROUPS = [
  ['nhom-xu-ly-moi-truong', 'Xử lý môi trường', 'Nước đẹp – đáy sạch', ['ben-copper-500', 'clear-12h', 'mix-79'], '35295069', 'Vi sinh đáy ao, xử lý tảo, khoáng tạt ao'],
  ['nhom-bo-sung-thuc-an', 'Bổ sung thức ăn', 'Gan khỏe – ruột khỏe', ['liver-max', 'amin-care', 'biotic-99'], '8351680', 'Lợi khuẩn, bồi bổ gan, đạm cá trộn ăn'],
];
for (const [file, title, tag, row, ph, note] of GROUPS) add('3-danh-muc', file, 1200, 600, 2000, (t) => {
  return `${base(t, ph)}
  <div style="position:absolute;left:68px;top:68px;width:620px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Danh mục</div>
    <div class="h1" style="font-size:62px">${title}</div>
    <div class="serif" style="font-size:42px">${tag}</div>
    <div class="p">${note}</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Xem danh mục</span></div>
  ${floor(970, 550, 520)}${prod(row[0], 865, 490, 236)}${prod(row[2], SP[row[2]].dang === 'goi' ? 1065 : 1075, SP[row[2]].dang === 'goi' ? 500 : 490, SP[row[2]].dang === 'goi' ? 196 : 236)}${prod(row[1], 965, 566, SP[row[1]].dang === 'goi' ? 236 : 250)}`;
});

// 5. Giới thiệu: hotspot 6 sản phẩm (1200×1942), cách ủ CLEAR 12H (1200×742), câu chuyện thương hiệu (1200×742)
const HOT = ['clear-12h', 'mix-79', 'liver-max', 'biotic-99', 'amin-care', 'ben-copper-500']; // chỉ sản phẩm đang bán trên Shopee
add('4-gioi-thieu', 'hotspot-6-san-pham-ban-chay', 1200, 1942, 1200, (t) => {
  const W = 519, H = 442, X0 = 68, Y0 = 368, G = 26;
  const cards = HOT.map((s, i) => {
    const x = X0 + (i % 2) * (W + G), y = Y0 + Math.floor(i / 2) * (H + G), p = SP[s];
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${W}px;height:${H}px;border-radius:42px;overflow:hidden;
      background:${t === 'a' ? 'rgba(255,255,255,.07)' : '#fff'};border:1.5px solid var(--line);${t === 'a' ? '' : 'box-shadow:0 16px 42px rgba(40,30,60,.10)'}">
      ${t === 'b' ? `<div style="position:absolute;left:0;right:0;top:0;height:272px;background:linear-gradient(180deg,#e4f5f1,#ffffff)"></div>` : ''}
      <div style="position:absolute;left:26px;top:26px" class="chip">${p.nhan_phu[0]}</div>
      ${floor(W / 2, 272, 400)}${prod(s, W / 2, 272, p.dang === 'goi' ? 210 : 236)}
      <div style="position:absolute;left:26px;right:26px;top:288px">
        <div style="font-weight:700;font-size:30px;letter-spacing:.02em">${p.ten}</div>
        <div style="font-size:18px;line-height:1.5;color:var(--fg2);margin-top:6px">${p.phu_de}</div>
      </div>
      <div style="position:absolute;left:26px;bottom:26px;font-weight:700;font-size:20px;color:var(--acc)">Xem chi tiết ›</div>
    </div>`;
  }).join('');
  const bg = t === 'a' ? '<div style="position:absolute;inset:0;background:linear-gradient(180deg,#4a044e 0%,#2a0a3e 61.8%,#1e0b3a 100%)"></div><div class="ring" style="width:1200px;height:1200px;left:300px;top:-742px;border-width:1.5px;border-color:rgba(232,207,143,.25)"></div>'
    : t === 'b' ? `<div class="bgB"></div><div class="photo" style="height:330px;bottom:auto;background-image:url(${BG('35295070')});clip-path:ellipse(80% 100% at 50% 0)"></div><div style="position:absolute;left:0;right:0;top:0;height:330px;background:rgba(255,255,255,.6);clip-path:ellipse(80% 100% at 50% 0)"></div>` : '<div class="bgC"></div>';
  return `${bg}
    <div style="position:absolute;left:0;right:0;top:52px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center">
      <img src="${logoFor(t)}" style="width:68px;height:68px">
      <div class="kick">Bán chạy tại shop</div>
      <div class="h1" style="font-size:62px">Sản phẩm <span class="serif" style="font-size:74px">được tin dùng</span></div>
    </div>${cards}
    <div style="position:absolute;left:0;right:0;bottom:68px;display:flex;justify-content:center"><span class="cta">Xem toàn bộ 15 sản phẩm</span></div>`;
});

add('4-gioi-thieu', 'cach-u-clear-12h', 1200, 742, 2000, (t) => {
  const step = (n, a, b) => `<div style="display:flex;gap:26px;align-items:flex-start"><div style="flex:none;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:26px;${t === 'a' ? 'background:var(--gold);color:#2a0d3a' : 'background:var(--acc);color:#fff'}">${n}</div>
    <div><div style="font-weight:700;font-size:26px;line-height:1.4">${a}</div><div style="font-size:20px;line-height:1.55;color:var(--fg2)">${b}</div></div></div>`;
  return `${base(t, '35295049')}
  <div style="position:absolute;left:68px;top:52px;width:620px;display:flex;flex-direction:column;gap:26px">
    <div class="kick">Hướng dẫn sử dụng</div>
    <div class="h2" style="font-size:48px">Ủ CLEAR 12H <span class="serif" style="font-size:56px">đúng cách</span></div>
    ${step(1, '1 gói CLEAR 12H + 3 kg đường cát + 50 lít nước', 'Đường cát vàng hoặc cát trắng đều được')}
    ${step(2, 'Sục khí 12 – 24 giờ', 'Ủ xong đem ra sử dụng')}
    ${step(3, 'Tạt đều khắp ao, mở quạt nước', 'Ao bạt: 15 – 20 lít/1.000 m³ nước, 3 ngày/lần<br>Ao đất: 10 – 15 lít/1.000 m³ nước, 5 ngày/lần')}
  </div>
  ${floor(970, 650, 500)}${prod('clear-12h', 970, 668, 330)}`;
});

add('4-gioi-thieu', 'cau-chuyen-thuong-hieu', 1200, 742, 2000, (t) => `${base(t, '35295043')}
  <div style="position:absolute;left:68px;top:68px;width:640px;display:flex;flex-direction:column;gap:26px">
    ${brand(t, 68)}
    <div class="h1" style="font-size:58px">Đồng hành cùng<br><span class="serif" style="font-size:72px">người nuôi tôm cá</span></div>
    <div class="p" style="font-size:24px">Thủy Sản Tím chọn lọc chủng vi sinh và nguyên liệu, sản xuất tại nhà máy đạt chuẩn ở Việt Nam. Mỗi sản phẩm có mã số công bố, hướng dẫn liều rõ ràng cho ao bạt và ao đất.</div>
    <div style="display:flex;gap:16px;flex-wrap:wrap"><span class="chip">15 sản phẩm</span><span class="chip">Mã số công bố</span><span class="chip">Sản xuất tại Việt Nam</span></div>
  </div>
  ${floor(970, 640, 520)}${prod('biotic-99', 870, 570, 250)}${prod('ben-copper-500', 1075, 570, 250)}${prod('clear-12h', 970, 664, 262)}`);

// 6. Ảnh sản phẩm 1200×1200: ảnh 1 (ảnh bìa) + ảnh 2 (công dụng) cho 15 sản phẩm
const frameBand = (t) => (t === 'a' ? 'rgba(15,4,30,.55)' : t === 'b' ? 'linear-gradient(90deg,#0e7f71,#0b5f56)' : 'linear-gradient(90deg,#86198f,#4a044e)');
for (const s of Object.keys(SP)) {
  add('5-anh-san-pham', `sp-${s}-1-anh-bia`, 1080, 1080, 1200, (t) => {
    const p = SP[s], H = p.dang === 'goi' ? 560 : 640;
    return `${baseSq(t)}
    <div style="position:absolute;left:42px;top:42px">${brand(t, 68)}</div>
    <div style="position:absolute;right:42px;top:52px" class="chip">${p.nhan_phu.join(' · ')}</div>
    ${floor(540, 790, 760)}${prod(s, 540, 800, H)}
    <div style="position:absolute;left:0;right:0;bottom:0;height:226px;padding:26px 68px;display:flex;flex-direction:column;justify-content:center;gap:6px;background:${frameBand(t)};color:#fff;border-top:3px solid #c9a45c">
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:26px"><div style="font-weight:700;font-size:58px;letter-spacing:.02em;line-height:1.1">${p.ten}</div>
        ${/^\d/.test(p.the_tich) ? `<div style="font-family:CG,serif;font-weight:600;font-size:52px;color:#e8cf8f;white-space:nowrap">${p.the_tich}</div>` : ''}</div>
      <div style="font-size:26px;line-height:1.45;color:rgba(255,255,255,.88)">${p.phu_de}</div>
      <div style="font-size:16px;letter-spacing:.16em;color:#e8cf8f;font-weight:600;margin-top:4px">CHÍNH HÃNG · MÃ SỐ ${p.ma_so}</div>
    </div>`;
  });
  add('5-anh-san-pham', `sp-${s}-2-cong-dung`, 1080, 1080, 1200, (t) => {
    const p = SP[s], cd = p.cong_dung.slice(0, 4).map((x) => x.replace(/\.$/, ''));
    const fs = cd.join('').length > 330 ? 22 : 24;
    return `${baseSq(t)}
    <div style="position:absolute;left:68px;top:68px;width:560px;display:flex;flex-direction:column;gap:16px">
      <div class="kick">Công dụng</div>
      <div class="h1" style="font-size:62px">${p.ten}</div>
      <div class="serif" style="font-size:34px;line-height:1.3">${p.phu_de}</div>
    </div>
    ${floor(850, 440, 380)}${prod(s, 850, 450, p.dang === 'goi' ? 290 : 380)}
    <div style="position:absolute;left:68px;right:68px;top:${cd.length > 3 ? 470 : 500}px;display:flex;flex-direction:column;gap:16px">
      ${cd.map((x) => `<div style="display:flex;gap:16px;align-items:flex-start;padding:16px 26px;border-radius:26px;background:var(--card);border:1.5px solid var(--line)">
        <i style="flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;margin-top:2px;background:${t === 'a' ? 'var(--gold)' : 'var(--acc)'}"><span style="width:20px;height:20px;display:block">${ICON.check}</span></i>
        <div style="font-weight:500;font-size:${fs}px;line-height:1.5">${x}</div></div>`).join('')}
    </div>
    <div style="position:absolute;left:68px;bottom:26px;font-size:16px;letter-spacing:.16em;font-weight:600;color:var(--acc)">THỦY SẢN TÍM · CHÍNH HÃNG · MÃ SỐ ${p.ma_so}</div>`;
  });
}

// ───────── xuất ảnh ─────────
const pick = process.argv[2] && process.argv[2] !== 'all' ? [process.argv[2]] : Object.keys(THEMES);
const only = process.argv[3];
const browser = await chromium.launch();
mkdirSync(`${HERE}/build-kieu-moi`, { recursive: true });
for (const t of pick) {
  const root = `${HERE}/xuat-kieu-moi/${THEMES[t].name}`; if (!only) rmSync(root, { recursive: true, force: true });
  let n = 0;
  for (const m of M) {
    if (only && !m.file.includes(only)) continue;
    const page = await browser.newPage({ viewport: { width: m.w, height: m.h }, deviceScaleFactor: m.outW / m.w });
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(THEMES[t])}</style></head><body><div class="cv" style="width:${m.w}px;height:${m.h}px">${m.body(t)}</div></body></html>`;
    const f = `${HERE}/build-kieu-moi/${t}-${m.file}.html`; writeFileSync(f, html);
    await page.goto(pathToFileURL(f).href, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
    mkdirSync(`${root}/${m.dir}`, { recursive: true });
    const out = `${root}/${m.dir}/${m.file}.jpg`;
    await page.locator('.cv').screenshot({ path: out, type: 'jpeg', quality: 90 });
    if (statSync(out).size > 2e6) await page.locator('.cv').screenshot({ path: out, type: 'jpeg', quality: 80 });
    await page.close(); n++;
  }
  console.log('xong', THEMES[t].name, n, 'ảnh');
}
await browser.close();
