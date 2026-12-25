# Sổ giám đốc — Thủy sản Tím

(Mục mới lên trên cùng. Script giữ 10 mục, phần cũ ở tinh-trang-cu.md.)

## 2026-12-26 — báo cáo NGÀY
- 3 commit mới: `0538bdb` nhãn BEN COPPER 500 + SUPER CUT ALGA đổi Cu 1.000 → 500 ppm (`nhan/san-pham.json`); `2a600e4` trang nháp `mxh/nhom-fb/` (24 nhóm FB, 8 bài, nội quy nhóm riêng); `6976444` chỉ sổ giám đốc.
- CẦN SỬA (nặng): nhãn 500 ppm ≠ TCCS (commit tự ghi "min 1.000 ppm") ≠ web VI/EN/ZH (`src/db/catalog-tim*.json`, `src/content/seo.js:129,140,144` vẫn 1.000 ppm). Không in nhãn khi TCCS chưa sửa/công bố lại.
- Bài FB: dùng "hỗ trợ", không link/giá, có cảnh báo nhóm cấm quảng cáo; rủi ro nhỏ: EDTA "giảm kim loại nặng", VITA C "giảm stress" cần khớp TCCS. Chưa đăng.
- Web `thuysantim.com/vi` chạy 1,9 s. Không thấy thay đổi thanh toán/giỏ hàng/form/khóa bí mật trong các commit này.
- Còn tồn: ZH “防治” ở `src/routes/public.js:166`; cổng `ok`/`hits` trong `zalo-sp.json`.
- Hôm nay: anh chốt 1 con số Cu (500 hay 1.000) rồi đồng bộ TCCS → nhãn → web 3 ngữ; soát 8 bài FB theo TCCS trước khi đăng.

## 2026-12-24 — báo cáo NGÀY
- 1 commit mới `0eb3a5e` chỉ cập nhật sổ giám đốc (`kien-thuc.md`, `tinh-trang-cu.md`, `tinh-trang.md`); không có code/nội dung web mới để soát.
- Web `thuysantim.com/vi` vẫn chạy; kiểm tra có sẵn ghi 1,4 s. Working tree trước khi ghi sổ: 0 thay đổi của chủ, không đụng.
- Phạm vi commit không phát hiện thay đổi về thanh toán, giỏ hàng, form khách, dữ liệu lộ ra trang hoặc khóa bí mật; đây không phải bằng chứng các phần đó đạt toàn web.
- CẦN SỬA còn tồn: `src/routes/public.js:166` bản ZH dùng “防治”, rộng nghĩa hơn VI “cách phòng”; cần xác nhận hồ sơ trước khi sửa.
- CẦN SỬA còn tồn: `mxh/zalo-oa-bai/zalo-sp.json` có mục `ok: true` nhưng vẫn có `hits` từ cấm; chưa được dùng để đăng.
- Rủi ro: nội dung Zalo có “cấp cứu”, “chống sốc”, “tăng đề kháng”; phải đối chiếu TCCS, không tự kết luận đạt.
- Hôm nay: giao đối chiếu TCCS và sửa cổng `ok`/`hits`; giữ EN/ZH cùng nghĩa VI trước khi đăng.

## 2026-12-22 — báo cáo NGÀY
- 1 commit mới `2531627` chỉ cập nhật sổ giám đốc (`kien-thuc.md`, `tinh-trang-cu.md`, `tinh-trang.md`); không có code/nội dung web mới để soát.
- Web `thuysantim.com/vi` vẫn chạy; kiểm tra có sẵn ghi 2,3 s. Working tree trước khi ghi sổ: 0 thay đổi của chủ, không đụng.
- Phạm vi commit: không phát hiện thay đổi về thanh toán, giỏ hàng, form khách, dữ liệu lộ ra trang hoặc khóa bí mật; đây không phải bằng chứng các phần đó đã đạt toàn web.
- CẦN SỬA còn tồn: `src/routes/public.js:166` bản ZH dùng “防治”, rộng nghĩa hơn VI “cách phòng”; cần xác nhận hồ sơ trước khi sửa.
- CẦN SỬA còn tồn: `mxh/zalo-oa-bai/zalo-sp.json` có mục `ok: true` nhưng vẫn có `hits` từ cấm; chưa được dùng để đăng.
- Rủi ro: nội dung Zalo có “cấp cứu”, “chống sốc”, “tăng đề kháng”; phải đối chiếu TCCS, không tự kết luận đạt.
- Hôm nay nên giao đối chiếu TCCS và sửa cổng `ok`/`hits`; giữ EN/ZH cùng nghĩa VI trước khi đăng.

## 2026-12-20 — báo cáo NGÀY
- 1 commit mới `7b9728d` chỉ cập nhật sổ giám đốc (`kien-thuc.md`, `tinh-trang-cu.md`, `tinh-trang.md`); không có code/nội dung web mới để soát.
- Web thuysantim.com/vi vẫn chạy; kiểm tra có sẵn ghi 1,9 s. Working tree trước khi ghi sổ: 0 thay đổi của chủ, không đụng.
- Không phát hiện thay đổi mới về thanh toán, giỏ hàng, form khách, dữ liệu lộ ra trang hoặc khóa bí mật trong commit này.
- CẦN SỬA còn tồn: `src/routes/public.js:166` bản ZH dùng “防治”, rộng nghĩa hơn VI “cách phòng”; cần xác nhận hồ sơ trước khi sửa.
- CẦN SỬA còn tồn: `mxh/zalo-oa-bai/zalo-sp.json` có mục `ok: true` nhưng vẫn có `hits` từ cấm; chưa được dùng để đăng.
- Rủi ro: nội dung Zalo có “cấp cứu”, “chống sốc”, “tăng đề kháng”; phải đối chiếu TCCS, không tự kết luận đạt.
- Hôm nay: giữ EN/ZH cùng nghĩa VI; giao đối chiếu TCCS và sửa cổng `ok`/`hits` trước lịch Zalo tiếp theo.

## 2026-12-19 — báo cáo NGÀY
- 8 commit mới: SEO team 5 vai; bỏ “trị” khỏi tiêu đề bệnh VI; rút title; mô tả SEO; ảnh Noel tự tắt sau 25/12; lịch tuần tính thứ từ Date; nguồn Zalo chuyển vào repo.
- Soát: title bệnh VI/EN không còn hứa “trị”; bộ lọc nội dung Zalo có cổng từ cấm; lịch tuần sửa đúng ngày; không thấy thay đổi thanh toán, giỏ hàng hay form khách trong các commit này.
- CẦN SỬA: `src/routes/public.js:166` bản ZH vẫn dùng “防治” (phòng và trị), rộng nghĩa hơn VI “cách phòng”; cần đổi sang nghĩa chỉ phòng hoặc xác nhận lại hồ sơ trước khi sửa.
- CẦN SỬA: `mxh/zalo-oa-bai/zalo-sp.json` có 5 mục `ok: true` nhưng vẫn có `hits` từ cấm; không được dùng làm nội dung đăng cho tới khi bộ lọc chặn/đánh dấu nhất quán.
- Rủi ro hồ sơ: nguồn Zalo chứa các câu như “cấp cứu”, “chống sốc”, “tăng đề kháng”; cần đối chiếu TCCS trước khi đăng, không tự kết luận đạt.
- SEO team mới chỉ là cấu hình agent, chưa có số đo Search Console/audit; chưa đánh giá hiệu quả doanh thu.
- Web thuysantim.com chạy 0,4 s theo kiểm tra có sẵn; working tree trước khi ghi sổ không có thay đổi của chủ.
- Hôm nay: giữ bản EN/ZH theo nghĩa VI; chặn các bản ghi `hits`; giao người phụ trách đối chiếu TCCS trước lịch Zalo tiếp theo.

## 2026-12-16 — báo cáo NGÀY
- 11 commit 15/12: file xác thực Zalo public/zalo_verifier…html (chỉ thẻ meta, vô hại); bộ logo LOGO-TIM (SVG/PNG/PDF); banner Shopee/TikTok/Lazada; caption2.cjs + lich-thang-v2.json (web .com); Zalo OA 10 bài + đợt 2 59 bài (19/12 → 17/01).
- Soát: không .env/token/secret trong git (mxh, public, LOGO-TIM sạch). tao.cjs có bộ lọc từ cấm + loại hoá chất → caption không "trị/thuốc". Chỉ tiếng Việt.
- CẦN SỬA nhẹ: dot2/tao.cjs đọc zalo-sp.json từ scratchpad tạm ngoài repo → không chạy lại được; vài ảnh bài trùng nhau (bai101=107=133).
- Tồn: home.ejs:34 `season: true` → gỡ ảnh Noel hạn 26/12 (còn 10 ngày). LICH-TUAN-1 lệch nhãn thứ (15/12).
- Web thuysantim.com chạy 2,1 s. 0 thay đổi chưa commit.

## 2026-12-15 — báo cáo NGÀY
- 4 commit "Tự lưu" 14/12: 12 ảnh thùng Shopee (flow-in/out); lịch MXH FB+TikTok tuần 1 (mxh/lap-lich.cjs, LICH-TUAN-1.md), lịch tháng (lich-thang.json), lich-fb-anh.json.
- Soát: không .env/khóa/token trong git; script lịch đã loại 5 hoá chất; caption lấy từ scripts.json, không thấy chữ "trị/khỏi/100%". Chỉ tiếng Việt.
- CẦN SỬA: LICH-TUAN-1 ghi "T2 15/12 … CN 21/12" nhưng 15/12/2026 là Thứ Ba → nhãn thứ lệch 1 ngày (đúng: T3 15/12 … T2 21/12).
- Tồn: home.ejs:34 `season: true` → ảnh Noel sau 25/12; hạn gỡ 26/12 (còn 11 ngày).
- Web chạy 2,2 s (chậm lại từ 1,0 s). 0 thay đổi chưa commit.

## 2026-12-14 — báo cáo TUẦN
- 8 commit: #23 Zalo 0325 527 045 (thanh trên, chân trang, liên hệ, chính sách; dùng c.zalo thay c.phone — đúng); 88c1e2e ảnh studio không nhãn giảm giá; 6 "Tự lưu" = Shopee (bìa/banner shop, ghép ảnh thùng), .codex/hooks.json.
- Soát: không .env/khóa trong git (hooks.json sạch). Chính sách chỉ tiếng Việt.
- Tồn: home.ejs:34 `season: true` viết cứng → ảnh Noel sau 25/12. Cần gỡ trước 26/12.
- Web 1,0 s (tốt lên từ 3,1 s). Xếp lại 3 phương án: Web+Zalo+CRM / Shopee / combo vụ Tết.

## 2026-12-13 — báo cáo NGÀY
- 8 commit: trang chủ danh mục lên đầu, phim xuống cuối, thẻ SP + ảnh đầu trang 19 SP dùng ảnh Giáng sinh (#20, #22); lưu tài liệu ổ E (tai-lieu-may-e, ~6,2k dòng + wav); 5 "Tự lưu" (ảnh/Excel BigSeller, .claude/settings.json).
- ĐÓNG lỗi tồn 10 ngày: c4e672a src/middleware/index.js tách `mail` khỏi settings trước khi đưa ra view. Đã kiểm diff.
- Soát: không .env/khóa trong git (tai-lieu-may-e, .claude/settings.json sạch). Nhãn thư viện "Giáng sinh" chỉ tiếng Việt (giống nhãn cũ).
- Rủi ro: home.ejs:34 `season: true` viết cứng + ảnh 00-giang-sinh đứng đầu thư viện SP → sau 25/12 web vẫn ảnh Noel. Cần lịch gỡ 26/12 hoặc theo ngày.
- Web chạy 3,1 s (chậm từ 0,6 s — theo dõi). 0 thay đổi chưa commit.

## 2026-12-12 — báo cáo NGÀY
- 4 commit: 063a3d7 SEO (www → tên miền chuẩn 301; mô tả riêng chủ đề blog VI/EN/ZH; mô tả SP EN/ZH có tên SP); 3 "Tự lưu" = ảnh Shopee studio 13 SP + combo, script render, .codex/agents.
- Soát: chuyển hướng 301 đích là config.baseUrl cố định → không bị lợi dụng chuyển hướng ngoài. 3 bản topicDescs cùng nghĩa, không hứa "trị" thêm. Không .env trong git.
- CẦN SỬA (ngày thứ 10): src/middleware/index.js:72 `res.locals.settings = settings` vẫn kèm `mail` (mật khẩu Gmail). Sửa: gán bản sao bỏ khóa `mail` — giao Anti/thi-cong.
- Web chạy 0,6 s. 0 thay đổi chưa commit.
