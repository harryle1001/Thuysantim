'use strict';
/**
 * Batch J (02/12/2026): bốn bài nền tảng bổ sung sau đợt kiểm định kiến thức:
 * bảng ngưỡng an toàn môi trường, lịch chăm sóc tôm thẻ theo ngày tuổi,
 * bệnh thường gặp trên cá tra – cá rô phi, dùng kháng sinh đúng luật.
 * Same conventions as seed-posts-a..i.js (see src/services/article.js). Doses only from product labels (catalog-tim.json).
 * Vietnamese only: en/zh fall back to vi. Covers: scripts/covers/map.js (lô J), assigned by syncNewCovers.
 */
const L = (vi, en, zh) => ({ vi, en, zh });
const DAY = '2026-12-02T';

module.exports = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'bang-nguong-an-toan-moi-truong-ao-nuoi-tom-ca', topic: 'technique', daysAgo: 0, date: `${DAY}09:00:00+07:00`,
    title: L('Bảng ngưỡng an toàn môi trường ao nuôi tôm, cá: pH, kiềm, oxy, NH₃, NO₂, H₂S'),
    excerpt: L('Một bảng tra nhanh các chỉ tiêu nước ao nuôi tôm thẻ, tôm sú, cá tra, cá rô phi: khoảng tối ưu, ngưỡng nguy hiểm, cách đo và việc cần làm khi vượt ngưỡng. Có dẫn nguồn QCVN, FAO, Boyd.'),
    body: L(
`Người nuôi thường nhớ "pH 7,5–8,5", nhưng hay quên rằng **một chỉ tiêu chỉ có ý nghĩa khi đọc cùng các chỉ tiêu khác**: NH₃ độc hay không phụ thuộc pH và nhiệt độ; NO₂ độc hay không phụ thuộc độ mặn; pH dao động mạnh hay không phụ thuộc độ kiềm. Bài này gom các ngưỡng tham khảo vào một chỗ để bà con dán cạnh bộ test kit.

> Các con số dưới đây là **ngưỡng tham khảo** tổng hợp từ QCVN 02-19:2014/BNNPTNT (cơ sở nuôi tôm nước lợ), tài liệu của FAO và giáo trình quản lý chất lượng nước của Boyd & Tucker. Mỗi ao có đặc thù riêng; quan trọng nhất là **theo dõi xu hướng** và tránh thay đổi đột ngột.

## Bảng ngưỡng cho tôm thẻ chân trắng và tôm sú
| Chỉ tiêu | Khoảng tốt | Cần xử lý khi | Thời điểm đo |
|---|---|---|---|
| Nhiệt độ | 27 – 32 °C | < 25 °C hoặc > 33 °C | Sáng 6 h, chiều 14 h |
| pH | 7,5 – 8,5 | < 7,5 hoặc > 8,5; dao động ngày đêm > 0,5 | Sáng 6 h, chiều 14 h |
| Độ kiềm | 120 – 180 mg CaCO₃/L | < 100 mg/L (ao độ mặn thấp càng cần giữ cao) | 2–3 lần/tuần |
| Oxy hòa tan (DO) | ≥ 5 mg/L | < 4 mg/L (nguy hiểm khi < 3 mg/L) | Rạng sáng 4–6 h, đêm |
| Độ mặn tôm thẻ | 10 – 25‰ | Thay đổi > 3–5‰/ngày | Hằng tuần, sau mưa |
| Độ mặn tôm sú | 15 – 25‰ | Thay đổi đột ngột | Hằng tuần, sau mưa |
| TAN (NH₃ + NH₄⁺) | < 1 mg/L | Tăng liên tục; > 2 mg/L | 2–3 lần/tuần |
| NH₃ tự do | < 0,1 mg/L | ≥ 0,1 mg/L | Tính từ TAN, pH, nhiệt độ |
| NO₂⁻ | < 1 mg/L (độ mặn > 15‰) | > 1 mg/L; ao độ mặn < 5‰ cần < 0,5 mg/L | 2–3 lần/tuần từ tháng thứ 2 |
| H₂S | < 0,05 mg/L | Có mùi trứng thối ở đáy, bùn đen | Khi xi phông, đáy có mùi |
| Độ trong | 30 – 45 cm | < 25 cm (tảo dày) hoặc > 60 cm (nước trong) | Hằng ngày, 10–11 h |
| Canxi : Magie | Mg ≈ 3 lần Ca (như nước biển) | Ao độ mặn thấp lệch tỷ lệ | Khi tôm mềm vỏ, cong thân |

Ghi chú:
- **NH₃ tự do** là phần độc của TAN. Cùng một TAN = 1 mg/L, ở 30 °C, pH 7,5 chỉ khoảng 0,05 mg/L là NH₃; nhưng ở pH 8,5 lên khoảng 0,3–0,4 mg/L. Vì vậy **pH chiều cao + TAN cao** là tổ hợp nguy hiểm nhất. Cách đo và tính xem [cách đo chỉ tiêu nước ao tôm bằng test kit](/vi/blog/cach-do-chi-tieu-nuoc-ao-tom-bang-test-kit).
- **NO₂** độc hơn nhiều ở độ mặn thấp vì thiếu ion clorua cạnh tranh hấp thu qua mang. Chi tiết xem [khí độc NO2 trong ao nuôi tôm](/vi/blog/khi-doc-no2-trong-ao-nuoi-tom).
- **Độ kiềm** là "bộ đệm" giữ pH ổn định; kiềm thấp thì pH dao động mạnh, tôm khó lột xác. Xem [cách tăng kiềm, ổn định pH](/vi/blog/cach-tang-kiem-on-dinh-ph-ao-nuoi-tom).

## Bảng ngưỡng cho cá tra, cá rô phi (ao nước ngọt)
| Chỉ tiêu | Cá tra | Cá rô phi | Ghi chú |
|---|---|---|---|
| Nhiệt độ | 26 – 32 °C | 25 – 32 °C | Rô phi giảm ăn rõ khi < 20 °C |
| pH | 6,5 – 8,5 | 6,5 – 8,5 | Ao phèn cần theo dõi pH sau mưa |
| Oxy hòa tan | ≥ 3 mg/L (cá tra thở khí trời nhưng vẫn cần oxy để tiêu hóa, chống bệnh) | ≥ 4 mg/L | Đo rạng sáng |
| Độ kiềm | 60 – 150 mg CaCO₃/L | 60 – 150 mg CaCO₃/L | Kiềm thấp: bón vôi CaCO₃ |
| NH₃ tự do | < 0,1 mg/L | < 0,1 mg/L | Tăng nhanh khi cho ăn nhiều, nước ít thay |
| NO₂⁻ | < 0,5 mg/L | < 0,5 mg/L | Có thể bổ sung muối ăn để giảm độc tính NO₂ |
| Độ trong | 20 – 40 cm | 25 – 40 cm | Nước quá đục: kiểm tra phù sa, tảo |

## Đọc kết quả thế nào cho đúng?
1. **So với hôm qua, không chỉ so với bảng.** pH chiều 8,3 là "đạt", nhưng nếu sáng chỉ 7,5 thì dao động 0,8 – tôm vẫn sốc. Ghi chép vào [nhật ký ao nuôi](/vi/blog/nhat-ky-ao-nuoi-tom-ghi-gi-moi-ngay) để thấy xu hướng.
2. **Đo đúng giờ.** DO thấp nhất lúc rạng sáng; pH cao nhất lúc 14–15 h. Đo sai giờ dễ đánh giá sai.
3. **Đọc theo cặp:** TAN với pH; NO₂ với độ mặn; pH với kiềm; độ trong với màu nước.
4. **Kiểm tra lại bộ test** khi kết quả bất thường: hóa chất hết hạn, lấy mẫu sai tầng nước đều gây sai số.

## Khi vượt ngưỡng: làm gì trước?
| Tình huống | Việc làm ngay | Tránh |
|---|---|---|
| DO < 4 mg/L | Mở tối đa quạt, máy thổi khí; giảm hoặc ngưng cho ăn | Tạt hóa chất diệt tảo lúc ao đang thiếu oxy |
| pH chiều > 8,7 | Giảm ánh sáng cho tảo (thay một phần nước, vi sinh cắt tảo), không bón vôi nóng | Hạ pH đột ngột bằng axit |
| Kiềm < 100 mg/L | Bón CaCO₃/dolomite hoặc khoáng tạt theo nhãn vào chiều tối | Bón vôi nóng CaO khi pH đã cao |
| TAN, NH₃ cao | Giảm cho ăn, tăng oxy, tạt yucca theo nhãn (ví dụ **VH-YUCCA C** khi khí độc cao: 1 lít/3.000–4.000 m³), sau đó dùng vi sinh xử lý đáy | Dùng vi sinh khi oxy đang thấp |
| NO₂ cao | Giảm ăn, tăng oxy; ao độ mặn thấp có thể nâng độ mặn, bổ sung muối | Thay nước ồ ạt làm sốc độ mặn |
| H₂S, đáy đen | Xi phông, tăng quạt đáy, vi sinh xử lý đáy theo nhãn | Để pH xuống thấp (H₂S độc hơn khi pH thấp) |

## Câu hỏi thường gặp
### Bộ test kit nào là cần thiết nhất?
Tối thiểu: pH, độ kiềm, oxy hòa tan, TAN (NH₃/NH₄⁺), NO₂ và khúc xạ kế đo độ mặn. Trại lớn nên có thêm máy đo DO điện tử để đo ban đêm.

### Vì sao ao độ mặn thấp cần kiềm cao hơn?
Nước độ mặn thấp nghèo khoáng và ít khả năng đệm, pH dao động mạnh, tôm thiếu Ca, Mg, K để tạo vỏ. Giữ kiềm và khoáng đủ giúp tôm ổn định hơn. Xem [đo và điều chỉnh độ mặn](/vi/blog/do-do-man-va-dieu-chinh-do-man-ao-tom).

### Chỉ tiêu nào cần đo hằng ngày?
Nhiệt độ, pH (sáng – chiều), DO (rạng sáng) và độ trong. Kiềm, TAN, NO₂ đo 2–3 lần/tuần, tăng tần suất khi tôm lớn hoặc thời tiết xấu.

Cần tư vấn theo số liệu ao của bạn, hãy gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Nguồn tham khảo
- QCVN 02-19:2014/BNNPTNT – Cơ sở nuôi tôm nước lợ: điều kiện bảo đảm vệ sinh thú y, bảo vệ môi trường và an toàn thực phẩm.
- Boyd, C.E. & Tucker, C.S. (1998). *Pond Aquaculture Water Quality Management*. Kluwer Academic Publishers.
- FAO (2009–nay). *Cultured Aquatic Species Information Programme*: Penaeus vannamei, Oreochromis niloticus, Pangasius hypophthalmus.
`),
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'lich-cham-soc-tom-the-theo-ngay-tuoi', topic: 'technique', daysAgo: 0, date: `${DAY}09:10:00+07:00`,
    title: L('Lịch chăm sóc tôm thẻ chân trắng theo ngày tuổi: từ thả giống đến thu hoạch'),
    excerpt: L('Việc cần làm theo từng mốc ngày tuổi của tôm thẻ: kiểm tra gan ruột, chỉ tiêu nước, cho ăn, xi phông, ước lượng tỷ lệ sống và chuẩn bị thu hoạch. Bản lịch để in dán tại trại.'),
    body: L(
`Lịch dưới đây chia vụ nuôi tôm thẻ chân trắng (ao lót bạt hoặc ao đất, nuôi thâm canh) theo **ngày tuổi tính từ khi thả giống**. Mục đích là để không bỏ sót việc quan trọng ở từng giai đoạn; liều sản phẩm luôn theo nhãn, thời điểm có thể xê dịch theo mật độ, mùa vụ và tình trạng ao.

> Lịch dùng men vi sinh, khoáng chi tiết theo tuần xem bài [lịch dùng vi sinh, khoáng theo tuần tuổi tôm thẻ](/vi/blog/lich-dung-vi-sinh-khoang-theo-tuan-tuoi-tom-the). Bài này tập trung vào **việc kiểm tra và quản lý**.

## Trước khi thả (ngày −10 đến ngày 0)
- Cải tạo, sát trùng ao, cấp nước qua ao lắng; xem [xử lý nước trước khi thả giống](/vi/blog/xu-ly-nuoc-truoc-khi-tha-giong-tom).
- Gây màu, ổn định chỉ tiêu: pH 7,5–8,5; kiềm 120–180 mg/L; độ mặn chênh với nước trại giống không quá 3–5‰.
- Chọn giống có kết quả xét nghiệm PCR âm tính WSSV, AHPND, EHP, IHHNV; xem [xét nghiệm PCR tôm giống](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).
- Ngày thả: thuần nhiệt độ, độ mặn; thả lúc sáng sớm hoặc chiều mát. Có thể tạt **VITA C TAT NEW** 5 kg/2.000 m³ trước khi thả 30 phút (theo nhãn).

## Ngày 1 – 10: giai đoạn tôm post yếu nhất
| Việc | Chi tiết |
|---|---|
| Cho ăn | Thức ăn số nhỏ, chia 4–6 cữ/ngày, rải đều; tính theo số lượng giống thả, xem [cách tính lượng thức ăn](/vi/blog/cach-tinh-luong-thuc-an-cho-tom-the) |
| Đo nước | pH, nhiệt độ 2 lần/ngày; DO rạng sáng; độ trong hằng ngày |
| Quan sát | Tôm bơi theo bờ, ăn mồi, màu nước; vớt tôm chết nếu có, đếm và ghi nhật ký |
| Tránh | Thay nước nhiều, dùng hóa chất mạnh, thay đổi độ mặn đột ngột |

## Ngày 10 – 30: theo dõi gan ruột, vào nhá
- Từ ngày 10–15 bắt đầu đặt **nhá (sàng ăn)** để kiểm tra lượng ăn; xem [cách đọc nhá](/vi/blog/cach-doc-nha-sang-an-dieu-chinh-luong-an-tom-the).
- **Soi gan tụy, đường ruột** 2–3 lần/tuần: gan màu vàng nâu, căng, ruột đầy liên tục. Đây là giai đoạn AHPND thường xuất hiện (trong khoảng 35 ngày đầu sau thả).
- Trộn lợi khuẩn vào thức ăn hằng ngày theo nhãn (ví dụ **NB BIOBEST** 10 g/kg thức ăn, 2–3 lần/ngày).
- Bắt đầu xi phông nhẹ (ao bạt) để gom chất thải ở hố giữa.
- Đo kiềm, TAN 2 lần/tuần. Tham khảo [việc cần làm trong 30 ngày đầu](/vi/blog/tom-30-ngay-dau-can-lam-gi).

## Ngày 30 – 60: tôm tăng trọng nhanh, chất thải tăng
| Việc | Chi tiết |
|---|---|
| Cân mẫu | 7–10 ngày/lần: lấy 50–100 con, tính trọng lượng trung bình và độ đồng đều |
| Ước tỷ lệ sống | Từ lượng ăn trên nhá và cân mẫu; xem [ước lượng tỷ lệ sống, sản lượng](/vi/blog/uoc-luong-ty-le-song-san-luong-tom) |
| Nước | Đo NO₂ 2–3 lần/tuần; kiềm 2–3 lần/tuần; bổ sung khoáng tạt chiều tối theo nhãn (ví dụ **MIX 79** 5 kg/3.000 m³, 2 ngày/lần) |
| Đáy | Xi phông hằng ngày (ao bạt), vi sinh xử lý đáy theo nhãn |
| Quan sát | Phân trắng, phân lỏng, tôm mềm vỏ, đỏ thân, đen mang; tôm chậm lớn, lệch cỡ (kiểm tra EHP) |

## Ngày 60 – 90: giai đoạn nhiều rủi ro môi trường
- Sinh khối cao nhất: oxy là yếu tố giới hạn – bổ sung quạt, máy thổi khí, chạy cả ban ngày khi trời âm u.
- Kiểm tra DO ban đêm (22 h, 2 h, 5 h) ít nhất 1 lần/tuần; luôn có máy phát điện dự phòng.
- Theo dõi FCR theo giai đoạn: tăng bất thường là dấu hiệu cho ăn dư hoặc tôm có vấn đề; xem [cách tính FCR](/vi/blog/tinh-fcr-ho-so-chuyen-doi-thuc-an-tom).
- Cân nhắc **tỉa thưa** (thu bớt) khi mật độ, sinh khối vượt khả năng cấp oxy của ao.

## Ngày 90 – thu hoạch
- Theo dõi giá, kích cỡ thị trường; tham khảo [tôm thẻ nuôi bao lâu thì thu hoạch](/vi/blog/tom-the-nuoi-bao-lau-thu-hoach).
- **Ngưng thuốc, hóa chất trước thu hoạch** đúng thời gian ghi trên nhãn (ví dụ **VH-DIO 99**: ngưng 7–10 ngày trước thu hoạch).
- Trước khi thu 1–2 ngày: không để tôm lột xác đồng loạt (hạn chế khoáng liều cao, thay nước lớn); giảm cho ăn 1 cữ trước khi thu.
- Sau thu hoạch: [cải tạo ao](/vi/blog/cai-tao-ao-sau-thu-hoach-nuoi-tom) ngay để chuẩn bị vụ sau.

## Bảng tóm tắt để dán tại trại
| Ngày tuổi | Đo nước | Kiểm tra tôm | Quản lý |
|---|---|---|---|
| 1–10 | pH, nhiệt độ 2 lần/ngày; DO sáng | Hoạt động, ăn mồi | Cho ăn theo bảng, ít thay nước |
| 10–30 | + Kiềm, TAN 2 lần/tuần | Gan ruột 2–3 lần/tuần | Nhá, lợi khuẩn trộn ăn, xi phông nhẹ |
| 30–60 | + NO₂ 2–3 lần/tuần | Cân mẫu 7–10 ngày/lần | Khoáng, vi sinh đáy, xi phông hằng ngày |
| 60–90 | + DO ban đêm | Cân mẫu, FCR, tỷ lệ sống | Tăng oxy, cân nhắc tỉa thưa |
| 90–thu | Như trên | Kích cỡ, vỏ | Ngưng thuốc theo nhãn, chuẩn bị thu |

## Câu hỏi thường gặp
### Lịch này có dùng được cho ao đất không?
Có. Ao đất thường thả mật độ thấp hơn, thời gian nuôi dài hơn; xi phông được thay bằng quạt gom chất thải và vi sinh xử lý đáy. Các mốc kiểm tra gan ruột, cân mẫu, đo nước vẫn giữ nguyên.

### Bao lâu cân tôm một lần là hợp lý?
Từ khoảng ngày 30, cân mẫu 7–10 ngày/lần là đủ để điều chỉnh lượng ăn và ước sản lượng. Cân quá dày làm tôm sốc không cần thiết.

### Khi nào nên gọi kỹ thuật?
Khi tôm giảm ăn đột ngột, chết rải rác tăng dần, gan tụy teo nhạt, hoặc chỉ tiêu nước vượt ngưỡng mà xử lý không cải thiện. Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Nguồn tham khảo
- FAO. *Cultured Aquatic Species Information Programme – Penaeus vannamei*.
- QCVN 02-19:2014/BNNPTNT – Cơ sở nuôi tôm nước lợ.
- WOAH (2023). *Manual of Diagnostic Tests for Aquatic Animals* – các chương AHPND, WSSV, EHP.
`),
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'cac-benh-thuong-gap-tren-ca-tra-va-ca-ro-phi', topic: 'disease', daysAgo: 0, date: `${DAY}09:20:00+07:00`,
    title: L('Các bệnh thường gặp trên cá tra và cá rô phi: nhận biết sớm và phòng bệnh'),
    excerpt: L('Tổng hợp bệnh vi khuẩn, virus, ký sinh trùng hay gặp trên cá tra và cá rô phi nuôi ao: gan thận mủ, xuất huyết, liên cầu khuẩn, TiLV, trùng bánh xe, nấm thủy mi. Dấu hiệu, mùa bệnh và nguyên tắc phòng.'),
    body: L(
`Cá tra và cá rô phi là hai đối tượng nuôi nước ngọt chủ lực ở Đồng bằng sông Cửu Long. Phần lớn thiệt hại không đến từ một "bệnh lạ" mà từ vài bệnh quen thuộc, bùng phát khi **thời tiết chuyển mùa, mật độ cao, nước bẩn**. Nhận biết sớm và phòng đúng giúp giảm rất nhiều chi phí thuốc.

> Lưu ý: chẩn đoán chính xác cần mẫu cá gửi phòng xét nghiệm (nuôi cấy vi khuẩn, kháng sinh đồ, PCR, soi ký sinh trùng). Việc dùng kháng sinh phải có chẩn đoán và kê đơn của bác sĩ thú y – xem [dùng kháng sinh đúng luật trong nuôi thủy sản](/vi/blog/su-dung-khang-sinh-dung-luat-trong-nuoi-thuy-san).

## Bảng tổng hợp
| Bệnh | Tác nhân | Đối tượng | Mùa, điều kiện hay gặp | Dấu hiệu chính |
|---|---|---|---|---|
| Gan thận mủ | Vi khuẩn *Edwardsiella ictaluri* | Cá tra | Mùa lũ, nước lạnh hơn (khoảng 25–28 °C) | Gan, thận, tỳ có đốm trắng (mủ) 1–3 mm; cá bỏ ăn |
| Xuất huyết | *Aeromonas hydrophila* và Aeromonas di động | Cá tra, rô phi, nhiều loài | Chuyển mùa, nước ô nhiễm, cá xây xát | Đốm đỏ trên thân, gốc vây, hậu môn; bụng chướng |
| Liên cầu khuẩn | *Streptococcus agalactiae*, *S. iniae* | Cá rô phi | Nắng nóng, nước > 30 °C kéo dài | Bơi xoắn vặn, mắt lồi đục, xuất huyết |
| TiLV | Virus hồ cá rô phi (TiLV) | Cá rô phi | Cá giống, tháng đầu sau thả | Tróc vảy, loét da, mắt lồi, chết nhiều |
| Trùng bánh xe | *Trichodina* spp. | Cá giống các loài | Chuyển mùa, mật độ cao, nước bẩn | Nhiều nhớt, mang nhợt, cá cọ mình |
| Trùng quả dưa (đốm trắng) | *Ichthyophthirius multifiliis* | Cá nước ngọt | Nước mát, khoảng 15–25 °C | Đốm trắng nhỏ như hạt muối trên da, vây |
| Nấm thủy mi | *Saprolegnia*, *Achlya* | Trứng, cá giống, cá xây xát | Mùa lạnh, nhiệt độ thấp | Búi sợi trắng như bông trên vết thương |

## 1. Bệnh gan thận mủ trên cá tra
Bệnh do *Edwardsiella ictaluri*, thường bùng phát vào mùa lũ (tháng 7–11) khi nhiệt độ nước giảm. Cá bỏ ăn, bơi lờ đờ; mổ ra thấy **gan, thận, tỳ có nhiều đốm trắng** như mủ. Phòng bệnh: giống khỏe (có thể tiêm vắc-xin đã được cấp phép), giảm mật độ, thay nước, tăng sức đề kháng trước mùa lũ. Xem chi tiết [bệnh gan thận mủ trên cá tra](/vi/blog/benh-gan-than-mu-ca-tra-dau-hieu-cach-phong) và mục tra cứu [gan thận mủ](/vi/diseases/gan-than-mu-ca-tra).

## 2. Bệnh xuất huyết, đốm đỏ
Do nhóm *Aeromonas* di động, gặp trên nhiều loài cá. Bệnh thường là hậu quả của **môi trường xấu và cá bị xây xát** (vận chuyển, kéo lưới, san ao). Giữ nước sạch, hạn chế xây xát và sát trùng nước theo nhãn sau khi san cá là cách phòng hiệu quả. Xem [bệnh xuất huyết, đốm đỏ trên cá](/vi/blog/benh-xuat-huyet-dom-do-tren-ca-nguyen-nhan-cach-phong).

## 3. Bệnh liên cầu khuẩn trên cá rô phi
Bệnh gây thiệt hại lớn nhất trên rô phi nuôi thâm canh, nhất là **mùa nắng nóng**. Dấu hiệu dễ nhận: cá bơi xoay vòng, mất thăng bằng, mắt lồi đục. Phòng: giảm mật độ và lượng ăn khi nước nóng, tăng mực nước, giữ oxy ≥ 4 mg/L. Xem [bệnh liên cầu khuẩn trên cá rô phi](/vi/blog/benh-lien-cau-khuan-ca-ro-phi-nhan-biet-phong-benh).

## 4. Bệnh TiLV trên cá rô phi
Virus hồ cá rô phi (TiLV) được ghi nhận ở nhiều nước châu Á, châu Phi, Nam Mỹ; WOAH ghi nhận tỷ lệ chết từ 20% đến 90%. Chưa có thuốc đặc trị nên **chọn giống có nguồn gốc, xét nghiệm RT-PCR và cách ly cá mới** là biện pháp chính. Khi nghi ngờ, báo cán bộ thú y địa phương.

## 5. Ký sinh trùng và nấm
Trùng bánh xe, trùng quả dưa, sán lá mang và nấm thủy mi tấn công mạnh ở **cá giống và khi chuyển mùa**. Tắm cá giống bằng nước muối 2–3% trong 5–15 phút trước khi thả, giữ mật độ hợp lý và nước sạch giúp giảm đáng kể. Xem [ký sinh trùng trên cá: trùng bánh xe, sán lá mang](/vi/blog/ky-sinh-trung-tren-ca-trung-banh-xe-san-la-mang).

## Nguyên tắc phòng bệnh chung
1. **Giống:** mua ở cơ sở có giấy chứng nhận kiểm dịch; cách ly, theo dõi cá mới 1–2 tuần.
2. **Ao và nước:** cải tạo, bón vôi trước vụ; theo dõi oxy, pH, NH₃, NO₂ – xem [bảng ngưỡng an toàn môi trường](/vi/blog/bang-nguong-an-toan-moi-truong-ao-nuoi-tom-ca).
3. **Thức ăn:** không cho ăn dư; giảm ăn khi nước quá nóng hoặc quá lạnh; xem [cách tính lượng thức ăn cho cá](/vi/blog/cach-tinh-luong-thuc-an-cho-ca-nuoi-ao).
4. **Tăng sức đề kháng** trước mùa bệnh: vitamin C, đạm, lợi khuẩn theo nhãn (ví dụ **AMIN CARE** 3–5 ml/kg thức ăn, 3 lần/ngày).
5. **Sát trùng nước** theo nhãn khi chuyển mùa hoặc sau khi san cá (ví dụ **BEN BKC** 0,5–1 lít/1.000 m³ nước trong quá trình nuôi).
6. **Vớt cá chết** hằng ngày, tiêu hủy đúng cách; không vứt xuống kênh.
7. Khi cá chết bất thường: lấy mẫu gửi phòng xét nghiệm và báo cán bộ thú y trước khi dùng thuốc.

## Câu hỏi thường gặp
### Cá tra bỏ ăn mùa lũ có phải luôn là gan thận mủ?
Không. Cá bỏ ăn còn do sốc nhiệt độ, oxy thấp, ký sinh trùng hoặc xuất huyết. Cần mổ khám (gan, thận có đốm trắng hay không) và tốt nhất là gửi mẫu xét nghiệm.

### Có nên trộn kháng sinh phòng bệnh định kỳ?
Không. Trộn kháng sinh để phòng là sai nguyên tắc, gây kháng thuốc và nguy cơ tồn dư khi xuất khẩu. Phòng bệnh bằng giống tốt, môi trường tốt và tăng sức đề kháng.

### Muối ăn có tác dụng gì?
Tắm muối 2–3% giúp giảm ký sinh trùng ngoài da cho cá giống; muối hòa trong ao với nồng độ thấp còn giúp giảm độc tính NO₂ đối với cá. Liều cụ thể cần theo hướng dẫn kỹ thuật cho từng loài.

Cần hỗ trợ khi cá có dấu hiệu bệnh, hãy gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Nguồn tham khảo
- WOAH (2023). *Manual of Diagnostic Tests for Aquatic Animals*; WOAH Disease card: Tilapia lake virus.
- FAO. *Cultured Aquatic Species Information Programme*: Pangasius hypophthalmus, Oreochromis niloticus.
- Bùi Quang Tề (2006). *Bệnh của động vật thủy sản và cách phòng trị*. Viện Nghiên cứu Nuôi trồng Thủy sản I.
- Viện Nghiên cứu Nuôi trồng Thủy sản II – các tài liệu kỹ thuật về bệnh cá tra.
`),
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'su-dung-khang-sinh-dung-luat-trong-nuoi-thuy-san', topic: 'disease', daysAgo: 0, date: `${DAY}09:30:00+07:00`,
    title: L('Dùng kháng sinh đúng luật trong nuôi tôm, cá: kê đơn, thời gian ngưng thuốc, chất cấm'),
    excerpt: L('Khi nào được dùng kháng sinh, vì sao phải có chẩn đoán và kê đơn thú y, kháng sinh đồ là gì, thời gian ngưng thuốc và những chất tuyệt đối cấm trong nuôi trồng thủy sản.'),
    body: L(
`Kháng sinh là công cụ **điều trị bệnh do vi khuẩn**, không phải "thuốc bổ" hay thuốc phòng bệnh. Dùng sai không chỉ tốn tiền mà còn tạo vi khuẩn kháng thuốc, gây tồn dư làm lô hàng bị trả về và vi phạm pháp luật. Bài này tóm tắt những nguyên tắc người nuôi cần nắm.

> Bài viết mang tính phổ biến kiến thức, **không phải hướng dẫn điều trị**. Việc dùng kháng sinh cụ thể phải theo chẩn đoán và đơn của bác sĩ thú y, cán bộ thú y thủy sản.

## Kháng sinh không có tác dụng với bệnh nào?
- **Bệnh do virus**: đốm trắng (WSSV), đầu vàng (YHV), hoại tử cơ (IMNV), TiLV… Kháng sinh không diệt được virus.
- **Bệnh do ký sinh trùng, vi bào tử trùng**: EHP, trùng bánh xe, trùng quả dưa, gregarine.
- **Vấn đề môi trường, dinh dưỡng**: khí độc, thiếu oxy, mềm vỏ, cong thân, đục cơ do sốc.

Với các trường hợp trên, dùng kháng sinh chỉ làm hại thêm: tôm cá yếu đi, hệ vi sinh có lợi trong ao và trong ruột bị phá vỡ.

## Nguyên tắc 5 đúng khi buộc phải dùng
1. **Đúng bệnh:** có chẩn đoán xác định bệnh do vi khuẩn (mổ khám, nuôi cấy, PCR).
2. **Đúng thuốc:** chọn theo **kháng sinh đồ** – xét nghiệm cho biết vi khuẩn trong ao còn nhạy với loại kháng sinh nào. Chỉ dùng thuốc thú y thủy sản **được phép lưu hành tại Việt Nam**, có nhãn tiếng Việt, số đăng ký.
3. **Đúng liều:** theo đơn của bác sĩ thú y, tính đúng sinh khối tôm cá (không tính theo thể tích nước).
4. **Đúng liệu trình:** đủ số ngày điều trị; ngưng giữa chừng là nguyên nhân hàng đầu tạo vi khuẩn kháng thuốc.
5. **Đúng thời gian ngưng thuốc:** ngừng dùng trước khi thu hoạch đủ số ngày ghi trên nhãn thuốc, để không còn tồn dư.

## Cơ sở pháp lý cần biết
- **Luật Thú y 2015**: thuốc thú y (gồm thuốc dùng cho thủy sản) phải có trong danh mục được phép lưu hành; kháng sinh dùng theo đơn của người có chứng chỉ hành nghề thú y.
- **Luật Thủy sản 2017**: cơ sở nuôi phải bảo đảm an toàn thực phẩm, ghi chép việc sử dụng thức ăn, thuốc, hóa chất.
- **Danh mục hóa chất, kháng sinh cấm** trong nuôi trồng thủy sản do Bộ Nông nghiệp và Phát triển nông thôn (nay là Bộ Nông nghiệp và Môi trường) ban hành và cập nhật – người nuôi cần hỏi cơ quan thú y, khuyến nông địa phương bản hiện hành.
- Nước nhập khẩu (EU, Mỹ, Nhật, Hàn Quốc, Trung Quốc…) có giới hạn tồn dư riêng, thường chặt hơn trong nước; tôm cá nuôi để xuất khẩu phải đáp ứng yêu cầu của thị trường đó.

## Những chất tuyệt đối không dùng
Các chất dưới đây bị cấm rộng rãi trong nuôi trồng thủy sản ở Việt Nam và các thị trường xuất khẩu chính; phát hiện tồn dư là lô hàng bị trả về, cơ sở bị xử phạt:
- **Chloramphenicol**.
- **Nhóm nitrofuran** (furazolidone, nitrofurazone, nitrofurantoin, furaltadone).
- **Malachite green** (xanh malachite) và **crystal violet** (tím tinh thể, gentian violet).
- **Nhóm nitroimidazole** (metronidazole, dimetridazole, ronidazole).

Ngoài ra, nhiều kháng sinh khác bị hạn chế hoặc có giới hạn tồn dư rất thấp tại thị trường nhập khẩu. Trước khi dùng, hỏi rõ bác sĩ thú y và doanh nghiệp thu mua.

## Kháng sinh đồ là gì, vì sao cần?
Kháng sinh đồ là xét nghiệm nuôi cấy vi khuẩn từ mẫu bệnh rồi thử với nhiều loại kháng sinh để xem loại nào còn ức chế được. Ở nhiều vùng nuôi, vi khuẩn *Vibrio* trên tôm và *Aeromonas*, *Edwardsiella* trên cá đã kháng một số kháng sinh thông dụng; dùng "theo kinh nghiệm" dễ mất tiền mà bệnh không giảm. Các phòng xét nghiệm của chi cục chăn nuôi – thú y, viện, trường đại học có nhận làm kháng sinh đồ.

## Thay kháng sinh bằng gì trong phòng bệnh?
Phòng bệnh không dựa vào thuốc mà dựa vào **quản lý**:
- Giống sạch bệnh, xét nghiệm PCR; vắc-xin cho cá (ví dụ vắc-xin phòng gan thận mủ cá tra, liên cầu khuẩn cá rô phi đã được cấp phép).
- Nước và đáy sạch: ao lắng, sát trùng nước theo nhãn, vi sinh xử lý đáy, không cho ăn dư.
- Tăng sức đề kháng: lợi khuẩn, enzyme, acid hữu cơ, vitamin, khoáng trộn thức ăn theo nhãn.
- An toàn sinh học: rào chắn, dụng cụ riêng cho từng ao, xử lý nước thải.

> Lưu ý khi dùng chung: một số chế phẩm lợi khuẩn ghi rõ trên nhãn **không dùng chung với acid hữu cơ và kháng sinh** (ví dụ **BIOTIC 99**). Nếu đang điều trị kháng sinh theo đơn, hãy hỏi bác sĩ thú y thời điểm dùng lại lợi khuẩn.

## Câu hỏi thường gặp
### Mua kháng sinh ở đại lý có cần đơn không?
Theo Luật Thú y, kháng sinh là thuốc phải dùng theo đơn của người có chứng chỉ hành nghề thú y. Người nuôi nên yêu cầu chẩn đoán và đơn thuốc, giữ lại đơn, hóa đơn và ghi vào nhật ký ao nuôi.

### Tôm có dấu hiệu phân trắng có nên trộn kháng sinh ngay?
Không nên. Phân trắng là hội chứng do nhiều nguyên nhân (Vibrio, gregarine, EHP, môi trường). Cần kiểm tra nguyên nhân trước; nhiều trường hợp cải thiện khi giảm ăn, làm sạch đáy và dùng lợi khuẩn, acid hữu cơ theo nhãn.

### Thời gian ngưng thuốc tính thế nào?
Tính từ ngày cho ăn liều thuốc cuối cùng đến ngày thu hoạch, theo số ngày ghi trên nhãn thuốc hoặc đơn thú y. Không rút ngắn dù giá tôm cá đang tốt.

Cần tư vấn chương trình phòng bệnh không phụ thuộc kháng sinh, hãy gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Nguồn tham khảo
- Luật Thú y số 79/2015/QH13; Luật Thủy sản số 18/2017/QH14.
- FAO (2019). *Aquaculture development 8: Recommendations for prudent and responsible use of veterinary medicines in aquaculture*. FAO Technical Guidelines for Responsible Fisheries No. 5, Suppl. 8.
- WOAH. *Aquatic Animal Health Code* – chương về sử dụng có trách nhiệm chất kháng khuẩn trong động vật thủy sản.
`),
  },
];
