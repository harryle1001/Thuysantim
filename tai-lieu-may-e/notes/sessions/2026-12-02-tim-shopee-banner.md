---
date: 2026-12-02
tags: [session]
project: D:\CLAUDE CODE\Thuysantim
---

## Đã làm
- Bộ ảnh gian hàng Shopee + quảng cáo cho **Thủy Sản Tím**: 55 thiết kế, mỗi cái có bản 4K PNG + bản JPG đúng cỡ Shopee (<2 MB).
- Gồm ảnh đại diện, ảnh bìa shop, 4 banner trượt 2000×1000, 6 ô danh mục + 2 dải nhóm, lưới 15 SP (hotspot 1200×2000), câu chuyện thương hiệu, cam kết, 30 ảnh sản phẩm (ảnh bìa + công dụng), landing hero 1920×1080 ×2, ads vuông / 4:5 / story ×2.
- Người dùng dặn: KHÔNG dựng 3D/AI ("nhìn như AI làm"), lấy ảnh thật free trên mạng → ảnh nền Pexels, ảnh SP = ảnh web có sẵn phóng lanczos (Real-ESRGAN làm méo chữ nhãn → bỏ).
- Logo dùng vòng tròn TIM (logo web), không dùng lockup khiên cũ.

## Kết quả / file
- `D:\CLAUDE CODE\Thuysantim\shopee\xuat\4k\` và `...\xuat\shopee\`, tổng quan `xuat\tong-quan.jpg`.
- Dựng lại: `node shopee/build.js` (README + bảng nguồn ảnh ở `shopee/README.md`).
- Nhãn concept E đã sinh lại trong `nhan/out/` (không vào git). three@0.149 ở `D:\ai-cache\three149`.

## Còn dở / bước tiếp
- Chưa có banner voucher (chưa có mức giảm thật).
- Ảnh SP chỉ 1000 px gốc → nên chụp ảnh thật bao bì để nét hơn.
- Chưa commit thư mục `shopee/` vào git Thuysantim.

## Phần 2: Chính sách Shopee / TikTok / Meta + luật VN
- 4 nhánh nghiên cứu song song tải 132 văn bản về `D:\CLAUDE CODE\CONG-TY-NOBEN\TAI-LIEU-KINH-DOANH\CHINH-SACH-NEN-TANG\` (shopee 26, tiktok 43, meta 48, phap-luat-vn 15, mỗi thư mục có `_TOM-TAT.md`).
- Gộp thành `HUONG-DAN-AP-DUNG.md`: bảng 15 SP × nền tảng, từ cấm/thay thế, checklist, 10 việc cần làm, điểm chưa chắc. Đã link từ `TAI-LIEU-KINH-DOANH/README.md`.
- Kết luận: 8 SP bán/quảng cáo được; 2 SP gan sửa lời; 5 hóa chất (BKC, Glubenco, Dio 99, 2 đồng sulfat) không lên sàn/quảng cáo. Shopee cấm hotline trên ảnh → bộ `shopee/xuat/` không dùng cho Shopee.
- Nhiều văn bản cũ đã thay (NĐ 41/2026, TT 16/2026, NĐ 342/2025, NĐ 87/2026, NĐ 37/2026, Luật TMĐT 2025).
- Còn: đối chiếu NĐ 87/2026 toàn văn, QCVN 94, SDS từng mã, hỏi CSKH sàn, chưa commit repo CONG-TY-NOBEN.

## Phần 3: Luật video ngắn + kiếm tiền (Reels, TikTok, YouTube Shorts)
- 3 nhánh tải 139 trang vào `CHINH-SACH-NEN-TANG\video-ngan\` (meta-reels 67, tiktok 44, youtube 28) + `HUONG-DAN-VIDEO-NGAN-KIEM-TIEN.md` (bảng kiếm tiền ở VN, luật nội dung nguyên bản, kênh sức khỏe, checklist 13 điểm).
- Kết luận: YouTube là nơi duy nhất trả tiền quảng cáo cho VN (đạt Tier 2 trước 31/01/2027, sau đó khó gấp đôi); Facebook Content Monetization chưa có VN (chỉ Stars/Subscriptions); TikTok Creator Rewards không có VN → TikTok để bán hàng.
- Cắt clip kênh khác = rủi ro số 1 trên cả 3 → clip Tím mùa khô cần thay cảnh trước khi xin kiếm tiền.

## Phần 4: Khóa harness
- Hook `D:\CLAUDE CODE\scripts\hooks\policy-guard.mjs` gắn PreToolUse toàn máy: chặn từ cấm trong file quảng cáo / lệnh đăng bài / gõ trình duyệt, chặn hotline trong file Shopee. Đã thử thật: lệnh đăng Reel có "Thuốc đặc trị" bị chặn. Ghi vào machine-notes.
