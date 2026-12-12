// Ảnh bìa sản phẩm Shopee THỦY SẢN TÍM (vuông 1200×1200, kiểu thẻ sản phẩm sàn TMĐT).
// Mỗi sản phẩm đang bán trên Shopee 2 ảnh: <slug>-cong-dung.jpg (công dụng nổi bật) + <slug>-mua-thung.jpg (mua nguyên thùng).
// Chạy từ Thuysantim/: node shopee/build-anh-sp.mjs [lọc-slug]  → shopee/xuat-anh-sp/
// Lời trên ảnh theo chính sách sàn (CHINH-SACH-NEN-TANG/HUONG-DAN-AP-DUNG.md mục 4): không hotline, không số tiếp nhận, không % giảm (tránh Giá Ảo).
// Số đo theo φ = 1.61803 (chữ 16·26·42·68·110, khoảng 6·10·16·26·42·68·110, chia 61.8/38.2).
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';

const PHI = 1.61803;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const TIM = path.resolve(HERE, '..');
const OUT = path.join(HERE, 'xuat-anh-sp');
const url = (p) => pathToFileURL(path.resolve(HERE, p)).href;
const F = (n) => pathToFileURL(`${TIM}/nhan/fonts/${n}`).href;
const SP = Object.fromEntries(JSON.parse(readFileSync(`${TIM}/nhan/san-pham.json`, 'utf8')).san_pham.map((p) => [p.slug, p]));

const svgW = readFileSync(`${TIM}/nhan/logo-tim.svg`, 'utf8');
let k = 0; const svgC = svgW.replace(/fill="#ffffff"/g, () => (k++ ? 'fill="url(#tg)"' : 'fill="url(#rg)"'));
const d64 = (s) => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const LOGO_C = d64(svgC);

const VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
const LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const FACES = [500, 600, 700].map((w) => `
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-vietnamese-${w}-normal.woff2`)});unicode-range:${VI}}
@font-face{font-family:BV;font-weight:${w};src:url(${F(`be-vietnam-pro-latin-${w}-normal.woff2`)});unicode-range:${LA}}`).join('');

// 14 sản phẩm đang bán trên Shopee — tiêu đề + 3 ý (viết lại theo chính sách sàn)
const COPY = {
  'clear-12h': ['SIÊU SẠCH ĐÁY AO', ['Phân hủy mùn bã, thức ăn thừa', 'Giảm khí độc NH3, H2S', 'Giảm nhớt bạt, nhớt nước']],
  'ben-copper-500': ['XỬ LÝ TẢO AO NUÔI', ['Kiểm soát tảo dày trong ao', 'Giữ màu nước ổn định', 'Pha nước tạt đều khắp ao']],
  'edta-99': ['LÀM MỀM NƯỚC AO', ['Giải độc phèn, kim loại nặng', 'Làm mềm nước, trao đổi ion', 'Ổn định pH, tăng oxy hòa tan']],
  'vh-yucca-c': ['HẤP THU KHÍ ĐỘC NH3', ['Hấp thu nhanh khí độc NH3', 'Hỗ trợ khi tôm nổi đầu', 'Cải thiện chất lượng nước']],
  'mix-79': ['KHOÁNG TẠT AO', ['Bổ sung khoáng cho ao nuôi', 'Tôm lột xác đúng chu kỳ', 'Vỏ cứng dày, thịt săn chắc']],
  'vita-c-tat-new': ['VITAMIN C TẠT AO', ['Tăng sức đề kháng cho tôm', 'Chống sốc khi thời tiết đổi', 'Giảm stress tôm mới lột']],
  'nb-biobest': ['LỢI KHUẨN 4 CHỦNG', ['Tiêu hóa, hấp thu thức ăn tốt', 'Đường ruột to, đầy thức ăn', 'Hỗ trợ tôm tăng trọng nhanh']],
  'prozym': ['ENZYME TIÊU HÓA', ['Hấp thu thức ăn nhanh chóng', 'Đường ruột to, đầy thức ăn', 'Hỗ trợ tôm tăng trọng nhanh']],
  'biotic-99': ['LỢI KHUẨN DẠNG NƯỚC', ['Tiêu hóa, hấp thu thức ăn tốt', 'Cải thiện phân lỏng, phân nát', 'Hỗ trợ giảm hệ số FCR']],
  'amin-care': ['ĐẠM CÁ · ACID AMIN', ['Tôm cá ham ăn, chóng lớn', 'Mùi tanh hấp dẫn, bắt mồi nhanh', 'Hạn chế mềm vỏ, chậm lớn']],
  'liver-max': ['CHĂM SÓC GAN TỤY', ['Sorbitol, Methionine, Lysine', 'Gan tụy khỏe, màu gan đẹp', 'Tiêu hóa tốt, hấp thu nhanh']],
  'vh-liver-pro': ['GAN TỤY KHỎE MẠNH', ['Sorbitol, Methionine, Lysine', 'Phục hồi màu gan nhanh', 'Trộn thức ăn hằng ngày']],
  'vh-canci-milk': ['CANXI SỮA CHO TÔM', ['Bổ sung canxi, kali', 'Hỗ trợ lột xác, tạo vỏ', 'Trộn thức ăn tiện lợi']],
  'davi-cid-liquid': ['ACID HỮU CƠ', ['Hạ và ổn định pH đường ruột', 'Đường ruột, gan tụy khỏe', 'An toàn mọi giai đoạn nuôi']],
  'ben-bkc': ['SÁT TRÙNG NGUỒN NƯỚC', ['Giảm vi khuẩn, nấm trong nước', 'Dùng khi chuẩn bị ao nuôi', 'Pha loãng, phun tạt đều ao']],
  'vh-dio-99': ['SÁT TRÙNG NGUỒN NƯỚC', ['PVP Iodine 120 g/lít', 'Giảm vi khuẩn, nấm trong nước', 'Định kỳ 10 - 15 ngày/lần']],
  'aqua-squick': ['SÁT TRÙNG · QUẢN LÝ TẢO', ['Sát trùng nguồn nước ao tôm', 'Khử mùi hôi đáy ao', 'Hỗ trợ quản lý mật độ tảo']],
  'super-cut-alga': ['XỬ LÝ TẢO AO NUÔI', ['Kiểm soát tảo dày trong ao', 'Giữ màu nước ổn định', 'Dạng bột, tạt đều khắp ao']],
  'rovazyme': ['VI SINH SẠCH ĐÁY AO', ['Phân hủy mùn bã, xác tảo tàn', 'Giảm khí độc NH3, H2S', 'Hỗ trợ cắt tảo Lablab']],
};

// Cách dùng viết lại theo chính sách sàn (bỏ từ cấm), thay cho huong_dan gốc
const HD = {
  'aqua-squick': ['Trước khi thả giống: Dùng 1 lít/2.000m³ nước, trước khi thả giống 3 - 5 ngày.', 'Trong quá trình nuôi: Dùng 1 lít/3.000 - 5.000m³ nước, định kỳ 7 - 10 ngày/lần.', 'Khi môi trường ao xấu: Dùng 1 lít/2.000m³ nước, dùng 2 ngày liên tục.', 'Hòa với nước ao một lượng vừa đủ rồi tạt đều khắp ao, mở máy quạt nước.', 'Không dùng khi trời ít nắng hoặc mưa.'],
  'ben-copper-500': ['Ao đang nuôi tôm, cá: Dùng 500 ml/2.000m³ nước, lúc 10 - 11 giờ trưa khi nắng gắt, không mưa.', 'Ao trống (chưa thả tôm, cá) có rong rêu, rong nhớt: Dùng 500 ml/1.000m³ nước, lúc nắng gắt, không mưa.', 'Tùy tình trạng ao để tăng hoặc giảm liều cho thích hợp.'],
  'super-cut-alga': ['Ao đang nuôi tôm, cá: Dùng 100 g/1.000m³ nước, lúc 10 - 11 giờ trưa khi nắng gắt, không mưa.', 'Ao trống (chưa thả tôm, cá) có rong rêu, rong nhớt: Dùng 200 g/1.000m³ nước, lúc nắng gắt, không mưa.', 'Hòa với nước rồi tạt đều khắp ao.'],
};

const CSS = `${FACES}
:root{--phi:${PHI};--tim:#4a044e;--tim2:#86198f;--deep:#1e0b3a;--gold:#e8cf8f}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:BV,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.cv{position:relative;width:1200px;height:1200px;overflow:hidden;background:linear-gradient(160deg,#ffffff 0%,#f7f2fa 61.8%,#ece2f4 100%)}
.top{position:absolute;left:0;top:0;right:0;height:110px;display:flex;align-items:center;justify-content:space-between;padding:0 42px}
.brand{display:flex;align-items:center;gap:16px;height:68px;padding:0 26px 0 10px;border-radius:42px;background:#fff;box-shadow:0 6px 26px rgba(74,4,78,.14)}
.brand img{width:52px;height:52px}
.brand b{font-weight:700;font-size:26px;letter-spacing:.12em;color:var(--tim)}
.brand i{width:2px;height:26px;background:rgba(74,4,78,.2)}
.brand span{font-weight:600;font-size:16px;letter-spacing:.14em;color:var(--tim2);line-height:1.25}
.seal{height:68px;padding:0 26px;border-radius:42px;display:flex;align-items:center;gap:10px;font-weight:700;font-size:26px;color:#fff;
  background:linear-gradient(135deg,#86198f,#4a044e);box-shadow:0 6px 26px rgba(74,4,78,.3)}
.h{position:absolute;left:42px;right:42px;top:136px;text-align:center;font-weight:700;font-size:68px;line-height:1.18;letter-spacing:.01em}
.sub{position:absolute;left:42px;right:42px;top:226px;text-align:center;font-weight:600;font-size:26px;color:#5b4a68;letter-spacing:.06em}
.disc{position:absolute;border-radius:50%}
.prod{position:absolute;filter:drop-shadow(0 26px 26px rgba(40,20,60,.28))}
.floor{position:absolute;border-radius:50%;background:radial-gradient(ellipse at center,rgba(40,20,60,.22),rgba(0,0,0,0) 68%)}
.panel{position:absolute;right:42px;top:306px;width:420px;bottom:152px;border-radius:42px;padding:42px 26px;color:#fff;
  display:flex;flex-direction:column;justify-content:center;gap:26px;box-shadow:0 16px 42px rgba(40,20,60,.28)}
.panel .nm{font-weight:700;font-size:42px;line-height:1.18}
.panel .qc{align-self:flex-start;height:42px;padding:0 16px;border-radius:26px;display:flex;align-items:center;font-weight:600;font-size:26px;background:rgba(255,255,255,.22)}
.panel hr{border:0;height:2px;background:rgba(255,255,255,.35);margin:10px 0}
.li{display:flex;align-items:flex-start;gap:16px;font-weight:600;font-size:26px;line-height:1.38}
.li i{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#fff;margin-top:-2px}
.li i svg{width:26px;height:26px}
.foot{position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(90deg,#1e0b3a,#4a044e 61.8%,#86198f);
  display:flex;align-items:center;justify-content:space-between;padding:0 42px;color:#fff}
.foot b{font-weight:700;font-size:26px;letter-spacing:.06em}
.foot span{font-weight:600;font-size:26px;color:var(--gold)}
.box{position:absolute;border-radius:16px;background:linear-gradient(180deg,#d9b583,#b98d58);box-shadow:inset 0 -16px 0 rgba(0,0,0,.08),0 16px 42px rgba(60,40,20,.25)}
.box:before{content:"";position:absolute;left:0;right:0;top:0;height:42px;border-radius:16px 16px 0 0;background:#c79f6c;border-bottom:2px solid rgba(0,0,0,.1)}
.box .tape{position:absolute;left:50%;top:0;width:68px;margin-left:-34px;height:100%;background:rgba(255,255,255,.18)}
.box .lb{position:absolute;left:42px;top:68px;height:110px;border-radius:16px;background:#fff;display:flex;align-items:center;gap:16px;padding:0 26px}
.box .lb img{width:68px;height:68px}
.box .lb b{font-weight:700;font-size:26px;color:var(--tim);letter-spacing:.08em}
.box .lb span{display:block;font-weight:600;font-size:16px;color:#5b4a68}
.badge{position:absolute;width:288px;height:288px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;
  background:radial-gradient(circle at 35% 30%,#b33bb8,#86198f 50%,#4a044e);box-shadow:0 16px 42px rgba(74,4,78,.4);border:10px solid #fff;z-index:5}
.badge small{font-weight:600;font-size:16px;letter-spacing:.16em;color:var(--gold)}
.badge b{font-weight:700;font-size:110px;line-height:1}
.badge span{font-weight:600;font-size:26px}
`;
const CHECK = (c) => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const SEAL = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#e8cf8f" stroke-width="2.6" stroke-linejoin="round"><path d="M12 2l8 3v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V5z"/><path d="M8 12l3 3 5-6" stroke-linecap="round"/></svg>';

const hex = (h) => h.match(/\w\w/g).map((x) => parseInt(x, 16));
const mix = (h, t, a) => { const [r, g, b] = hex(h), [R, G, B] = hex(t); return `rgb(${Math.round(r + (R - r) * a)},${Math.round(g + (G - g) * a)},${Math.round(b + (B - b) * a)})`; };

const top = () => `<div class="top"><div class="brand"><img src="${LOGO_C}"><b>THỦY SẢN TÍM</b><i></i><span>GIAN HÀNG<br>CHÍNH HÃNG</span></div>
  <div class="seal">${SEAL}Chính hãng</div></div>`;
const foot = () => `<div class="foot"><b>THỦY SẢN TÍM</b><span>Tinh hoa sinh học · Vững vàng mùa vụ</span></div>`;
const pimg = (s, x, y, h, z = 1) => {
  const w = SP[s].dang === 'goi' ? h * 727 / 670 : h * 549 / 814;
  return `<img class="prod" src="${url(`spt/${s}.png`)}" style="height:${h}px;left:${(x - w / 2).toFixed(1)}px;top:${y - h}px;z-index:${z}">`;
};
const floor = (x, y, w) => `<div class="floor" style="left:${x - w / 2}px;top:${y - w * 0.09}px;width:${w}px;height:${w * 0.18}px"></div>`;
const ten = (s) => SP[s].ten.replace(/\s*-\s*/g, '-');
const panelBg = (c) => `background:linear-gradient(160deg,${mix(c, '#ffffff', 0.08)},${mix(c, '#000000', 0.32)})`;

function congDung(s) {
  const p = SP[s], c = p.mau, [h, ys] = COPY[s];
  const goi = p.dang === 'goi', cx = 362, by = 1042;
  const ph = (goi ? 640 : 742) * (s === 'davi-cid-liquid' ? 0.8 : 1);
  return `<div class="cv">${top()}
  <div class="h" style="color:${mix(c, '#000000', 0.15)}">${h}</div>
  <div class="sub">${p.cach_dung === 'tron-an' ? 'TRỘN THỨC ĂN HẰNG NGÀY' : 'DÙNG TẠT TRỰC TIẾP XUỐNG AO'}</div>
  <div class="disc" style="width:610px;height:610px;left:${cx - 305}px;top:330px;background:radial-gradient(circle,${mix(c, '#ffffff', 0.72)} 0%,${mix(c, '#ffffff', 0.86)} 61.8%,rgba(255,255,255,0) 72%)"></div>
  ${floor(cx, by, 478)}${pimg(s, cx, by, ph)}
  <div class="panel" style="${panelBg(c)}">
    <div class="nm">${ten(s)}</div><div class="qc">${p.quy_cach_gia}</div><hr>
    ${ys.map((y) => `<div class="li"><i>${CHECK(mix(c, '#000000', 0.15))}</i><span>${y}</span></div>`).join('')}
  </div>${foot()}</div>`;
}

function muaThung(s) {
  const p = SP[s], c = p.mau, goi = p.dang === 'goi';
  const n = p.so_moi_thung, dv = goi ? 'GÓI' : 'CHAI', qc = p.quy_cach_gia.replace(/^(Chai|Gói)\s*/, '');
  const sc = s === 'davi-cid-liquid' ? 0.78 : 1, h1 = (goi ? 300 : 380) * sc, h2 = (goi ? 340 : 430) * sc;
  const row = [[270, 930, h1, 1], [570, 930, h1, 1], [168, 1030, h2, 2], [420, 1050, h2 * 1.06, 3], [672, 1030, h2, 2]];
  return `<div class="cv">${top()}
  <div class="h" style="color:var(--tim)">MUA THÙNG <span style="color:${mix(c, '#000000', 0.15)}">${n} ${dv}</span></div>
  <div class="sub">${ten(s)} · ${qc} / ${dv.toLowerCase()}</div>
  <div class="box" style="left:68px;top:306px;width:788px;height:560px"><div class="tape"></div>
    <div class="lb"><img src="${LOGO_C}"><div><b>THÙNG ${n} ${dv}</b><span>Nguyên đai, nguyên kiện</span></div></div></div>
  ${floor(420, 1050, 820)}${row.map(([x, y, h, z]) => pimg(s, x, y, h, z)).join('')}
  <div class="badge" style="right:68px;top:306px"><small>NGUYÊN THÙNG</small><b>${n}</b><span>${dv.toLowerCase()} / thùng</span></div>
  <div class="panel" style="top:636px;bottom:152px;width:330px;padding:26px;justify-content:center;gap:26px;${panelBg(c)}">
    ${['Giá tốt theo thùng', 'Đủ dùng cả vụ', 'Giao toàn quốc'].map((y) => `<div class="li"><i>${CHECK(mix(c, '#000000', 0.15))}</i><span>${y}</span></div>`).join('')}
  </div>${foot()}</div>`;
}

// Ảnh "Cách dùng" (thay cho mô tả có hình trên sàn): các bước hướng dẫn + bảo quản, lấy nguyên văn từ nhan/san-pham.json.
const CSS_HD = `
.steps{position:absolute;left:42px;top:306px;width:700px;bottom:152px;border-radius:42px;background:#fff;padding:42px;
  box-shadow:0 16px 42px rgba(40,20,60,.14);display:flex;flex-direction:column;gap:16px;justify-content:center}
.st{display:flex;gap:16px;align-items:flex-start;font-weight:500;font-size:24px;line-height:1.42;color:#2b1d3a}
.st b{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:700;font-size:22px}
.bq{margin-top:10px;padding-top:16px;border-top:2px dashed rgba(74,4,78,.18);font-weight:600;font-size:22px;color:#5b4a68;line-height:1.42}`;
function huongDan(s) {
  const p = SP[s], c = p.mau, cx = 970, by = 1010;
  const ph = (p.dang === 'goi' ? 420 : 500) * (s === 'davi-cid-liquid' ? 0.8 : 1);
  const hd = (HD[s] || p.huong_dan).map((t) => t.replace(/\s+/g, ' ').replace(/\(\s*/g, '(').replace(/\s*\)/g, ')').replace(/(\S)\(/g, '$1 (').trim());
  const fs = hd.join(' ').length > 420 ? 21 : 24;
  return `<div class="cv">${top()}
  <div class="h" style="color:${mix(c, '#000000', 0.15)}">CÁCH DÙNG</div>
  <div class="sub">${ten(s)} · ${p.quy_cach_gia}</div>
  <div class="steps">${hd.map((t, i) => `<div class="st" style="font-size:${fs}px"><b style="background:${mix(c, '#000000', 0.15)}">${i + 1}</b><span>${t}</span></div>`).join('')}
    <div class="bq">Bảo quản: ${p.bao_quan}${p.canh_bao ? ' ' + p.canh_bao : ''}</div></div>
  <div class="disc" style="width:420px;height:420px;left:${cx - 210}px;top:${by - 420}px;background:radial-gradient(circle,${mix(c, '#ffffff', 0.72)} 0%,${mix(c, '#ffffff', 0.86)} 61.8%,rgba(255,255,255,0) 72%)"></div>
  ${floor(cx, by, 340)}${pimg(s, cx, by, ph)}${foot()}</div>`;
}

const filter = process.argv[2];
const slugs = Object.keys(COPY).filter((s) => !filter || s.includes(filter));
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 1 });
const tmp = path.join(HERE, '_anh-sp-tmp.html');
for (const s of slugs) {
  const KINDS = [['cong-dung', congDung], ['mua-thung', muaThung], ['huong-dan', huongDan]].filter(([k]) => !process.env.KIND || process.env.KIND.split(',').includes(k));
  for (const [kind, fn] of KINDS) {
    if (kind === 'mua-thung' && SP[s].so_moi_thung <= 5) continue; // gói 5 kg không bán theo thùng (người dùng 03/12)
    writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}${CSS_HD}</style></head><body>${fn(s)}</body></html>`);
    await page.goto(pathToFileURL(tmp).href); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(162);
    await page.locator('.cv').screenshot({ path: path.join(OUT, `${s}-${kind}.jpg`), type: 'jpeg', quality: 90 });
    console.log(s, kind);
  }
}
await browser.close();
