'use strict';
// Ảnh miễn phí từ Pexels (giấy phép Pexels: dùng thương mại, không bắt buộc ghi nguồn). Xem CREDITS.md.
// Mỗi bài chọn 1 ảnh + điểm lấy nét (x%, y%) để các bài dùng chung ảnh vẫn có khung cắt khác nhau.
const PHOTO = {
  harvest: 32230041, hand: 16521533, small: 11784965, pile: 5273798, shrimpwater: 8351657,
  pondA: 5786581, pondB: 5795822, pondC: 5806533, dike: 12220818, farm: 6872322, farm2: 6872324, farmland: 4220575, canal: 9210283,
  cyl: 38409888, beaker: 36515391, tube: 38093935, pipette: 39926423, rack: 7722793, flask: 7722652,
  // lô H, I (29/11/2026): ảnh thật Pexels, ảnh gốc ≥3840 px (xem CREDITS.md)
  aerator: 14024725, aerator2: 14024728, aeratorHouse: 6416344, scope: 4033019, slide: 8325939,
  vannamei: 16521538, vannamei2: 16582780, aerialPonds: 15712332, raceway: 7509423, dikes: 29994589,
  phutho: 39043216, algae: 28451983, mekongFields: 35383540,
  // lô J (02/12/2026)
  fishFeed: 7509417,
};
const RULES = [
  // lô J (02/12/2026): khớp đúng slug
  [/^bang-nguong-an-toan/, 'cyl', 40, 50], [/^lich-cham-soc-tom-the/, 'vannamei2', 40, 50],
  [/^cac-benh-thuong-gap-tren-ca-tra/, 'fishFeed', 50, 50], [/^su-dung-khang-sinh/, 'scope', 45, 45],
  // lô H, I (29/11/2026): khớp đúng slug
  [/^khi-doc-no2-trong-ao/, 'aerator', 60, 50], [/^kiem-soat-vibrio/, 'slide', 55, 50], [/^benh-ehp-vi-bao-tu/, 'vannamei', 50, 50],
  [/^phong-benh-dom-trang/, 'aeratorHouse', 60, 55], [/^xet-nghiem-pcr-tom-giong/, 'scope', 50, 45], [/^tom-cong-than-duc-co/, 'vannamei2', 50, 50],
  [/^nuoi-tom-2-giai-doan/, 'raceway', 50, 50], [/^cac-loai-tao-trong-ao/, 'algae', 50, 50], [/^xu-ly-phen-ao/, 'phutho', 50, 50],
  [/^thiet-ke-trai-nuoi-tom/, 'aerialPonds', 50, 50], [/^mo-hinh-nuoi-tom-lua/, 'mekongFields', 50, 50], [/^ky-thuat-nuoi-ca-tra/, 'dikes', 50, 50],
  // lô F, G (26/11/2026)
  [/mat-do-tha/, 'farm2', 40, 50], [/do-man/, 'cyl', 60, 50], [/dung-voi/, 'pondC', 55, 50], [/nhat-ky/, 'dike', 40, 50],
  [/chet-rai-rac/, 'pile', 50, 50], [/do-than-do-duoi/, 'shrimpwater', 60, 50], [/cai-tao-ao-sau/, 'farmland', 50, 50],
  [/mua-lanh/, 'canal', 40, 50], [/fcr/, 'shrimpwater', 35, 45], [/uoc-luong/, 'pondA', 50, 55],
  [/thu-hoach/, 'hand', 50, 50], [/tom-30-ngay/, 'small', 40, 40], [/chon-tom-giong/, 'shrimpwater', 50, 50],
  [/test-kit/, 'cyl', 50, 50], [/doc-nhan/, 'pipette', 50, 55], [/bao-quan/, 'rack', 50, 55], [/chon-men-vi-sinh/, 'beaker', 50, 40],
  [/tinh-the-tich/, 'pondA', 50, 50], [/chi-phi/, 'farm', 50, 50], [/ao-bat-hay-ao-dat/, 'farm2', 50, 55],
  [/oxy|nang-nong/, 'pondB', 50, 50], [/nhot|day-ao-bat/, 'pondC', 50, 50], [/biofloc/, 'pondA', 30, 60],
  [/chuan-bi-ao|truoc-khi-tha|a-den-z/, 'dike', 50, 55], [/khi-doc|h2s/, 'pondC', 30, 40], [/mua-mua/, 'canal', 50, 50],
  [/gay-mau|tao-lam|diet-tao/, 'pondA', 65, 45], [/kiem/, 'flask', 50, 55],
  [/sat-trung/, 'tube', 50, 45], [/khoang/, 'rack', 40, 40], [/yucca/, 'beaker', 55, 55], [/u-vi-sinh/, 'cyl', 25, 50],
  [/vi-sinh|men-tieu-hoa/, 'pipette', 50, 35], [/bo-gan|axit-amin|tron-thuoc|lich-dung/, 'tube', 50, 55],
  [/mem-vo|cham-lot/, 'pile', 40, 50], [/cham-lon/, 'shrimpwater', 50, 50], [/bo-an|nha-sang|thuc-an/, 'shrimpwater', 40, 45],
  [/den-mang|vang-mang/, 'hand', 40, 55], [/noi-dau/, 'pondB', 70, 50], [/duong-ruot|gan-tuy|6-benh/, 'pile', 60, 55],
  [/de-khang/, 'small', 55, 50],
];
// Bài từ lô E (25/11/2026): ảnh nền là ảnh AI tạo bằng ComfyUI (Z-Image Turbo), 3840×2373 PNG, lưu cục bộ
// <AI_DIR>/<slug>/cover.png (danh sách prompt: cache/blog4k/tim.json). Không phải ảnh Pexels, xem CREDITS.md.
// x, y: điểm lấy nét khi cắt 3840×2373 về 3840×2160 (chủ thể nằm bên phải, tấm chữ tím phủ bên trái).
const AI_DIR = process.env.BLOG4K_DIR || 'D:/CLAUDE CODE/cache/blog4k/tim';
const AI = {
  'benh-gan-than-mu-ca-tra-dau-hieu-cach-phong': [70, 50],
  'benh-lien-cau-khuan-ca-ro-phi-nhan-biet-phong-benh': [70, 50],
  'nuoi-ca-ro-phi-ao-dat-mat-do-thuc-an-quan-ly-nuoc': [70, 50],
  'nuoi-ca-loc-ao-dat-be-bat-mat-do-thuc-an': [70, 50],
  'ca-noi-dau-thieu-oxy-nguyen-nhan-cach-xu-ly': [70, 50],
  'ky-sinh-trung-tren-ca-trung-banh-xe-san-la-mang': [70, 50],
  'cach-tinh-luong-thuc-an-cho-ca-nuoi-ao': [70, 50],
  'benh-xuat-huyet-dom-do-tren-ca-nguyen-nhan-cach-phong': [70, 50],
  'ky-thuat-nuoi-tom-cang-xanh-ao-dat': [70, 50],
  'thay-nuoc-ao-nuoi-ca-khi-nao-bao-nhieu': [70, 50],
};
const aiFile = (slug, key) => `${AI_DIR}/${slug}/${key}.png`;
// ảnh minh họa AI trong thân bài: public/img/blog/photos/ai/<slug>-<key>.webp (build.js chuyển từ <AI_DIR>/<slug>/<key>.png).
// Khi chưa có file, bài dùng nhóm ảnh Pexels `fallback` hoặc không chèn ảnh (fallback: null), để chú thích không nói sai (vd "tôm thẻ" trong bài về cá).
const AI_INLINE = {
  'benh-gan-than-mu-ca-tra-dau-hieu-cach-phong': { a1: 'Ao nuôi cá tra ở Đồng bằng sông Cửu Long (ảnh minh họa AI)', a2: 'Dụng cụ xét nghiệm trong phòng thí nghiệm thủy sản (ảnh minh họa AI)', fallback: null },
  'benh-lien-cau-khuan-ca-ro-phi-nhan-biet-phong-benh': { a1: 'Ao nuôi cá rô phi có máy sục khí (ảnh minh họa AI)', a2: 'Cá rô phi trong khay nước tại trại (ảnh minh họa AI)', fallback: null },
  'nuoi-ca-ro-phi-ao-dat-mat-do-thuc-an-quan-ly-nuoc': { a1: 'Cho cá rô phi ăn thức ăn viên nổi (ảnh minh họa AI)', a2: 'Ao đất nuôi cá rô phi nhìn từ bờ (ảnh minh họa AI)', fallback: null },
  'nuoi-ca-loc-ao-dat-be-bat-mat-do-thuc-an': { a1: 'Bể lót bạt nuôi cá lóc có lưới che (ảnh minh họa AI)', a2: 'Ao đất nuôi cá lóc có lưới chắn quanh bờ (ảnh minh họa AI)', fallback: null },
  'ca-noi-dau-thieu-oxy-nguyen-nhan-cach-xu-ly': { a1: 'Quạt nước chạy lúc rạng sáng trên ao cá (ảnh minh họa AI)', a2: 'Đo oxy hòa tan bằng máy đo cầm tay (ảnh minh họa AI)', fallback: null },
  'ky-sinh-trung-tren-ca-trung-banh-xe-san-la-mang': { a1: 'Kính hiển vi trong phòng xét nghiệm thủy sản (ảnh minh họa AI)', a2: 'Cá giống trong thau nước chờ kiểm tra (ảnh minh họa AI)', fallback: null },
  'cach-tinh-luong-thuc-an-cho-ca-nuoi-ao': { a1: 'Cân mẫu cá để tính lượng thức ăn (ảnh minh họa AI)', a2: 'Bao thức ăn viên xếp trong kho khô ráo (ảnh minh họa AI)', fallback: null },
  'benh-xuat-huyet-dom-do-tren-ca-nguyen-nhan-cach-phong': { a1: 'Kéo lưới thu cá tại ao đất (ảnh minh họa AI)', a2: 'Ao nuôi cá đầu mùa mưa (ảnh minh họa AI)', fallback: null },
  'ky-thuat-nuoi-tom-cang-xanh-ao-dat': { a1: 'Tôm càng xanh trong khay nước (ảnh minh họa AI)', a2: 'Ao đất nuôi tôm càng xanh có giá thể (ảnh minh họa AI)', fallback: 'pond' },
  'thay-nuoc-ao-nuoi-ca-khi-nao-bao-nhieu': { fallback: 'pond' },
};
// Lô H, I: 2 ảnh thật (Pexels) trong thân bài, chọn đúng đề tài: public/img/blog/photos/<id>.webp (1600×900, build.js tạo từ <id>.jpg).
const PHOTO_INLINE = {
  'khi-doc-no2-trong-ao-nuoi-tom': [[4033019, 'Kiểm tra mẫu nước trong phòng thí nghiệm (ảnh minh họa)'], [6416344, 'Ao nuôi tôm với dàn quạt nước (ảnh minh họa)']],
  'kiem-soat-vibrio-trong-ao-nuoi-tom': [[14024728, 'Quạt nước tạo dòng chảy, cấp oxy cho ao nuôi tôm (ảnh minh họa)'], [16521538, 'Tôm thẻ chân trắng (ảnh minh họa)']],
  'benh-ehp-vi-bao-tu-trung-tren-tom-the': [[4033019, 'Xét nghiệm mẫu trong phòng thí nghiệm (ảnh minh họa)'], [14024725, 'Ao nuôi tôm có quạt nước (ảnh minh họa)']],
  'phong-benh-dom-trang-tom-the-an-toan-sinh-hoc': [[15712332, 'Khu ao nuôi và kênh cấp nước nhìn từ trên cao (ảnh minh họa)'], [16582780, 'Tôm thẻ chân trắng (ảnh minh họa)']],
  'xet-nghiem-pcr-tom-giong-xet-benh-gi': [[8325939, 'Chuẩn bị mẫu soi dưới kính hiển vi (ảnh minh họa)'], [16521538, 'Tôm thẻ chân trắng (ảnh minh họa)']],
  'tom-cong-than-duc-co-nguyen-nhan-cach-xu-ly': [[14024725, 'Ao nuôi tôm có quạt nước (ảnh minh họa)'], [16521538, 'Tôm thẻ chân trắng (ảnh minh họa)']],
  'nuoi-tom-2-giai-doan-uong-tom-giong': [[39930943, 'Cụm ao, bể nuôi tròn nhìn từ trên cao ở Việt Nam (ảnh minh họa)'], [16582780, 'Tôm thẻ chân trắng (ảnh minh họa)']],
  'cac-loai-tao-trong-ao-nuoi-tom': [[22214709, 'Tảo phát triển dày trên mặt nước (ảnh minh họa)'], [14024728, 'Ao nuôi tôm có quạt nước (ảnh minh họa)']],
  'xu-ly-phen-ao-nuoi-tom': [[35383563, 'Kênh rạch vùng nông thôn Việt Nam (ảnh minh họa)'], [29994589, 'Bờ ao đất nuôi thủy sản (ảnh minh họa)']],
  'thiet-ke-trai-nuoi-tom-ao-lang-ao-xu-ly': [[39930943, 'Cụm ao, bể nuôi tròn nhìn từ trên cao ở Việt Nam (ảnh minh họa)'], [6416344, 'Ao nuôi tôm với dàn quạt nước (ảnh minh họa)']],
  'mo-hinh-nuoi-tom-lua': [[35245556, 'Ruộng lúa ở Cần Thơ (ảnh minh họa)'], [17091518, 'Tôm càng xanh trên tay người nuôi (ảnh minh họa)']],
  'ky-thuat-nuoi-ca-tra-thuong-pham-ao-dat': [[7509417, 'Cá ăn mạnh trong bể nuôi (ảnh minh họa)'], [39043216, 'Khu ao nuôi thủy sản ở Phú Thọ (ảnh minh họa)']],
};
function pick(slug, i) {
  if (AI[slug]) return { id: null, local: aiFile(slug, 'cover'), x: AI[slug][0], y: AI[slug][1] };
  for (const [re, key, x, y] of RULES) if (re.test(slug)) return { id: PHOTO[key], x, y };
  const keys = ['pondA', 'pondB', 'pondC', 'dike', 'farm', 'farm2'];
  return { id: PHOTO[keys[i % keys.length]], x: 50, y: 50 };
}
// ảnh minh họa trong thân bài (theo nhóm đề tài)
const INLINE = {
  pond: [5786581, 5795822, 5806533, 12220818, 6872324],
  shrimp: [16521533, 11784965, 5273798, 8351657],
  lab: [38409888, 36515391, 38093935, 39926423, 7722793],
};
module.exports = { PHOTO, pick, INLINE, AI, AI_DIR, AI_INLINE, aiFile, PHOTO_INLINE };
