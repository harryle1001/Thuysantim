---
date: 2026-12-02
tags: [session]
project: D:\CLAUDE CODE\tim-clip-yucca
---

## Đã làm
- Liệt kê đủ 19 sản phẩm Thủy Sản Tím (nguồn `Thuysantim/nhan/san-pham.json`, 11 xử lý môi trường + 8 thức ăn bổ sung).
- Clip quảng cáo đầu tiên cho **VH-YUCCA C** (hút khí độc NH3), 42 s dọc 1080×1920: móc câu "Tôm nổi đầu, tấp mé bờ?" → công dụng → giúp bà con → cách dùng (1 chai + 20 L nước, tạt đều) → liều định kỳ 1 L/4.000–6.000 m³, 7 ngày/lần; khí độc cao 1 L/3.000–4.000 m³ → CTA (tư vấn miễn phí, giao tận ao, thu tiền khi nhận; không SĐT/Zalo).
- Giọng khóa VieNeu "Thiền Tâm Đức" + atempo 1.06 (chọn câu tốt nhất từ 3 lần đọc, kiểm bằng align_fw).
- 18 cảnh Pexels mới, không trùng sổ (có quạt nước ao tôm 35825298, ao lót bạt nhìn từ trên 5863574) — đã ghi `footage-used.md`.
- Nhạc mới ACE-Step (sáo trúc, guitar, piano thư giãn) + tiếng thiên nhiên Stable Audio (ao sáng sớm, chim) tạo riêng cho clip này.
- Bố cục φ: chữ 26/42/68/110/178, khối chính quanh đường 0.382, phụ đề trên đường 0.618; nội dung chính ~65% thời lượng.

## Kết quả / file
- `D:\CLAUDE CODE\tim-clip-yucca\out\ThuySanTim_VH-YUCCA-C_42s.mp4`
- Dựng lại: `footage/shots.txt` (+ `urls.txt`) → cut → `base.mp4`; `node overlay/render.mjs` → `node build-final.mjs`.

## Còn dở / bước tiếp
- Còn 18 sản phẩm chưa có clip riêng. Không quảng cáo trả phí cho BEN BKC, VH-DIO 99, BEN COPPER 500, SUPER CUT ALGA (chính sách nền tảng).
- Pexels thiếu cảnh tôm thẻ trong ao thật; cảnh tôm (8351580) là tôm ở chợ. Nên quay thêm cảnh ao thật của Tím.

## 03/12: sửa clip YUCCA + làm 13 clip Shopee
- YUCCA: bỏ thẻ trắng → chai tách nền đứng trên bờ ao, nửa dưới khung; sửa đáy chai bị cắt bằng (khung cắt hụt); giọng ×0.9, nhạc 0.2, thiên nhiên 0.12.
- 13 clip còn lại (14 SP đang bán Shopee): `D:\CLAUDE CODE\tim-clips-shopee\XUAT\` (+ `nhe\` cho điện thoại). Kịch bản `scripts.json`; dựng: `tools/pickvo.mjs` → `align_fw` → `tools/render.mjs <slug>` → `tools/assign.mjs` → `tools/build.mjs <slug>`; thay cảnh lỗi `tools/fixshots.mjs <n,...>`.
- 234 cảnh Pexels không trùng (đã ghi footage-used.md). Đã loại cảnh tôm/cá chết ở chợ (chính sách cấm). Bỏ web/SĐT khỏi thẻ kết (đăng được Shopee Video).
- Tách nền lại cả 13 SP từ ảnh gốc có chừa lề (bộ `shopee/spt/` cũ bị cắt bằng đáy chai). DAVI CID: cắt mép phải theo đối xứng, làm mờ 2 cột chữ nhỏ (có mã số tiếp nhận + "điều trị bệnh").
- Còn dở: BEN COPPER 500 không chạy quảng cáo trả phí; ảnh bao bì DAVI CID gốc (01-cover.jpg trên Shopee) vẫn hiện mã số/nhà phân phối ở nhãn — nên làm ảnh mới.
