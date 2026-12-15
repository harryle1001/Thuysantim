// Soạn lại caption có công dụng + cách dùng (theo hồ sơ nhan/san-pham.json) + link/liên hệ.
// FB: đủ link Shopee, TikTok, web, hotline, Zalo. TikTok: không link/số điện thoại (chính sách TikTok).
const fs = require('fs');
const L = require('./lich-thang.json');
const j = require('../nhan/san-pham.json');
const SP = Array.isArray(j) ? j : (j.san_pham || Object.values(j).find(Array.isArray));
const n = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
const SHOPEE = { 'AMIN CARE': 26897265518, 'MIX 79': 29797265525, 'AQUA SQUICK': 47723061165, 'NB BIOBEST': 28397265530, 'BIOTIC 99': 50923009582, 'PROZYM': 57973009509, 'CLEAR 12H': 57573022364, 'ROVAZYME': 40187448117, 'DAVI CID LIQUID': 47323061255, 'VH-CANCI MILK': 57873014511, 'EDTA 99': 45123078993, 'VH-LIVER PRO': 54373056228, 'LIVER - MAX': 54373056260, 'VITA C TAT NEW': 58073004460 };
const CAM = /bệnh|điều trị|\btrị\b|thuốc|kháng sinh|diệt|giải độc gan|tái tạo|phục hồi|cắt tảo|tảo độc|Xem thêm|hiện tượng về gan/i;
const sach = s => s.replace(/\s+/g, ' ').replace(/ ?\/ ?/g, '/').trim();

function info(ten) {
  const p = SP.find(x => n(x.ten) === n(ten));
  if (!p) throw new Error('thiếu ' + ten);
  let cd = p.cong_dung.filter(x => !CAM.test(x)).map(sach);
  if (/LIVER/.test(ten)) cd = ['Bổ sung sorbitol, methionine, lysine vào thức ăn hằng ngày cho tôm, cá', 'Hỗ trợ chức năng gan tụy, giúp tôm tiêu hóa tốt, hấp thụ thức ăn nhanh', 'Có thể tạt trực tiếp xuống ao'];
  const hd = []; let bo = false;
  for (const x of p.huong_dan) {
    if (CAM.test(x)) { bo = /:\s*$/.test(x.trim()); continue; }
    if (bo && /^(Tạt xuống ao|Trộn vào thức ăn):/.test(x.trim())) continue;
    bo = false; hd.push(sach(x));
  }
  return { cd, hd, shopee: 'https://shopee.vn/product/1938507094/' + SHOPEE[ten] };
}

function tach(text) { // giữ phần mở bài, bỏ dòng liên hệ + hashtag cũ
  const lines = text.split('\n');
  const tags = lines.filter(l => l.trim().startsWith('#')).join(' ');
  const body = lines.filter(l => !l.trim().startsWith('#') && !/Hotline|thuysantim\.vn|1900/.test(l)).join('\n').trim();
  return { body, tags };
}

const out = [];
L.forEach((e, i) => {
  const f = tach(e.fb.text), fi = info(e.fb.ten);
  const fb = [f.body, '',
    '✅ Công dụng:', ...fi.cd.map(x => '• ' + x), '',
    '📋 Cách dùng:', ...fi.hd.map(x => '• ' + x), '',
    '🛒 Mua online:', 'Shopee: ' + fi.shopee, 'TikTok Shop: https://www.tiktok.com/@thuysantim', '',
    '🌐 Website: thuysantim.com', '📞 Hotline: 1900 252 667', '💬 Zalo: 0325 527 045', '',
    f.tags].join('\n');
  const t = tach(e.tt.text), ti = info(e.tt.ten);
  const tt = [t.body, '',
    '✅ Công dụng:', ...ti.cd.map(x => '• ' + x), '',
    '📋 Cách dùng:', ...ti.hd.map(x => '• ' + x), '',
    '🛒 Bấm giỏ hàng để mua ' + e.tt.ten + ' tại TikTok Shop Thủy Sản Tím.', '',
    t.tags].join('\n');
  out.push({ ngay: e.ngay, gio: e.gio, fb: { ten: e.fb.ten, text: fb }, tt: { ten: e.tt.ten, text: tt } });
});
fs.writeFileSync('lich-thang-v2.json', JSON.stringify(out, null, 1));
console.log(out[0].fb.text, '\n------\n', out[0].tt.text, '\n', out.map(o => o.tt.text.length).join(','));
