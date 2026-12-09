#!/usr/bin/env node
'use strict';
// Bộ ảnh gian hàng Shopee + banner quảng cáo cho Thủy Sản Tím.
//   node shopee/build.js            (tất cả)      node shopee/build.js --chi c1,sp-clear-12h
// Ảnh nền: ảnh thật Pexels (shopee/anh/, xem CREDITS.md). Ảnh sản phẩm: ảnh trên web (public/img/products) phóng lanczos (shopee/sp/).
// Ra: shopee/xuat/4k/<nhom>/<id>.png (bản gốc 4K) và shopee/xuat/shopee/<nhom>/<id>.jpg (đúng cỡ Shopee, ≤ 2 MB).
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const PHI = 1.61803;
const ROOT = __dirname;
const D = JSON.parse(fs.readFileSync(path.join(ROOT, '..', 'nhan', 'san-pham.json'), 'utf8'));
const SP = Object.fromEntries(D.san_pham.map((p) => [p.slug, p]));
const HOT = D.phan_phoi.hotline, WEB = D.phan_phoi.web;
const url = (p) => encodeURI('file:///' + path.resolve(ROOT, p).replace(/\\/g, '/'));
const IMG = (slug) => url(`sp/${slug}.png`);
const PH = (id) => url(`anh/pexels-${id}.jpg`);
const LOGO = url('../public/brand/logo-tim-4k/png/logo-tim-2048px-nen-trong.png');
const LOGO_W = url('../public/brand/logo-tim-4k/png/logo-tim-trang-4096px-nen-trong.png');
const FONT = url('../nhan/fonts');
const args = process.argv.slice(2);
const only = (() => { const i = args.indexOf('--chi'); return i > -1 ? args[i + 1].split(',') : null; })();
const sach = (s) => !/\[ĐIỀN\]/.test(s);
const LOAI = { 'vi-sinh': 'Vi sinh', 'sat-trung': 'Sát trùng', 'khi-doc': 'Khí độc', khoang: 'Khoáng', 'xu-ly-tao': 'Xử lý tảo', 'loi-khuan': 'Lợi khuẩn', 'dinh-duong': 'Dinh dưỡng', gan: 'Gan' };

// ---------- CSS chung (thang φ: 10 16 26 42 68 110 178 · khoảng cách 6 10 16 26 42 68 110) ----------
const CSS = `
@font-face{font-family:BVP;font-weight:400;src:url(${FONT}/be-vietnam-pro-vietnamese-400-normal.woff2),url(${FONT}/be-vietnam-pro-latin-400-normal.woff2)}
@font-face{font-family:BVP;font-weight:500;src:url(${FONT}/be-vietnam-pro-vietnamese-500-normal.woff2)}
@font-face{font-family:BVP;font-weight:600;src:url(${FONT}/be-vietnam-pro-vietnamese-600-normal.woff2)}
@font-face{font-family:BVP;font-weight:700;src:url(${FONT}/be-vietnam-pro-vietnamese-700-normal.woff2)}
@font-face{font-family:BVPL;font-weight:400;src:url(${FONT}/be-vietnam-pro-latin-400-normal.woff2)}
@font-face{font-family:BVPL;font-weight:700;src:url(${FONT}/be-vietnam-pro-latin-700-normal.woff2)}
@font-face{font-family:CG;font-style:italic;font-weight:500;src:url(${FONT}/cormorant-garamond-vietnamese-500-italic.woff2),url(${FONT}/cormorant-garamond-latin-500-italic.woff2)}
@font-face{font-family:CG;font-weight:600;src:url(${FONT}/cormorant-garamond-vietnamese-600-normal.woff2),url(${FONT}/cormorant-garamond-latin-600-normal.woff2)}
:root{--phi:1.61803;--tim:#4a044e;--tim2:#86198f;--dem:#1e0b3a;--vang:#c9a35a;--vang2:#b8914a;--kem:#faf7fb;--spbg:#ebe5ec;--chu:#2a1530}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:transparent}
body{font-family:BVP,BVPL,sans-serif;color:var(--chu);-webkit-font-smoothing:antialiased;line-height:1.3}
.c{position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.ov{position:absolute;inset:0}
.it{font-family:CG,serif;font-style:italic;font-weight:500}
.up{text-transform:uppercase;letter-spacing:.16em}
.sp{background:var(--spbg);border-radius:16px;overflow:hidden;position:relative}
.sp img{display:block;width:100%;height:100%;object-fit:cover}
.sh{box-shadow:0 26px 68px rgba(20,4,30,.38),0 6px 16px rgba(20,4,30,.22)}
.btn{display:inline-flex;align-items:center;gap:.5em;font-weight:700;border-radius:999px;white-space:nowrap}
.hot{font-weight:700;letter-spacing:.02em;white-space:nowrap}
.lock{display:flex;align-items:center}
.lock img{display:block}
.lock b{display:block;font-weight:700;letter-spacing:.2em;line-height:1}
.lock i{display:block;font-family:CG,serif;font-style:italic;font-weight:500;letter-spacing:.02em;line-height:1.1}
.tick{display:flex;gap:.6em;align-items:flex-start}
.tick:before{content:"";flex:none;width:.62em;height:.62em;margin-top:.36em;border-radius:50%;background:var(--vang)}
.chip{display:inline-block;border-radius:999px;font-weight:600;white-space:nowrap}
.gold{color:var(--vang)}
.wave{position:absolute;border-radius:50%;border-style:solid}
`;
// Logo + chữ (sáng/tối), cỡ theo chiều cao h
function lock(h, dark, tag = true) {
  return `<div class="lock" style="gap:${h * 0.38}px"><img src="${dark ? LOGO_W : LOGO}" style="width:${h}px;height:${h}px">
  <div><b style="font-size:${h * 0.34}px;color:${dark ? '#fff' : 'var(--tim)'}">THỦY SẢN TÍM</b>${tag ? `<i style="font-size:${h * 0.28}px;margin-top:${h * 0.12}px;color:${dark ? 'var(--vang)' : 'var(--vang2)'}">Tinh hoa sinh học · Vững vàng mùa vụ</i>` : ''}</div></div>`;
}
const card = (slug, w, h, r = 16, extra = '') => `<div class="sp sh" style="width:${w}px;height:${h}px;border-radius:${r}px;${extra}"><img src="${IMG(slug)}"></div>`;
// vòng cung sóng φ (họa tiết nhãn) – vẽ bằng viền tròn
function arcs(x, y, r0, col = ['#86198f', '#c9a35a', '#ffffff'], op = 0.5, step = 0.618) {
  return col.map((c, i) => { const r = r0 * Math.pow(step, i); const bw = r0 * 0.06 * Math.pow(step, i); return `<div class="wave" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-width:${bw}px;border-color:${c};opacity:${op}"></div>`; }).join('');
}

// ---------------- Thiết kế ----------------
const J = []; // {id, nhom, w, h, html}
const add = (id, nhom, w, h, html) => J.push({ id, nhom, w, h, html });

// 1. Ảnh đại diện shop 1200×1200
add('anh-dai-dien', '1-nhan-dien', 1200, 1200, `<div class="c" style="width:1200px;height:1200px;background:#fff">
  <img src="${LOGO}" style="position:absolute;left:150px;top:150px;width:900px;height:900px"></div>`);

// 2. Ảnh bìa shop 1200×675 (16:9) – nội dung giữa vùng an toàn
add('anh-bia-shop', '1-nhan-dien', 1200, 675, `<div class="c" style="width:1200px;height:675px">
  <div class="bg" style="background-image:url(${PH(5795822)});background-position:50% 40%"></div>
  <div class="ov" style="background:linear-gradient(90deg,rgba(30,11,58,.94) 0%,rgba(74,4,78,.86) 46%,rgba(74,4,78,.25) 80%,rgba(74,4,78,.05))"></div>
  <div style="position:absolute;left:110px;top:178px">${lock(110, true)}
    <div style="margin-top:42px;color:#fff;font-size:26px;font-weight:500;line-height:1.618;max-width:620px">Vi sinh, khoáng, men tiêu hóa và chế phẩm xử lý môi trường cho ao tôm, ao cá</div>
    <div style="margin-top:26px;display:flex;gap:16px;align-items:center"><span class="chip" style="background:var(--vang);color:var(--dem);font-size:26px;padding:10px 26px">Hotline ${HOT}</span><span style="color:#fff;font-size:16px;opacity:.85">${WEB}</span></div></div></div>`);

// 3. Banner trượt 2000×1000 (4 tấm)
const BW = 2000, BH = 1000;
add('carousel-1-thuong-hieu', '2-banner-truot', BW, BH, `<div class="c" style="width:${BW}px;height:${BH}px">
  <div class="bg" style="background-image:url(${PH(6872322)});background-position:50% 55%"></div>
  <div class="ov" style="background:linear-gradient(90deg,rgba(30,11,58,.95) 0%,rgba(74,4,78,.88) 38.2%,rgba(74,4,78,.35) 61.8%,rgba(30,11,58,.15))"></div>
  <div style="position:absolute;left:178px;top:178px;width:900px">${lock(110, true, false)}
    <div class="it" style="margin-top:68px;font-size:110px;line-height:1.05;color:#fff">Tinh hoa sinh học</div>
    <div style="font-size:68px;font-weight:700;color:var(--vang);margin-top:16px;letter-spacing:.01em">Vững vàng mùa vụ</div>
    <div style="margin-top:42px;font-size:42px;color:#fff;line-height:1.45;opacity:.95">15 sản phẩm xử lý môi trường ao nuôi<br>và bổ sung dinh dưỡng cho tôm, cá</div>
    <div class="btn" style="margin-top:68px;background:var(--vang);color:var(--dem);font-size:42px;padding:26px 68px">Xem tất cả sản phẩm →</div></div>
  <div style="position:absolute;left:1236px;top:178px;width:596px;height:644px">
    ${card('clear-12h', 380, 380, 26, 'position:absolute;left:0;top:0')}
    ${card('amin-care', 380, 380, 26, 'position:absolute;left:216px;top:264px')}
  </div></div>`);

const c12 = SP['clear-12h'];
add('carousel-2-clear-12h', '2-banner-truot', BW, BH, `<div class="c" style="width:${BW}px;height:${BH}px;background:var(--kem)">
  <div class="bg" style="left:${BW * 0.5}px;background-image:url(${PH(5786581)});background-position:50% 50%"></div>
  <div class="ov" style="left:${BW * 0.5}px;background:linear-gradient(90deg,var(--kem) 0%,rgba(250,247,251,.85) 18%,rgba(250,247,251,0) 45%)"></div>
  <div style="position:absolute;left:178px;top:110px;width:1040px">
    <div class="up" style="font-size:26px;font-weight:600;color:${c12.mau}">Mùa khô · Ao bạt · Ao đất</div>
    <div style="margin-top:16px;font-size:50px;font-weight:600;color:var(--chu);line-height:1.2;white-space:nowrap">Đáy ao nhiều mùn, bạt nhớt, khí độc tăng?</div>
    <div style="margin-top:26px;font-size:168px;font-weight:700;color:var(--tim);line-height:.95;letter-spacing:-.01em">CLEAR 12H</div>
    <div class="it" style="font-size:56px;color:${c12.mau};margin-top:10px;white-space:nowrap">${c12.phu_de}</div>
    <div style="margin-top:34px;display:grid;gap:12px;font-size:32px;line-height:1.4;max-width:900px">
      <div class="tick">Phân hủy mùn bã, thức ăn thừa, xác tảo ở đáy ao</div>
      <div class="tick">Giảm khí độc NH₃, H₂S và mùi hôi</div>
      <div class="tick">Hỗ trợ làm sạch nhớt bạt, nhớt nước</div></div>
    <div style="margin-top:42px;display:flex;gap:26px;align-items:center"><span class="btn" style="background:var(--tim);color:#fff;font-size:42px;padding:22px 58px">Mua ngay</span><span style="font-size:32px;color:var(--chu)">${c12.quy_cach} · Bacillus spp. 1 × 10⁹ CFU/g</span></div></div>
  ${card('clear-12h', 560, 560, 26, 'position:absolute;left:1270px;top:220px')}</div>`);

add('carousel-3-combo-tom-khoe', '2-banner-truot', BW, BH, `<div class="c" style="width:${BW}px;height:${BH}px">
  <div class="bg" style="left:${BW * 0.382}px;background-image:url(${PH(16521533)});background-position:50% 45%"></div>
  <div class="ov" style="background:linear-gradient(90deg,rgba(30,11,58,1) 0%,rgba(74,4,78,.97) 38.2%,rgba(74,4,78,.55) 58%,rgba(30,11,58,.1) 85%)"></div>
  <div style="position:absolute;left:178px;top:150px;width:960px">
    <div class="up gold" style="font-size:26px;font-weight:600">Combo trộn thức ăn</div>
    <div style="margin-top:26px;font-size:110px;font-weight:700;color:#fff;line-height:1.05">Tôm khỏe<br>từ bên trong</div>
    <div style="margin-top:42px;display:grid;gap:26px;font-size:42px;color:#fff">
      <div class="tick"><span><b>US LACTO</b> · lợi khuẩn, hỗ trợ tiêu hóa</span></div>
      <div class="tick"><span><b>HEPALIVER-FS</b> · hỗ trợ bồi bổ gan</span></div>
      <div class="tick"><span><b>PREMIX ORA</b> · khoáng cứng vỏ</span></div></div>
    <div class="btn" style="margin-top:68px;background:var(--vang);color:var(--dem);font-size:42px;padding:26px 68px">Xem combo →</div></div>
  <div style="position:absolute;left:1130px;top:180px;width:760px;height:700px">
    ${card('us-lacto', 330, 330, 22, 'position:absolute;left:0;top:0')}
    ${card('hepaliver-fs', 330, 330, 22, 'position:absolute;left:380px;top:110px')}
    ${card('premix-ora', 330, 330, 22, 'position:absolute;left:120px;top:370px')}
  </div></div>`);

add('carousel-4-giao-tan-ao', '2-banner-truot', BW, BH, `<div class="c" style="width:${BW}px;height:${BH}px;background:linear-gradient(135deg,#2a0632,#4a044e 55%,#1e0b3a)">
  ${arcs(1680, 1000, 760, ['#86198f', '#c9a35a', '#ffffff'], 0.35)}
  <div style="position:absolute;left:178px;top:96px;width:1160px">${lock(88, true, false)}
    <div style="margin-top:42px;font-size:92px;font-weight:700;color:#fff;line-height:1.05;white-space:nowrap">Đặt hàng dễ, <span class="gold">giao tận ao</span></div>
    <div style="margin-top:42px;display:flex;gap:26px;flex-wrap:wrap">
      ${['Giao tận ao', 'Thu tiền khi nhận', 'Hàng chính hãng nhà sản xuất'].map((t) => `<span class="chip" style="border:3px solid rgba(255,255,255,.55);color:#fff;font-size:32px;padding:16px 36px">✓ ${t}</span>`).join('')}</div>
    <div style="margin-top:68px;color:#fff;font-size:32px;opacity:.85">Gọi tư vấn và đặt hàng</div>
    <div class="hot gold" style="font-size:136px;line-height:1.1">${HOT}</div></div>
  <img src="${PH(12220818)}" style="position:absolute;right:110px;top:178px;width:540px;height:644px;object-fit:cover;border-radius:270px 270px 26px 26px;border:10px solid rgba(201,163,90,.9)"></div>`);

// 4. Ô danh mục 1200×1200
const NHOM = [
  ['vi-sinh', 'Vi sinh xử lý đáy ao', 'Phân hủy mùn bã, giảm khí độc', ['clear-12h', 'rovazyme'], 5786581],
  ['sat-trung', 'Sát trùng nguồn nước', 'Diệt khuẩn nước ao trước và trong vụ', ['ben-bkc', 'vh-glubenco-pro', 'vh-dio-99'], 9210283],
  ['tao-khi-doc', 'Xử lý tảo & khí độc', 'Ổn định màu nước, hấp thu NH₃', ['super-cut-alga', 'ben-copper-500', 'super-yucca'], 4220575],
  ['khoang', 'Khoáng cứng vỏ', 'Tạt ao và trộn thức ăn', ['mix-79', 'premix-ora'], 6872324],
  ['tieu-hoa', 'Tiêu hóa & dinh dưỡng', 'Lợi khuẩn, đạm và acid amin', ['us-lacto', 'biotic-99', 'amin-care'], 16521533],
  ['gan', 'Bổ gan cho tôm cá', 'Sorbitol, methionine, bồi bổ gan', ['hepaliver-fs', 'liver-max'], 8351657],
];
for (const [k, ten, mo, list, ph] of NHOM) {
  const n = list.length, cw = n === 2 ? 440 : 330;
  add(`danh-muc-${k}`, '3-danh-muc', 1200, 1200, `<div class="c" style="width:1200px;height:1200px">
    <div class="bg" style="background-image:url(${PH(ph)})"></div>
    <div class="ov" style="background:linear-gradient(180deg,rgba(30,11,58,.92) 0%,rgba(74,4,78,.7) 30%,rgba(74,4,78,.15) 61.8%,rgba(30,11,58,.5))"></div>
    <div style="position:absolute;left:68px;top:68px;right:68px">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="up gold" style="font-size:26px;font-weight:600">Danh mục · ${n} sản phẩm</span><img src="${LOGO_W}" style="width:110px;height:110px"></div>
      <div style="margin-top:26px;font-size:88px;font-weight:700;color:#fff;line-height:1.08;white-space:nowrap">${ten}</div>
      <div class="it" style="margin-top:16px;font-size:52px;color:#fff;opacity:.92">${mo}</div></div>
    <div style="position:absolute;left:0;right:0;bottom:110px;display:flex;justify-content:center;gap:26px">${list.map((s) => card(s, cw, cw, 22)).join('')}</div></div>`);
}
// Dải danh mục lớn 1200×600: xử lý môi trường / bổ sung thức ăn
for (const [k, ten, mo, list] of [
  ['xu-ly-moi-truong', 'Xử lý môi trường ao nuôi', 'Tạt ao · vi sinh, sát trùng, tảo, khí độc, khoáng', D.san_pham.filter((p) => p.cach_dung === 'tat-ao').map((p) => p.slug)],
  ['bo-sung-thuc-an', 'Bổ sung thức ăn', 'Trộn ăn · lợi khuẩn, đạm, gan, khoáng', D.san_pham.filter((p) => p.cach_dung === 'tron-an').map((p) => p.slug)]]) {
  const show = list.slice(0, 5);
  add(`nhom-${k}`, '3-danh-muc', 1200, 600, `<div class="c" style="width:1200px;height:600px;background:linear-gradient(120deg,#2a0632,#4a044e 61.8%,#1e0b3a)">
    ${arcs(1120, 600, 420, undefined, 0.28)}
    <div style="position:absolute;left:68px;top:68px"><span class="up gold" style="font-size:16px;font-weight:600">${list.length} sản phẩm</span>
      <div style="margin-top:16px;font-size:68px;font-weight:700;color:#fff;line-height:1.08">${ten}</div>
      <div class="it" style="margin-top:10px;font-size:36px;color:#fff;opacity:.9">${mo}</div></div>
    <div style="position:absolute;left:68px;right:68px;bottom:68px;display:flex;gap:16px">${show.map((s) => card(s, 196, 196, 16)).join('')}
      <div style="width:196px;height:196px;border-radius:16px;border:3px solid var(--vang);display:flex;align-items:center;justify-content:center;color:var(--vang);font-size:26px;font-weight:700;text-align:center;line-height:1.3">Xem tất cả<br>→</div></div></div>`);
}

// 5. Lưới tất cả sản phẩm (banner gắn link) 1200×2000
add('tat-ca-san-pham', '4-gioi-thieu', 1200, 2000, `<div class="c" style="width:1200px;height:2000px;background:var(--kem)">
  <div style="height:240px;background:linear-gradient(120deg,#2a0632,#4a044e 61.8%,#1e0b3a);position:relative;overflow:hidden">${arcs(1150, 240, 300, undefined, 0.3)}
    <div style="position:absolute;left:68px;top:42px">${lock(68, true, false)}<div style="margin-top:16px;font-size:58px;font-weight:700;color:#fff">Bộ sản phẩm Thủy Sản Tím</div></div></div>
  <div style="padding:42px 68px 0;display:grid;grid-template-columns:repeat(3,1fr);gap:26px 26px">
  ${D.san_pham.map((p) => `<div><div class="sp" style="height:220px;border-radius:16px"><img src="${IMG(p.slug)}"></div>
    <div style="margin-top:10px;display:flex;align-items:center;gap:10px"><span style="width:10px;height:10px;border-radius:50%;background:${p.mau};flex:none"></span><b style="font-size:24px;color:var(--tim)">${p.ten}</b></div>
    <div style="font-size:16px;color:#5a4a60;line-height:1.4;margin-top:4px;height:44px;overflow:hidden">${p.phu_de}</div></div>`).join('')}</div></div>`);

// 6. Câu chuyện thương hiệu 1200×900
add('cau-chuyen-thuong-hieu', '4-gioi-thieu', 1200, 900, `<div class="c" style="width:1200px;height:900px;background:var(--kem)">
  <div class="bg" style="right:auto;width:${1200 * 0.382}px;background-image:url(${PH(6872324)})"></div>
  <div style="position:absolute;left:${1200 * 0.382 + 68}px;top:68px;right:68px">
    <div class="up" style="font-size:16px;font-weight:600;color:var(--vang2)">Về Thủy Sản Tím</div>
    <div style="margin-top:16px;font-size:52px;font-weight:700;color:var(--tim);line-height:1.15">Đồng hành cùng người nuôi tôm, cá Việt Nam</div>
    <div style="margin-top:26px;font-size:22px;line-height:1.618;color:#3d2a44">Thủy Sản Tím phân phối 15 sản phẩm xử lý môi trường ao nuôi và bổ sung dinh dưỡng do <b>Công ty TNHH No Ben</b> (Củ Chi, TP. Hồ Chí Minh) sản xuất.</div>
    <div style="margin-top:42px;display:grid;gap:26px">
      ${[['Sản xuất tại Việt Nam', 'Nhà máy Công ty TNHH No Ben, Củ Chi'], ['Tiêu chuẩn cơ sở (TCCS)', 'Mỗi sản phẩm có số tiêu chuẩn ghi trên nhãn'], ['Nhãn rõ ràng', 'Thành phần, liều dùng, cách dùng in đầy đủ']].map(([a, b]) => `<div style="display:flex;gap:26px;align-items:center"><div style="width:68px;height:68px;border-radius:50%;background:var(--tim);color:var(--vang);display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700;flex:none">✓</div><div><div style="font-size:28px;font-weight:700;color:var(--chu)">${a}</div><div style="font-size:20px;color:#5a4a60">${b}</div></div></div>`).join('')}</div>
    <div style="margin-top:42px;font-size:22px;color:var(--chu)">Hotline <b style="color:var(--tim);font-size:30px">${HOT}</b> · ${WEB}</div></div></div>`);

// 7. Cam kết 1200×600
add('cam-ket-dich-vu', '4-gioi-thieu', 1200, 600, `<div class="c" style="width:1200px;height:600px;background:linear-gradient(120deg,#2a0632,#4a044e 61.8%,#1e0b3a)">
  ${arcs(0, 600, 420, undefined, 0.22)}
  <div style="position:absolute;left:68px;right:68px;top:68px;text-align:center"><div class="up gold" style="font-size:16px;font-weight:600">Cam kết của Thủy Sản Tím</div>
    <div style="margin-top:16px;font-size:54px;font-weight:700;color:#fff">Mua yên tâm, nuôi vững vàng</div></div>
  <div style="position:absolute;left:68px;right:68px;top:250px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px">
    ${[['1', 'Giao tận ao', 'Giao hàng đến tận nơi nuôi'], ['2', 'Thu tiền khi nhận', 'Nhận hàng rồi thanh toán'], ['3', 'Chính hãng', 'Sản xuất bởi Công ty TNHH No Ben']].map(([e, a, b]) => `<div style="background:rgba(255,255,255,.08);border:2px solid rgba(201,163,90,.6);border-radius:26px;padding:26px;text-align:center;color:#fff"><div style="width:68px;height:68px;margin:0 auto;border-radius:50%;border:3px solid var(--vang);color:var(--vang);display:flex;align-items:center;justify-content:center;font-family:CG,serif;font-size:42px;font-weight:600">${e}</div><div style="font-size:30px;font-weight:700;margin-top:10px">${a}</div><div style="font-size:18px;opacity:.85;margin-top:6px">${b}</div></div>`).join('')}</div>
  <div style="position:absolute;left:0;right:0;bottom:42px;text-align:center;color:#fff;font-size:26px">Hotline <span class="hot gold" style="font-size:42px">${HOT}</span></div></div>`);

// 8. Ảnh sản phẩm: ảnh bìa (nền sáng, SP ≥ 80%) + ảnh thông tin, 1200×1200
for (const p of D.san_pham) {
  add(`sp-${p.slug}-1-anh-bia`, '5-anh-san-pham', 1200, 1200, `<div class="c" style="width:1200px;height:1200px;background:var(--spbg)">
    <img src="${IMG(p.slug)}" style="position:absolute;left:0;top:0;width:1200px;height:1200px">
    <div style="position:absolute;left:42px;top:42px;display:flex;align-items:center;gap:16px;background:rgba(255,255,255,.85);border-radius:999px;padding:10px 26px 10px 10px"><img src="${LOGO}" style="width:68px;height:68px"><b style="font-size:22px;letter-spacing:.16em;color:var(--tim)">THỦY SẢN TÍM</b></div>
    <div style="position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(90deg,var(--tim) 61.8%,${p.mau} 61.8% 85.4%,var(--vang) 85.4%)"></div></div>`);
  const cd = p.cong_dung.filter(sach).slice(0, 4);
  const tp = (p.thanh_phan || []).filter(sach).slice(0, 3);
  add(`sp-${p.slug}-2-cong-dung`, '5-anh-san-pham', 1200, 1200, `<div class="c" style="width:1200px;height:1200px;background:var(--kem)">
    <div style="position:absolute;left:0;top:0;right:0;height:16px;background:linear-gradient(90deg,var(--tim) 61.8%,${p.mau} 61.8% 85.4%,var(--vang) 85.4%)"></div>
    <div style="position:absolute;left:68px;top:68px;right:68px;display:flex;justify-content:space-between;align-items:flex-start">
      <div><div class="up" style="font-size:20px;font-weight:600;color:${p.mau}">${LOAI[p.loai] || ''} · ${p.cach_dung === 'tat-ao' ? 'Tạt ao' : 'Trộn thức ăn'}</div>
        <div style="margin-top:10px;font-size:84px;font-weight:700;color:var(--tim);line-height:1">${p.ten}</div>
        <div class="it" style="margin-top:10px;font-size:40px;color:${p.mau};max-width:720px;line-height:1.2">${p.phu_de}</div></div>
      <img src="${LOGO}" style="width:110px;height:110px"></div>
    <div style="position:absolute;left:68px;top:350px;width:640px">
      <div class="up" style="font-size:20px;font-weight:700;color:var(--chu)">Công dụng</div>
      <div style="margin-top:16px;display:grid;gap:16px;font-size:25px;line-height:1.45;color:#3d2a44">${cd.map((t) => `<div class="tick">${t}</div>`).join('')}</div>
      ${tp.length ? `<div class="up" style="margin-top:34px;font-size:20px;font-weight:700;color:var(--chu)">Thành phần</div><div style="margin-top:10px;font-size:21px;line-height:1.5;color:#5a4a60">${tp.join('<br>')}</div>` : ''}</div>
    ${card(p.slug, 420, 420, 26, 'position:absolute;right:68px;top:350px')}
    ${p.quy_cach ? `<div style="position:absolute;right:68px;top:800px;width:420px;text-align:center"><div class="up" style="font-size:16px;color:#5a4a60">Quy cách</div><div style="font-size:${p.quy_cach.length > 28 ? 20 : 24}px;font-weight:700;color:var(--tim);margin-top:6px;line-height:1.35">${p.quy_cach}</div></div>` : ''}
    <div style="position:absolute;left:0;right:0;bottom:0;height:120px;background:var(--tim);display:flex;align-items:center;justify-content:space-between;padding:0 68px;color:#fff">
      <span style="font-size:22px">Thủy Sản Tím · Chính hãng · Sản xuất tại Việt Nam</span><span style="font-size:16px;letter-spacing:.04em;color:rgba(255,255,255,.38)">Hotline ${HOT} - 0325 527 045</span></div></div>`);
}

// 9. Quảng cáo / landing: hero 1920×1080, vuông 1080, dọc 1080×1350, story 1080×1920
const PROD3 = ['clear-12h', 'super-yucca', 'us-lacto'];
add('landing-hero-thuong-hieu', '6-quang-cao', 1920, 1080, `<div class="c" style="width:1920px;height:1080px">
  <div class="bg" style="background-image:url(${PH(6872322)});background-position:50% 60%"></div>
  <div class="ov" style="background:linear-gradient(90deg,rgba(30,11,58,.95) 0%,rgba(74,4,78,.86) 42%,rgba(74,4,78,.2) 72%,rgba(30,11,58,.1))"></div>
  <div style="position:absolute;left:178px;top:178px;width:960px">${lock(110, true, false)}
    <div class="it" style="margin-top:68px;font-size:110px;line-height:1.05;color:#fff">Tinh hoa sinh học</div>
    <div style="font-size:68px;font-weight:700;color:var(--vang);margin-top:10px">Vững vàng mùa vụ</div>
    <div style="margin-top:42px;font-size:36px;color:#fff;line-height:1.5">Vi sinh, sát trùng, khoáng, men tiêu hóa cho tôm, cá.<br>Giao tận ao · Thu tiền khi nhận.</div>
    <div style="margin-top:68px;display:flex;gap:42px;align-items:center"><span class="btn" style="background:var(--vang);color:var(--dem);font-size:42px;padding:26px 68px">Đặt hàng ngay</span><span class="hot" style="color:#fff;font-size:52px">${HOT}</span></div></div>
  <div style="position:absolute;left:1240px;top:220px;width:520px;height:660px">
    ${card('clear-12h', 340, 340, 26, 'position:absolute;left:0;top:0')}${card('us-lacto', 340, 340, 26, 'position:absolute;left:180px;top:300px')}</div></div>`);

add('landing-hero-clear-12h', '6-quang-cao', 1920, 1080, `<div class="c" style="width:1920px;height:1080px;background:var(--kem)">
  <div class="bg" style="left:${1920 * 0.5}px;background-image:url(${PH(5795822)})"></div>
  <div class="ov" style="left:${1920 * 0.5}px;background:linear-gradient(90deg,var(--kem),rgba(250,247,251,0) 40%)"></div>
  <div style="position:absolute;left:178px;top:150px;width:1000px">
    <div class="up" style="font-size:26px;font-weight:600;color:${c12.mau}">Vi sinh xử lý đáy ao</div>
    <div style="margin-top:16px;font-size:150px;font-weight:700;color:var(--tim);line-height:.95">CLEAR 12H</div>
    <div class="it" style="font-size:68px;color:${c12.mau};margin-top:16px">Làm sạch nhớt bạt, giảm khí độc</div>
    <div style="margin-top:42px;display:grid;gap:16px;font-size:34px;line-height:1.4">
      <div class="tick">Phân hủy mùn bã hữu cơ, thức ăn thừa, phân tôm</div>
      <div class="tick">Giảm NH₃, H₂S, cải thiện môi trường ao</div>
      <div class="tick">Ủ 1 gói + 3 kg đường + 50 lít nước, sục 12–24 giờ</div></div>
    <div style="margin-top:68px;display:flex;gap:42px;align-items:center"><span class="btn" style="background:var(--tim);color:#fff;font-size:42px;padding:26px 68px">Mua ngay</span><span class="hot" style="color:var(--tim);font-size:52px">${HOT}</span></div></div>
  ${card('clear-12h', 580, 580, 30, 'position:absolute;left:1230px;top:250px')}</div>`);

const sq = (id, w, h, ph, body) => add(id, '6-quang-cao', w, h, `<div class="c" style="width:${w}px;height:${h}px">
  <div class="bg" style="background-image:url(${PH(ph)})"></div>
  <div class="ov" style="background:linear-gradient(180deg,rgba(30,11,58,.94) 0%,rgba(74,4,78,.82) 38.2%,rgba(74,4,78,.55) 61.8%,rgba(30,11,58,.92))"></div>${body}</div>`);
for (const [w, h, ten] of [[1080, 1080, 'vuong'], [1080, 1350, 'doc-4x5'], [1080, 1920, 'story-9x16']]) {
  const tall = h / w, top = h * 0.07, cs = tall > 1.5 ? 300 : 260;
  sq(`ads-thuong-hieu-${ten}`, w, h, tall > 1.5 ? 6872324 : 5795822, `
    <div style="position:absolute;left:68px;right:68px;top:${top}px;text-align:center">
      <div style="display:flex;justify-content:center">${lock(84, true, false)}</div>
      <div class="it" style="margin-top:${tall > 1.5 ? 110 : 42}px;font-size:${tall > 1.5 ? 110 : 84}px;color:#fff;line-height:1.05">Tinh hoa sinh học</div>
      <div style="font-size:${tall > 1.5 ? 68 : 56}px;font-weight:700;color:var(--vang);margin-top:10px">Vững vàng mùa vụ</div>
      <div style="margin-top:26px;font-size:30px;color:#fff;line-height:1.5;opacity:.95">Xử lý môi trường ao nuôi · Bổ sung dinh dưỡng cho tôm, cá</div></div>
    <div style="position:absolute;left:0;right:0;top:${h * (tall > 1.5 ? 0.5 : 0.48)}px;display:flex;justify-content:center;gap:26px">${PROD3.map((s, i) => card(s, cs, cs, 22, `margin-top:${i === 1 ? 0 : 42}px`)).join('')}</div>
    <div style="position:absolute;left:68px;right:68px;bottom:${h * 0.06}px;text-align:center">
      <div style="color:#fff;font-size:28px;opacity:.9">Giao tận ao · Thu tiền khi nhận</div>
      <div class="btn" style="margin-top:16px;background:var(--vang);color:var(--dem);font-size:44px;padding:22px 58px">Gọi ${HOT}</div></div>`);
  sq(`ads-clear-12h-${ten}`, w, h, 5786581, `
    <div style="position:absolute;left:68px;right:68px;top:${top}px;text-align:center">
      <div class="up gold" style="font-size:26px;font-weight:600">Mùa khô · Bạt nhớt · Khí độc</div>
      <div style="margin-top:16px;font-size:${tall > 1.5 ? 150 : 130}px;font-weight:700;color:#fff;line-height:1">CLEAR 12H</div>
      <div class="it" style="font-size:52px;color:#fff;margin-top:10px">${c12.phu_de}</div></div>
    ${card('clear-12h', tall > 1.5 ? 620 : tall > 1.2 ? 520 : 430, tall > 1.5 ? 620 : tall > 1.2 ? 520 : 430, 30, `position:absolute;left:50%;transform:translateX(-50%);top:${h * (tall > 1.5 ? 0.29 : 0.33)}px`)}
    <div style="position:absolute;left:68px;right:68px;bottom:${h * 0.06}px;text-align:center">
      ${tall > 1.5 ? `<div style="display:grid;gap:12px;justify-items:center;color:#fff;font-size:32px;margin-bottom:42px"><div>✓ Phân hủy mùn bã đáy ao</div><div>✓ Giảm khí độc NH₃, H₂S</div><div>✓ Làm sạch nhớt bạt</div></div>` : ''}
      <div style="color:#fff;font-size:28px;opacity:.9">${c12.quy_cach} · Giao tận ao · Thu tiền khi nhận</div>
      <div class="btn" style="margin-top:16px;background:var(--vang);color:var(--dem);font-size:44px;padding:22px 58px">Gọi ${HOT}</div></div>`);
}

// ---------------- Xuất ----------------
const FF = process.env.FFMPEG || 'ffmpeg';
async function main() {
  const { chromium } = require('playwright');
  const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--allow-file-access-from-files'] });
  const HTML = path.join(ROOT, 'html'); fs.mkdirSync(HTML, { recursive: true });
  const jobs = J.filter((j) => !only || only.some((o) => j.id.includes(o)));
  let n = 0;
  for (const j of jobs) {
    const scale = 3840 / Math.max(j.w, j.h) * (Math.max(j.w, j.h) === j.h && j.w < j.h ? 1 : 1);
    const ctx = await browser.newContext({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: scale });
    const page = await ctx.newPage();
    const f = path.join(HTML, `${j.id}.html`);
    fs.writeFileSync(f, `<!doctype html><html lang="vi"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${j.html}</body></html>`);
    await page.goto(url(`html/${j.id}.html`));
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    const d4 = path.join(ROOT, 'xuat', '4k', j.nhom), ds = path.join(ROOT, 'xuat', 'shopee', j.nhom);
    fs.mkdirSync(d4, { recursive: true }); fs.mkdirSync(ds, { recursive: true });
    const png = path.join(d4, `${j.id}.png`);
    await page.screenshot({ path: png, clip: { x: 0, y: 0, width: j.w, height: j.h } });
    await ctx.close();
    // bản đăng Shopee/quảng cáo: đúng cỡ thiết kế, JPG ≤ 2 MB
    const jpg = path.join(ds, `${j.id}.jpg`);
    for (const q of [2, 3, 4, 6]) {
      execFileSync(FF, ['-v', 'error', '-y', '-i', png, '-vf', `scale=${j.w}:${j.h}:flags=lanczos`, '-q:v', String(q), jpg]);
      if (fs.statSync(jpg).size < 1.9e6) break;
    }
    n++;
    console.log(`${String(n).padStart(2)}/${jobs.length}  ${j.nhom}/${j.id}  ${Math.round(j.w * scale)}×${Math.round(j.h * scale)}  jpg ${(fs.statSync(jpg).size / 1e6).toFixed(2)} MB`);
  }
  await browser.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
