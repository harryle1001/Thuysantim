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
    <div class="p">19 sản phẩm: vi sinh, xử lý nước, khoáng, gan ruột</div>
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
    ${box(ICON.shield(ic), 'Chính hãng 100%', 'Nhãn mác đầy đủ trên bao bì')}
    ${box(ICON.factory(ic), 'Nhà máy đạt chuẩn', 'Sản xuất tại Việt Nam, kiểm soát từng lô')}
    ${box(ICON.cash(ic), 'Thanh toán khi nhận hàng', 'Kiểm tra hàng rồi mới trả tiền')}
    ${t === 'a' ? box(ICON.chat(ic), 'Kỹ thuật viên tư vấn', 'Chat với shop để được tính liều theo ao') : ''}
  </div>
  ${t !== 'a' ? `<div style="position:absolute;left:68px;bottom:26px;display:flex;align-items:center;gap:16px"><div style="width:42px;height:42px">${ICON.chat(ic)}</div><div style="font-weight:600;font-size:21px">Chat với shop để kỹ thuật viên tính liều theo ao</div></div>` : ''}`;
});

// 4. Danh mục — 6 ô vuông (thiết kế 600, xuất 1200) + 2 banner nhóm 1200×600
const CATS = [
  ['danh-muc-vi-sinh', 'Vi sinh đáy ao', 'Mùn bã · nhớt bạt', ['rovazyme', 'clear-12h'], '35295049'],
  ['danh-muc-sat-trung', 'Sát trùng nước', 'Sạch nguồn nước ao nuôi', ['vh-dio-99', 'ben-bkc', 'aqua-squick'], '35295069'],
  ['danh-muc-tao', 'Xử lý tảo', 'Ổn định màu nước', ['ben-copper-500', 'super-cut-alga'], '35295054'],
  ['danh-muc-khi-doc-khoang', 'Khí độc & khoáng', 'NH₃ · lột xác · cứng vỏ', ['vh-yucca-c', 'mix-79'], '5844662'],
  ['danh-muc-loi-khuan', 'Lợi khuẩn', 'Tiêu hóa · đường ruột', ['biotic-99', 'nb-biobest'], '8351680'],
  ['danh-muc-gan-dinh-duong', 'Gan & dinh dưỡng', 'Bồi bổ gan · acid amin', ['liver-max', 'vh-liver-pro', 'amin-care', 'prozym'], '8351681'],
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
    <div style="position:absolute;left:0;right:0;bottom:68px;display:flex;justify-content:center"><span class="cta">Xem toàn bộ 19 sản phẩm</span></div>`;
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
    <div class="p" style="font-size:24px">Thủy Sản Tím chọn lọc chủng vi sinh và nguyên liệu, sản xuất tại nhà máy đạt chuẩn ở Việt Nam. Mỗi sản phẩm có hướng dẫn liều rõ ràng cho ao bạt và ao đất.</div>
    <div style="display:flex;gap:16px;flex-wrap:wrap"><span class="chip">19 sản phẩm</span><span class="chip">Chính hãng</span><span class="chip">Sản xuất tại Việt Nam</span></div>
  </div>
  ${floor(970, 640, 520)}${prod('biotic-99', 870, 570, 250)}${prod('ben-copper-500', 1075, 570, 250)}${prod('clear-12h', 970, 664, 262)}`);

// 6. Ảnh sản phẩm 1200×1200: ảnh 1 (ảnh bìa) + ảnh 2 (công dụng) cho 19 sản phẩm
const frameBand = (t) => (t === 'a' ? 'rgba(15,4,30,.55)' : t === 'b' ? 'linear-gradient(90deg,#0e7f71,#0b5f56)' : 'linear-gradient(90deg,#86198f,#4a044e)');
for (const s of Object.keys(SP)) {
  add('5-anh-san-pham', `sp-${s}-1-anh-bia`, 1080, 1080, 1200, (t) => {
    const p = SP[s], H = p.dang === 'goi' ? 560 : 640;
    return `${baseSq(t)}
    <div style="position:absolute;left:42px;top:42px">${brand(t, 68)}</div>
    ${p.nhan_phu.length ? `<div style="position:absolute;right:42px;top:52px" class="chip">${p.nhan_phu.join(' · ')}</div>` : ''}
    ${floor(540, 790, 760)}${prod(s, 540, 800, H)}
    <div style="position:absolute;left:0;right:0;bottom:0;height:226px;padding:26px 68px;display:flex;flex-direction:column;justify-content:center;gap:6px;background:${frameBand(t)};color:#fff;border-top:3px solid #c9a45c">
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:26px"><div style="font-weight:700;font-size:58px;letter-spacing:.02em;line-height:1.1">${p.ten}</div>
        ${/^\d/.test(p.the_tich) ? `<div style="font-family:CG,serif;font-weight:600;font-size:52px;color:#e8cf8f;white-space:nowrap">${p.the_tich}</div>` : ''}</div>
      <div style="font-size:26px;line-height:1.45;color:rgba(255,255,255,.88)">${p.phu_de}</div>
      <div style="font-size:16px;letter-spacing:.16em;color:#e8cf8f;font-weight:600;margin-top:4px">CHÍNH HÃNG · SẢN XUẤT TẠI VIỆT NAM</div>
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
    <div style="position:absolute;left:68px;bottom:26px;font-size:16px;letter-spacing:.16em;font-weight:600;color:var(--acc)">THỦY SẢN TÍM · CHÍNH HÃNG</div>`;
  });
}

// 7. Banner thêm (bt-*): ưu đãi/chiết khấu, nhiều hình ảnh, tổng hợp — chỉ SP được bán trên Shopee.
// Theo chính sách sàn: không ghi mã số công bố, hotline, "thuốc/trị"; LIVER-MAX ghi "hỗ trợ chức năng gan tụy".
// BEN COPPER 500 không đưa vào (nhóm hóa chất không được lên sàn/quảng cáo).
const S5 = ['clear-12h', 'mix-79', 'liver-max', 'biotic-99', 'amin-care'];
const PD = { 'liver-max': 'Bổ sung sorbitol, methionine, betaine, hỗ trợ chức năng gan tụy' };
const pd = (s) => PD[s] || SP[s].phu_de;
const HSD = 'Hạn dùng đến 31/12/2026';
const V = {
  g10: { top: 'GIẢM', big: '10%', cond: 'Đơn từ 300K', sub: 'Giảm tối đa 50K', code: 'THUYG10' },
  g40: { top: 'GIẢM', big: '40K', cond: 'Đơn từ 600K', sub: 'Cho đơn hàng lớn', code: 'THUYG40K' },
  moi: { top: 'KHÁCH MỚI', big: '20K', cond: 'Đơn từ 150K', sub: 'Đơn đầu tiên tại shop', code: 'THUYMOI20' },
  lai: { top: 'MUA LẠI', big: '30K', cond: 'Đơn từ 300K', sub: 'Dành cho khách quen', code: 'THUYLAI30' },
  fol: { top: 'THEO DÕI', big: '20K', cond: 'Đơn từ 150K', sub: 'Bấm Theo dõi shop để nhận' },
  live: { top: 'XEM LIVE', big: '12%', cond: 'Đơn từ 200K', sub: 'Giảm tối đa 60K' },
};
const grad = 'linear-gradient(135deg,#86198f,#4a044e)';
const tk = (v, w, h, big = 52) => `<div style="position:relative;flex:none;width:${w}px;height:${h}px;display:flex;border-radius:16px;background:#fff;border:1.5px solid rgba(74,4,78,.16);box-shadow:0 10px 26px rgba(74,4,78,.12)">
  <div style="width:38.2%;border-radius:15px 0 0 15px;background:${grad};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">
    <div style="font-size:16px;font-weight:600;letter-spacing:.12em">${v.top}</div><div style="font-weight:700;font-size:${big}px;line-height:1">${v.big}</div></div>
  <div style="position:absolute;left:calc(38.2% - 10px);top:-11px;width:20px;height:20px;border-radius:50%;background:#f5eff9;border-bottom:1.5px solid rgba(74,4,78,.16)"></div>
  <div style="position:absolute;left:calc(38.2% - 10px);bottom:-11px;width:20px;height:20px;border-radius:50%;background:#f5eff9;border-top:1.5px solid rgba(74,4,78,.16)"></div>
  <div style="flex:1;padding:10px 16px 10px 26px;display:flex;flex-direction:column;justify-content:center;gap:6px;border-left:2px dashed rgba(74,4,78,.25)">
    <div style="font-weight:700;font-size:24px;line-height:1.2">${v.cond}</div>
    <div style="font-size:16px;line-height:1.4;color:var(--fg2)">${v.sub}</div>
    ${v.code ? `<div style="font-weight:700;font-size:16px;letter-spacing:.08em;color:var(--acc)">MÃ: ${v.code}</div>` : ''}</div></div>`;
const plus = (x, y) => `<div style="position:absolute;left:${x - 26}px;top:${y - 26}px;width:52px;height:52px;border-radius:50%;background:${grad};color:#fff;display:grid;place-items:center;font-weight:700;font-size:42px;line-height:1;box-shadow:0 10px 26px rgba(74,4,78,.3)"><span style="margin-top:-6px">+</span></div>`;
const tag = (x, y, s) => `<div style="position:absolute;left:${x - 130}px;top:${y}px;width:260px;text-align:center"><div style="font-weight:700;font-size:24px;letter-spacing:.02em">${SP[s].ten}</div><div style="font-size:16px;line-height:1.5;color:var(--fg2)">${SP[s].dang === 'goi' ? 'Gói ' : 'Chai '}${SP[s].the_tich}</div></div>`;

// 7a. Ưu đãi tổng hợp: 4 mã trong một banner
add('6-banner-them', 'bt-01-uu-dai-tong-hop', 1200, 600, 2000, (t) => `${baseSq(t)}
  <div class="ring" style="width:742px;height:742px;right:-371px;bottom:-371px;border-width:42px;border-color:rgba(122,31,134,.10)"></div>
  <div style="position:absolute;left:68px;top:52px;width:378px;display:flex;flex-direction:column;gap:16px">
    <img src="${LOGO.c}" style="width:68px;height:68px">
    <div class="kick">Ưu đãi tháng 12</div>
    <div class="h1" style="font-size:58px">Săn mã<br><span class="serif" style="font-size:68px">giảm đến 50K</span></div>
    <div class="p" style="font-size:21px">${HSD}. Lưu mã trước khi đặt hàng.</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Lưu mã ngay</span></div>
  <div style="position:absolute;left:478px;top:68px;display:grid;grid-template-columns:330px 330px;gap:26px 16px">
    ${tk(V.g10, 330, 210, 58)}${tk(V.g40, 330, 210, 58)}${tk(V.moi, 330, 210, 58)}${tk(V.lai, 330, 210, 58)}</div>`);

// 7b. Banner từng mã (chữ số lớn + sản phẩm)
const HERO = [
  ['bt-02-giam-10', V.g10, 'Mã giảm giá shop', 'GIẢM', '10%', 'Tối đa 50K cho đơn từ 300K', ['liver-max', 'clear-12h', 'biotic-99']],
  ['bt-03-giam-40k', V.g40, 'Đơn lớn · tiết kiệm lớn', 'GIẢM', '40K', 'Cho đơn hàng từ 600K', ['mix-79', 'clear-12h', 'amin-care']],
  ['bt-04-khach-moi', V.moi, 'Quà chào khách mới', 'GIẢM', '20K', 'Đơn đầu tiên tại shop, từ 150K', ['biotic-99', 'clear-12h', 'liver-max']],
  ['bt-05-mua-lai', V.lai, 'Tri ân khách quen', 'GIẢM', '30K', 'Khách mua lại, đơn từ 300K', ['amin-care', 'mix-79', 'liver-max']],
  ['bt-06-theo-doi-shop', V.fol, 'Theo dõi shop', 'NHẬN', '20K', 'Bấm Theo dõi, nhận mã cho đơn từ 150K', ['clear-12h', 'biotic-99', 'amin-care']],
  ['bt-07-xem-live-video', V.live, 'Xem Live & Video của shop', 'GIẢM', '12%', 'Tối đa 60K cho đơn từ 200K', ['liver-max', 'mix-79', 'biotic-99']],
];
for (const [file, v, kick, lead, big, desc, ps] of HERO) add('6-banner-them', file, 1200, 600, 2000, (t) => {
  const [l, c, r] = ps, h = (s, k) => (SP[s].dang === 'goi' ? k * 0.88 : k);
  return `${base(t, '35295069')}
  <div style="position:absolute;left:68px;top:42px;width:660px;display:flex;flex-direction:column;gap:10px">
    <div class="kick">${kick}</div>
    <div style="display:flex;align-items:flex-end;gap:16px">
      <div style="font-weight:700;font-size:42px;line-height:1;padding-bottom:26px">${lead}</div>
      <div style="font-weight:700;font-size:178px;line-height:.92;letter-spacing:-.03em;background:${grad};-webkit-background-clip:text;background-clip:text;color:transparent">${big}</div>
    </div>
    <div class="p" style="font-size:26px;font-weight:600;color:var(--fg)">${desc}</div>
    <div style="display:flex;gap:16px;align-items:center;margin-top:10px">
      ${v.code ? `<div style="height:52px;padding:0 26px;border:2px dashed var(--acc);border-radius:16px;display:flex;align-items:center;gap:10px;background:#fff"><span style="font-size:16px;color:var(--fg2);font-weight:600">MÃ</span><span style="font-weight:700;font-size:26px;letter-spacing:.08em;color:var(--acc)">${v.code}</span></div>` : ''}
      <span class="chip">${HSD}</span></div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">${v.code ? 'Lưu mã ngay' : file.includes('theo-doi') ? 'Theo dõi shop' : 'Xem Live ngay'}</span></div>
  ${floor(955, 548, 560)}${prod(l, 805, 488, h(l, 226))}${prod(r, 1100, 488, h(r, 226))}${prod(c, 955, 566, h(c, 262))}`;
});

// 7c. Nhiều hình ảnh: bộ 5 sản phẩm, combo, ảnh ao
add('6-banner-them', 'bt-08-tron-bo-5-san-pham', 1200, 600, 2000, (t) => {
  const xs = [178, 389, 600, 811, 1022];
  return `${baseSq(t)}<div class="ring" style="width:1100px;height:1100px;left:50px;top:300px;border-width:42px;border-color:rgba(95,196,180,.16)"></div>
  <div style="position:absolute;left:0;right:0;top:42px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">
    <div class="kick">Trọn bộ chăm ao</div>
    <div class="h2" style="font-size:46px">Từ đáy ao <span class="serif" style="font-size:56px">đến gan ruột tôm</span></div></div>
  ${floor(600, 440, 1060)}${S5.map((s, i) => prod(s, xs[i], 440, SP[s].dang === 'goi' ? 196 : 226)).join('')}
  ${S5.map((s, i) => `<div style="position:absolute;left:${xs[i] - 105}px;top:466px;width:210px;text-align:center"><div style="font-weight:700;font-size:21px">${SP[s].ten}</div><div style="font-size:16px;line-height:1.4;color:var(--fg2)">${['Đáy sạch', 'Khoáng · vỏ', 'Gan tụy', 'Lợi khuẩn', 'Đạm cá'][i]}</div></div>`).join('')}`;
});

add('6-banner-them', 'bt-09-combo-day-sach-vo-cung', 1200, 600, 2000, (t) => `${baseSq(t)}
  <div style="position:absolute;left:68px;top:68px;width:410px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Combo môi trường</div>
    <div class="h1" style="font-size:56px">Đáy sạch<br><span class="serif" style="font-size:64px">vỏ cứng chắc</span></div>
    <div class="p" style="font-size:21px">CLEAR 12H xử lý mùn bã, nhớt bạt. MIX 79 bổ sung khoáng, hỗ trợ lột xác và tạo vỏ.</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Mua combo</span></div>
  ${floor(640, 430, 340)}${floor(1000, 430, 340)}${prod('clear-12h', 640, 430, 262)}${prod('mix-79', 1000, 430, 262)}${plus(820, 300)}
  ${tag(640, 446, 'clear-12h')}${tag(1000, 446, 'mix-79')}`);

add('6-banner-them', 'bt-10-combo-gan-ruot', 1200, 600, 2000, (t) => `${baseSq(t)}
  <div style="position:absolute;left:0;right:0;top:42px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center">
    <div class="kick">Combo bổ sung thức ăn</div>
    <div class="h2" style="font-size:46px">Gan tụy khỏe, ruột khỏe <span class="serif" style="font-size:56px">tôm ăn mạnh</span></div></div>
  ${[[300, 'liver-max'], [600, 'biotic-99'], [900, 'amin-care']].map(([x, s]) => floor(x, 440, 300) + prod(s, x, 440, 262) + tag(x, 456, s)).join('')}
  ${plus(450, 330)}${plus(750, 330)}`);

add('6-banner-them', 'bt-11-ao-nuoi-nhieu-anh', 1200, 600, 2000, (t) => {
  const tile = (x, y, w, h, id) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:26px;background:url(${BG(id)}) center/cover;box-shadow:0 16px 42px rgba(40,30,60,.18);border:6px solid #fff"></div>`;
  return `${baseSq(t)}
  ${tile(42, 42, 420, 516, '35295070')}${tile(478, 42, 262, 250, '35295049')}${tile(478, 308, 262, 250, '8351681')}
  <div style="position:absolute;left:782px;top:52px;width:376px;display:flex;flex-direction:column;gap:16px">
    <img src="${LOGO.c}" style="width:68px;height:68px">
    <div class="kick">Ao nuôi Việt Nam</div>
    <div class="h2" style="font-size:42px;line-height:1.2">Đồng hành<br><span class="serif" style="font-size:52px">trên từng ao</span></div>
    <div class="p" style="font-size:20px">Ao bạt, ao đất, tôm hay cá: chat với shop để được tính liều.</div>
  </div>
  ${floor(970, 566, 340)}${prod('biotic-99', 905, 556, 140)}${prod('clear-12h', 1050, 566, 126)}`;
});

// 7d. Tổng hợp: banner ngang + ảnh dọc dài (sản phẩm + ưu đãi + cam kết)
add('6-banner-them', 'bt-12-tong-hop-ngang', 1200, 600, 2000, (t) => `${base(t)}
  <div style="position:absolute;left:68px;top:42px">${brand(t, 68)}</div>
  <div style="position:absolute;left:68px;top:150px;width:560px;display:flex;flex-direction:column;gap:16px">
    <div class="h1" style="font-size:54px">Mọi thứ cho ao nuôi<br><span class="serif" style="font-size:64px">trong một shop</span></div>
    <div style="display:flex;flex-direction:column;gap:10px">${li('Chính hãng, sản xuất tại Việt Nam')}${li('Kiểm tra hàng rồi mới trả tiền')}${li('Kỹ thuật viên tư vấn liều theo ao')}</div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:68px;background:${grad};color:#fff;display:flex;align-items:center;justify-content:center;gap:42px;font-weight:600;font-size:21px">
    <span>Mã giảm 10% · tối đa 50K</span><span style="opacity:.5">|</span><span>Khách mới giảm 20K</span><span style="opacity:.5">|</span><span>Khách quen giảm 30K</span></div>
  ${floor(940, 520, 560)}${prod('mix-79', 760, 440, 176)}${prod('amin-care', 1110, 440, 214)}${prod('liver-max', 860, 500, 236)}${prod('biotic-99', 1030, 500, 236)}${prod('clear-12h', 945, 532, 236)}`);

add('6-banner-them', 'bt-13-tong-hop-doc', 1200, 2400, 1200, (t) => {
  const W = 519, H = 400, X0 = 68, Y0 = 940, G = 26;
  const card = (s, x, y, w) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${H}px;border-radius:42px;background:#fff;border:1.5px solid var(--line);box-shadow:0 16px 42px rgba(40,30,60,.10);overflow:hidden">
    ${floor(w / 2, 246, 360)}${prod(s, w / 2, 246, SP[s].dang === 'goi' ? 186 : 210)}
    <div style="position:absolute;left:26px;right:26px;top:262px;text-align:center"><div style="font-weight:700;font-size:30px">${SP[s].ten}</div>
    <div style="font-size:18px;line-height:1.5;color:var(--fg2);margin-top:6px">${pd(s)}</div></div></div>`;
  const cards = S5.slice(0, 4).map((s, i) => card(s, X0 + (i % 2) * (W + G), Y0 + Math.floor(i / 2) * (H + G), W)).join('') + card(S5[4], X0, Y0 + 2 * (H + G), 1064);
  const trust = (i, a) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div style="width:68px;height:68px">${i}</div><div style="font-weight:600;font-size:21px;line-height:1.4">${a}</div></div>`;
  return `<div class="bgC"></div><div class="ring" style="width:1100px;height:1100px;left:400px;top:-660px;border-width:42px;border-color:rgba(95,196,180,.18)"></div>
    <div style="position:absolute;left:0;right:0;top:68px;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center">
      <img src="${LOGO.c}" style="width:110px;height:110px">
      <div class="kick">Thủy Sản Tím trên Shopee</div>
      <div class="h1" style="font-size:62px">Ưu đãi & sản phẩm <span class="serif" style="font-size:74px">tháng 12</span></div>
      <div class="p" style="font-size:24px">${HSD}</div></div>
    <div style="position:absolute;left:68px;top:440px;display:grid;grid-template-columns:519px 519px;gap:26px">
      ${tk(V.g10, 519, 200, 68)}${tk(V.g40, 519, 200, 68)}${tk(V.moi, 519, 200, 68)}${tk(V.lai, 519, 200, 68)}</div>
    <div style="position:absolute;left:68px;right:68px;top:888px;height:2px;background:rgba(74,4,78,.10)"></div>${cards}
    <div style="position:absolute;left:68px;right:68px;top:2238px;display:flex;gap:26px">${trust(ICON.shield('#86198f'), 'Chính hãng 100%')}${trust(ICON.cash('#86198f'), 'Kiểm hàng rồi trả tiền')}${trust(ICON.chat('#86198f'), 'Chat kỹ thuật viên')}</div>`;
});

// 7e. Ô danh mục 1:1 (1000×1000) — 6 nhóm để khách bấm vào. Ảnh EDTA 99, VH-CANCI MILK tách nền 02/12 (spt/).
const hp = (s, k) => (SP[s].dang === 'goi' ? k * 0.9 : k);
const TILES = [
  ['bt-o-xu-ly-moi-truong', 'Xử lý môi trường', 'Vi sinh đáy ao · nhớt bạt', ['rovazyme', 'clear-12h']],
  ['bt-o-khi-doc-phen', 'Khí độc – phèn', 'Hấp thu NH₃ · làm mềm nước', ['vh-yucca-c', 'edta-99']],
  ['bt-o-sat-trung-xu-ly-tao', 'Sát trùng – xử lý tảo', 'Ổn định màu nước', ['ben-bkc', 'aqua-squick', 'ben-copper-500']],
  ['bt-o-khoang-lot-xac', 'Khoáng – lột xác', 'Cứng vỏ · tôm lớn đều', ['mix-79', 'vh-canci-milk', 'vita-c-tat-new']],
  ['bt-o-gan-tieu-hoa', 'Gan – tiêu hóa', 'Hỗ trợ chức năng gan tụy', ['liver-max', 'prozym', 'vh-liver-pro']],
  ['bt-o-loi-khuan-dinh-duong', 'Lợi khuẩn – dinh dưỡng', 'Đường ruột · đạm cá', ['biotic-99', 'nb-biobest', 'amin-care']],
];
// ô vuông 1000×1000 (thiết kế 600): sân khấu sản phẩm 61.8% trên, nhãn 38.2% dưới
for (const [file, name, sub, list] of TILES) add('6-banner-them', file, 600, 600, 1000, (t) => {
  const n = list.length, span = n === 2 ? 178 : 160, Y = 371;
  return `<div class="bgC"></div>
    <div style="position:absolute;left:26px;right:26px;top:26px;height:${Y - 10}px;border-radius:42px;background:radial-gradient(ellipse 70% 80% at 50% 100%,#ffffff 0%,#f3ecf8 61.8%,#e9def2 100%);overflow:hidden">
      <div class="ring" style="width:420px;height:420px;left:48px;top:68px;border-width:26px;border-color:rgba(122,31,134,.10)"></div>
      <div class="ring" style="width:300px;height:300px;left:108px;top:128px;border-width:16px;border-color:rgba(95,196,180,.22)"></div></div>
    ${floor(300, Y - 16, 480)}${list.map((s, i) => prod(s, 300 + (i - (n - 1) / 2) * span, Y - 16 + (n === 3 && i === 1 ? 10 : 0), hp(s, n === 3 ? 236 : 262))).join('')}
    <div style="position:absolute;left:0;right:0;top:${Y + 26}px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px">
      <div style="font-weight:700;font-size:42px;line-height:1.2">${name}</div>
      <div style="font-size:21px;color:var(--fg2);font-weight:500">${sub}</div>
      <div style="margin-top:6px;height:42px;padding:0 26px;border-radius:26px;background:${grad};color:#fff;font-weight:700;font-size:18px;display:flex;align-items:center;gap:6px">Xem ngay <span style="font-size:26px;margin-top:-4px">›</span></div></div>`;
});

// 7f. 2 banner nhóm còn thiếu (2:1)
const NHOM = [
  ['nhom-khoang-lot-xac', 'Khoáng – lột xác', 'Vỏ cứng, tôm lớn đều', ['mix-79', 'vh-canci-milk', 'vita-c-tat-new'], 'MIX 79 khoáng tạt ao · VH-CANCI MILK bổ sung canxi, kali · VITA C TAT NEW vitamin C tạt ao'],
  ['nhom-gan-tieu-hoa', 'Gan – tiêu hóa', 'Tôm ăn khỏe, hấp thu tốt', ['liver-max', 'vh-liver-pro', 'prozym'], 'LIVER-MAX, VH-LIVER PRO hỗ trợ chức năng gan tụy · PROZYM enzyme tiêu hóa'],
  ['nhom-sat-trung-xu-ly-tao', 'Sát trùng – xử lý tảo', 'Nguồn nước sạch, màu nước ổn định', ['ben-bkc', 'ben-copper-500', 'edta-99'], 'Sát trùng nguồn nước, xử lý tảo, xử lý phèn và làm mềm nước'],
];
for (const [file, title, tg, row, note] of NHOM) add('6-banner-them', `bt-${file}`, 1200, 600, 2000, (t) => `${base(t)}
  <div style="position:absolute;left:68px;top:68px;width:600px;display:flex;flex-direction:column;gap:16px">
    <div class="kick">Danh mục</div>
    <div class="h1" style="font-size:60px">${title}</div>
    <div class="serif" style="font-size:40px">${tg}</div>
    <div class="p" style="font-size:22px">${note}</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px"><span class="cta">Xem danh mục</span></div>
  ${floor(965, 550, 540)}${row.length === 2
    ? prod(row[0], 870, 540, hp(row[0], 286)) + prod(row[1], 1070, 556, hp(row[1], 300))
    : prod(row[0], 805, 548, 226) + prod(row[1], 960, 556, 236) + prod(row[2], 1110, 552, hp(row[2], 236))}`);

// 7h. Voucher shop 50K / 60K / 70K (điều kiện đơn tối thiểu: xem khi lưu mã)
add('6-banner-them', 'bt-15-voucher-50-60-70k', 1200, 600, 2000, (t) => {
  const vv = (big, cond) => ({ top: 'GIẢM', big, cond, sub: 'Điều kiện xem khi lưu mã' });
  return `${baseSq(t)}<div class="ring" style="width:742px;height:742px;right:-260px;top:-371px;border-width:42px;border-color:rgba(122,31,134,.08)"></div>
  <div style="position:absolute;left:68px;top:52px;display:flex;align-items:center;gap:26px">
    <img src="${LOGO.c}" style="width:68px;height:68px">
    <div><div class="kick">Voucher của shop</div><div class="h1" style="font-size:52px;margin-top:6px">Giảm đến <span class="serif" style="font-size:64px">70K</span> cho đơn hàng</div></div></div>
  <div style="position:absolute;left:68px;top:220px;display:flex;gap:26px">
    ${tk(vv('50K', 'Voucher 50K'), 337, 210, 52)}${tk(vv('60K', 'Voucher 60K'), 337, 210, 52)}${tk(vv('70K', 'Voucher 70K'), 337, 210, 52)}</div>
  <div style="position:absolute;left:68px;bottom:42px;display:flex;align-items:center;gap:26px"><span class="cta">Lưu mã ngay</span>
    <span class="p" style="font-size:21px">Mỗi đơn dùng 1 voucher shop · lưu mã trước khi thanh toán</span></div>`;
});

// 7g. Ưu đãi / Freeship / Mã giảm giá — CHỈ đăng khi shop đã tạo chương trình giảm đến 35% thật
add('6-banner-them', 'bt-14-uu-dai-35-freeship-ma-giam', 1200, 600, 2000, (t) => {
  const col = (h, b, s) => `<div style="flex:1;padding:16px 26px;border-radius:26px;background:#fff;border:1.5px solid var(--line);box-shadow:0 10px 26px rgba(74,4,78,.08)">
    <div style="font-size:16px;font-weight:600;letter-spacing:.16em;color:var(--acc)">${h}</div><div style="font-weight:700;font-size:26px;line-height:1.3;margin-top:6px">${b}</div><div style="font-size:16px;line-height:1.5;color:var(--fg2)">${s}</div></div>`;
  return `${base(t)}
  <div style="position:absolute;left:68px;top:42px;width:700px;display:flex;flex-direction:column;gap:10px">
    <div class="kick">Siêu ưu đãi tại shop</div>
    <div style="display:flex;align-items:flex-end;gap:16px">
      <div style="font-weight:700;font-size:42px;line-height:1.1;padding-bottom:26px">GIẢM<br>ĐẾN</div>
      <div style="font-weight:700;font-size:178px;line-height:.92;letter-spacing:-.03em;background:${grad};-webkit-background-clip:text;background-clip:text;color:transparent">35%</div>
    </div>
    <div style="display:flex;gap:16px;margin-top:10px">${col('ƯU ĐÃI', 'Giảm đến 35%', 'Sản phẩm chọn lọc')}${col('FREESHIP', 'Miễn phí ship', 'Theo mã Freeship Shopee')}${col('MÃ GIẢM GIÁ', 'Thêm đến 50K', 'Mã shop THUYG10')}</div>
  </div>
  <div style="position:absolute;left:68px;bottom:42px;display:flex;align-items:center;gap:26px"><span class="cta">Mua ngay</span><span class="chip">${HSD}</span></div>
  ${floor(1000, 548, 380)}${prod('liver-max', 930, 500, 214)}${prod('biotic-99', 1080, 500, 214)}${prod('clear-12h', 1005, 566, 230)}`;
});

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
