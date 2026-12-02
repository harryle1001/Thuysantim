# Bộ ảnh gian hàng Shopee + quảng cáo · Thủy Sản Tím

Dựng lại: `node shopee/build.js` (hoặc `--chi <một phần tên>`), cần `PLAYWRIGHT_BROWSERS_PATH=D:\ai-cache\ms-playwright` và ffmpeg. Chromium chạy GPU (ANGLE D3D11).

## Kết quả (`shopee/xuat/`)
- `4k/<nhóm>/*.png`: bản gốc 4K (cạnh dài 3840 px), dùng in hoặc chỉnh tiếp.
- `shopee/<nhóm>/*.jpg`: đúng cỡ để đăng, mỗi file < 2 MB (giới hạn của Shopee).

| Nhóm | Ảnh | Cỡ đăng | Dùng ở đâu |
|---|---|---|---|
| 1-nhan-dien | anh-dai-dien | 1200×1200 | Ảnh đại diện shop |
| 1-nhan-dien | anh-bia-shop | 1200×675 | Ảnh bìa shop |
| 2-banner-truot | carousel-1…4 | 2000×1000 | Trang trí shop → Banner trượt (Carousel) |
| 3-danh-muc | danh-muc-* (6 ảnh) | 1200×1200 | Banner nhiều ảnh / ô danh mục (gắn link danh mục) |
| 3-danh-muc | nhom-* (2 ảnh) | 1200×600 | Banner đơn, dẫn tới nhóm Xử lý môi trường / Bổ sung thức ăn |
| 4-gioi-thieu | tat-ca-san-pham | 1200×2000 | Hình ảnh có gắn link (hotspot): gắn link từng sản phẩm |
| 4-gioi-thieu | cau-chuyen-thuong-hieu | 1200×900 | Banner đơn: giới thiệu thương hiệu |
| 4-gioi-thieu | cam-ket-dich-vu | 1200×600 | Banner đơn: cam kết |
| 5-anh-san-pham | sp-<slug>-1-anh-bia, -2-cong-dung | 1200×1200 | Ảnh 1 và ảnh 2 của mỗi sản phẩm (15 sản phẩm) |
| 6-quang-cao | landing-hero-* | 1920×1080 | Banner landing page / web |
| 6-quang-cao | ads-*-vuong, -doc-4x5, -story-9x16 | 1080×1080, 1080×1350, 1080×1920 | Quảng cáo Facebook/Instagram/TikTok, Shopee Ads |

Chưa làm banner mã giảm giá: chưa có mức voucher thật. Có mức thì thêm một thiết kế vào `build.js`.

## Nguồn ảnh
- Sản phẩm: ảnh bao bì trên web (`public/img/products/*.webp`, 1000 px), phóng lanczos lên 1800 px (`shopee/sp/`). Không dùng AI phóng to, vì AI làm sai chữ trên nhãn.
- Logo: `public/brand/logo-tim-4k/`.
- Ảnh nền: ảnh thật trên [Pexels](https://www.pexels.com), giấy phép [Pexels License](https://www.pexels.com/license/) (dùng thương mại được, không bắt buộc ghi nguồn). Bản gốc trong `shopee/anh/`. Ảnh chỉ để minh họa, không phải ao hay trại của Thủy Sản Tím.

| Mã Pexels | Nội dung | Dùng ở |
|---|---|---|
| 6872322 | Khu nuôi thủy sản ven biển (Việt Nam) | carousel-1, landing-hero-thuong-hieu |
| 6872324 | Khu nuôi ven biển | danh mục khoáng, câu chuyện thương hiệu, story thương hiệu |
| 5795822 | Ao lót bạt có quạt, nhìn từ trên | ảnh bìa shop, landing CLEAR 12H, ads vuông/4:5 |
| 5786581 | Ao nuôi từ trên cao | carousel-2, danh mục vi sinh, ads CLEAR 12H |
| 16521533 | Tôm thẻ trong tay | carousel-3, danh mục tiêu hóa |
| 12220818 | Bờ ao nuôi tôm | carousel-4 |
| 9210283 | Kênh và ao, nhìn từ trên | danh mục sát trùng |
| 4220575 | Khu nuôi từ trên cao | danh mục tảo & khí độc |
| 8351657 | Tôm trong khay nước | danh mục gan |

---

# Bộ kiểu mới (3 phong cách) · `xuat-kieu-moi/`

Dựng lại: `node shopee/build-kieu-moi.mjs [a|b|c|all] [lọc-tên]` (cần `PLAYWRIGHT_BROWSERS_PATH=D:\ai-cache\ms-playwright`). Mỗi kiểu 47 ảnh JPG, tất cả < 2 MB. Xem nhanh: `xuat-kieu-moi/tong-quan-*.jpg`.

| Kiểu | Thư mục | Nét chính |
|---|---|---|
| A · Tím hoàng gia | `a-tim-hoang-gia/` | Nền tím đậm, vòng vàng, nút vàng, sản phẩm nổi khối |
| B · Mát lành xanh ngọc | `b-mat-lanh-xanh-ngoc/` | Nền trắng xanh ngọc (màu bao bì), ảnh ao thật cắt chéo, viền vàng |
| C · Tinh khôi | `c-tinh-khoi/` | Nền trắng tím nhạt, vòng tím/xanh/nâu như trên túi |

Mỗi kiểu có đủ: `1-nhan-dien` (ảnh đại diện 1200×1200, ảnh bìa 1200×675) · `2-banner-truot` (4 carousel 2000×1000) · `3-danh-muc` (6 ô 1200×1200 + 2 banner nhóm 2000×1000) · `4-gioi-thieu` (hotspot 6 sản phẩm 1200×1942, cách ủ CLEAR 12H 2000×1237, câu chuyện thương hiệu 2000×1237) · `5-anh-san-pham` (15 × ảnh bìa + ảnh công dụng, 1200×1200).

Khác bộ gốc: sản phẩm đã tách nền (BiRefNet trong ComfyUI, `spt/`), đứng trên sàn có bóng thay vì nằm trong thẻ trắng. Không ghi hotline/web/Zalo trên ảnh vì Shopee cấm dẫn khách ra ngoài sàn, thay bằng "Chat với shop".

Ảnh nền (`bg/`): khung hình 4K cắt từ video Pexels (giấy phép Pexels, dùng thương mại được): 35295049, 35295070, 35295069, 35295054, 35295043 (ao nuôi miền Tây, flycam), 5844662 (ao có quạt), 8351681, 8351680 (tôm trong rổ), 32921494.

## Banner thêm kiểu C (02/12/2026) — `xuat-kieu-moi/c-tinh-khoi/6-banner-them/`
`node shopee/build-kieu-moi.mjs c bt-` dựng lại 20 ảnh `bt-*`: mã giảm giá (bt-01…07), nhiều hình/combo (bt-08…11), tổng hợp (bt-12 ngang, bt-13 dọc 1200×2400), 4 ô 800×800 `bt-o-*`, 2 banner nhóm `bt-nhom-*`, banner 35% (bt-14, chỉ đăng khi đã tạo chương trình thật). Ảnh tách nền mới: `spt/edta-99.png`, `spt/vh-canci-milk.png`.
