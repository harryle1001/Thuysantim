# Sổ kiến thức — Thủy sản Tím

## Bài học
- 2026-12-24: Commit tự lưu chỉ đổi sổ giám đốc thì phải ghi rõ phạm vi “không đổi trong commit”, không suy ra toàn web an toàn; các lỗi TCCS và cổng `ok`/`hits` vẫn phải giữ ở đầu báo cáo.
- 2026-12-22: Commit tự lưu chỉ đổi sổ giám đốc không chứng minh toàn web an toàn; phải tách rõ “không đổi trong commit” khỏi “đã soát toàn web”, đồng thời giữ lỗi TCCS và cổng `ok`/`hits` ở đầu báo cáo.
- 2026-12-20: Commit chỉ đổi sổ giám đốc không phải là bằng chứng web đã an toàn; vẫn phải ghi rõ phạm vi soát (thanh toán, giỏ hàng, form, dữ liệu khách, khóa bí mật) và giữ các lỗi nội dung/TCCS tồn ở đầu báo cáo.
- 2026-12-19: Khi bỏ một từ nhạy cảm khỏi bản Việt, phải soát lại EN/ZH cùng trường dữ liệu: tiêu đề bệnh VI đã bỏ “trị” nhưng ZH vẫn dùng 防治 (phòng và trị). Cổng kiểm tra cần so sánh nghĩa đa ngôn ngữ, không chỉ tìm từ cấm tiếng Việt.
- 2026-12-14: Tuần này công sức dồn vào Shopee (bìa shop, ảnh thùng, ảnh studio) mà sổ chiến lược chưa có Shopee → chiến lược phải theo việc thật đang làm; mỗi kênh mới cần giá thống nhất với web để không phá giá đại lý.
- 2026-12-13: Nội dung theo mùa (Noel) bật bằng cờ viết cứng (season: true) sẽ ở lại quá hạn. Duyệt nội dung mùa vụ phải ghi kèm NGÀY GỠ (hoặc điều kiện theo ngày); đợt kế là Tết âm lịch.

- 2026-12-12: Chuyển hướng www→gốc an toàn khi đích lấy từ config.baseUrl, không từ header Host. Soát mọi redirect: đích phải cố định hoặc đường dẫn nội bộ, không ghép từ dữ liệu khách gửi.

- 2026-12-11: Lỗi bảo mật "chưa lộ" (settings.mail ở commonLocals) đã nhắc 9 ngày mà không ai sửa vì không gây hỏng ngay. Lỗi bảo mật dù nhỏ phải ghi kèm vị trí file:dòng + cách sửa 1 dòng để giao thẳng, không xếp chung với lỗi nội dung.

- 2026-12-10: Lỗi "Thùng 20 chai" tồn 3 ngày hóa ra đúng sau khi anh đổi quy cách (09/12: 1 L = 20 chai). Trước khi báo CẦN SỬA về quy cách/giá, đọc lại nhan/THONG-TIN-DA-XAC-NHAN.md mới nhất — nguồn chốt có thể đổi, sổ giám đốc phải theo.

- 2026-12-05: Ngày chỉ có commit "Tự lưu" (chỉ sổ giám đốc) = không có việc web mới → lỗi CẦN SỬA cũ (Thùng 20 chai, 3 ngày) không ai sửa. Lỗi tồn quá 2 ngày phải đưa lên dòng đầu báo cáo kèm việc cụ thể + người làm, không chỉ nhắc lại.

- 2026-11-30: Hotline chung 1900 252 667, Zalo giữ số di động.

- 2026-11-30: Tìm web không ra giá lẻ đối thủ (Shopee không lộ qua tìm kiếm) → phải khảo sát tay trên Shopee/đại lý.

- 2026-12-01: Mục tiêu quý không có số gốc thì không đo được → tháng đầu phải xin số đơn/doanh thu thật trước khi đặt chỉ tiêu.

- 2026-12-02: Mật khẩu ứng dụng Gmail lưu trong bảng settings → mọi chỗ đưa `settings` ra trang (middleware commonLocals, trang lỗi) phải bỏ khóa `mail`; mới lọc ở trang lỗi, chưa lọc ở commonLocals.

- 2026-12-04: Dịch máy tiếng Anh hay bỏ chữ đệm "Giúp/Hỗ trợ" ("Giúp làm giảm vi khuẩn" → "Reduces bacteria") → công dụng bản EN mạnh hơn VI. Soát dịch: đếm đủ từ đệm hỗ trợ ở cả 3 ngôn ngữ. Lỗi dữ liệu gốc (Thùng 20 chai) khi dịch sẽ nhân lên 3 ngôn ngữ → sửa gốc trước khi dịch.

- 2026-12-16: Bộ lọc từ cấm trong script nội dung (tao.cjs: thuốc/trị/kháng sinh/diệt/phòng bệnh… → dừng nếu gặp) là "cổng" rẻ nhất để nội dung MXH khớp hồ sơ công bố — đáng chép sang mọi script sinh caption/web. Nhưng script đọc dữ liệu từ thư mục scratchpad tạm (ngoài repo) → không chạy lại được khi máy dọn temp; dữ liệu nguồn phải nằm trong repo.

- 2026-12-15: Lịch đăng MXH sinh bằng script mà gõ tay nhãn thứ ("T2 15/12") dễ lệch ngày thật (15/12/2026 là Thứ Ba) → hẹn giờ sai thứ. Nhãn thứ phải tính từ Date, không gõ cứng. Lọc 5 hoá chất (BKC, Glubenco, DIO 99, Copper 500, Super Cut Alga) khỏi MXH là cách làm đúng — giữ khi thêm SP.

- 2026-12-03: Quy cách thùng có 2 nguồn (nhan/san-pham.json cho nhãn/Shopee, src/db/catalog-tim.json cho web). Sửa một nơi (16 chai/thùng, 03/12) mà quên nơi kia → web vẫn bán "Thùng 20 chai 12 tr". Mỗi lần đổi quy cách/giá phải grep cả hai file.

## Thị trường
- 2026-12-14: XK tôm T11/2026 ~395,4 tr USD, chỉ +0,5%; 11T ~4,61 tỷ USD, +8% (vietnam.vn, kinhtemoitruong.vn, ngày đăng chưa rõ). VASEP dự báo tôm 2027 4,4 tỷ USD, đề xuất lịch thả theo nhu cầu XK (fili.vn, 22/11/2026). Giá tôm nguyên liệu, giá lẻ đối thủ: web không có → khảo sát tay.
- 2026-12-01: XK tôm 9T/2026 3,7 tỷ USD, +11%; VASEP dự báo cả năm 5,1–5,2 tỷ USD (VOV, 22/10/2026). Mâu thuẫn số 10T ~4,21 tỷ bên dưới → dùng số VOV.
- 2026-12-01: Thông tư 16/2026/TT-BNNMT (9/3/2026) quản lý giống, thức ăn, sản phẩm xử lý môi trường — chưa đọc nội dung. Dự thảo 10/2026 miễn công bố hợp quy cho thuốc thú y đã có GCN lưu hành (chưa kiểm chứng).
- 2026-12-01: Giá tôm thẻ nguyên liệu miền Tây giảm 10–25% so với đầu năm (Tuổi Trẻ, 11/6/2026, giả thuyết).
- 2026-11-30 (giả thuyết, chưa có link gốc): XK tôm 10T/2026 ~4,21 tỷ USD, +8,8%.
- Giá XK tôm chân trắng sang Mỹ 12,8–14,1 USD/kg (VASEP, Q3, chưa mở được trang gốc).
- Mỹ đã chốt thuế chống bán phá giá tôm VN (VietnamNews; sơ bộ tới 35,29%) → nhà nuôi bị ép giá, nhạy chi phí thuốc.
- Quy mô thị trường probiotics thủy sản: nguồn mâu thuẫn (1,35 vs 12,98 tỷ USD) — không dùng.
- 2026-12-26: Đổi hàm lượng trên nhãn phải đi theo thứ tự TCCS/công bố → nhãn → web 3 ngữ; sửa nhãn trước (BEN COPPER 500 về 500 ppm, TCCS + web vẫn 1.000) tạo 3 con số lệch nhau — rủi ro ghi nhãn sai hồ sơ khi hậu kiểm.
