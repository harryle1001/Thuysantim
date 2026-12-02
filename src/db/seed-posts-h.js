'use strict';
/**
 * Batch H (29/11/2026): six Vietnamese guides on shrimp health and water quality:
 * nitrite (NO2-), Vibrio, EHP, white spot (WSSV) biosecurity, PCR testing of seed, muscle necrosis (cong thân, đục cơ).
 * Same conventions as seed-posts-a..g.js (see src/services/article.js):
 *   ## headings -> table of contents, "## Câu hỏi thường gặp" -> FAQ + FAQPage schema,
 *   **PRODUCT NAME** (exact name before "—" in src/db/catalog-tim.json) -> automatic product link.
 * Doses are quoted only from the product labels (catalog-tim.json); otherwise the text defers to the label.
 * Vietnamese only: en/zh fall back to vi. Covers and inline photos are real Pexels photos (scripts/covers/map.js, CREDITS.md).
 */
const L = (vi, en, zh) => ({ vi, en, zh });
const DAY = '2026-11-29T';

module.exports = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'khi-doc-no2-trong-ao-nuoi-tom', topic: 'technique', daysAgo: 0, date: `${DAY}08:00:00+07:00`,
    title: L('Khí độc NO2 trong ao nuôi tôm: nguyên nhân và cách giảm'),
    excerpt: L('Khí độc NO2 (nitrite) trong ao tôm tăng do dư đạm, thiếu oxy, vi khuẩn nitrat hóa yếu. Ngưỡng tham khảo, cách đo, các bước giảm NO2 và phòng tái phát.'),
    body: L(
`NO2 trong ao nuôi tôm (nitrite, NO₂⁻) là sản phẩm trung gian của quá trình chuyển hóa đạm: NH₃/NH₄⁺ từ thức ăn thừa, phân tôm được vi khuẩn oxy hóa thành NO₂⁻, rồi tiếp tục thành NO₃⁻ ít độc. Khi bước thứ hai chạy chậm hơn bước thứ nhất, NO₂⁻ tích tụ. Muốn giảm NO2 bền vững, bà con cần giảm lượng đạm đưa vào ao, giữ oxy hòa tan (DO) cao và để hệ vi khuẩn nitrat hóa hoạt động ổn định; thay nước chỉ là biện pháp tạm thời.

Bài này giải thích vì sao NO2 tăng, ngưỡng tham khảo theo độ mặn, cách đo đúng và các bước xử lý theo thứ tự ưu tiên.

## NO2 hình thành trong ao như thế nào?
Chu trình đạm trong ao tôm diễn ra theo ba bước chính:

1. **Amon hóa:** protein trong thức ăn thừa, phân, xác tảo bị phân hủy thành NH₃/NH₄⁺ (tổng amoniac, TAN).
2. **Nitrit hóa:** nhóm vi khuẩn oxy hóa amoniac (ví dụ *Nitrosomonas*) chuyển NH₄⁺ thành NO₂⁻.
3. **Nitrat hóa:** nhóm vi khuẩn oxy hóa nitrit (ví dụ *Nitrobacter*, *Nitrospira*) chuyển NO₂⁻ thành NO₃⁻.

Vi khuẩn nitrat hóa sinh trưởng chậm, cần nhiều oxy và độ kiềm. Ao mới, ao bạt vừa vệ sinh, ao vừa dùng hóa chất sát trùng thường chưa có đủ quần thể vi khuẩn này nên NO₂⁻ dễ tăng, nhất là từ khoảng giữa vụ khi lượng ăn lớn.

## Vì sao NO2 độc với tôm?
NO₂⁻ được tôm hấp thu qua mang. Trong máu, nitrit làm hemocyanin (sắc tố vận chuyển oxy của tôm) giảm khả năng mang oxy. Hậu quả là tôm thiếu oxy dù nước vẫn có oxy, dễ bị stress, giảm ăn, chậm lớn, mang chuyển màu và dễ nhiễm bệnh thứ phát. Khi NO2 cao kéo dài, tôm có thể chết rải rác, đặc biệt vào lúc rạng sáng khi DO thấp nhất.

Độ độc của nitrit phụ thuộc mạnh vào **độ mặn**: ion clorua (Cl⁻) trong nước cạnh tranh với NO₂⁻ ở mang, nên cùng một nồng độ NO₂⁻, ao độ mặn thấp nguy hiểm hơn ao độ mặn cao.

## Ngưỡng NO2 tham khảo
| Điều kiện ao | Mức mục tiêu | Ghi chú |
|---|---|---|
| Độ mặn từ khoảng 10‰ trở lên | dưới 1 mg/L | Theo dõi xu hướng tăng, không đợi vượt ngưỡng mới xử lý |
| Độ mặn thấp (dưới khoảng 10‰) | dưới 0,5 mg/L | Clorua thấp, tôm nhạy với nitrit hơn |
| Mọi ao | NO₂⁻ tăng liên tục 2–3 lần đo | Dấu hiệu hệ vi sinh mất cân bằng, cần xử lý sớm |

Đây là mức tham khảo phổ biến trong nuôi tôm thẻ, không phải tiêu chuẩn tuyệt đối. Bà con nên so với số liệu của chính ao mình qua nhật ký.

## Nguyên nhân làm NO2 tăng
- **Cho ăn dư:** thức ăn thừa là nguồn đạm lớn nhất. Xem [cách đọc nhá sàng ăn và điều chỉnh lượng ăn](/vi/blog/cach-doc-nha-sang-an-dieu-chinh-luong-an-tom-the).
- **Thiếu oxy, nhất là ở đáy:** vi khuẩn nitrat hóa cần DO cao; vùng đáy yếm khí còn sinh thêm H₂S.
- **Độ kiềm thấp:** quá trình nitrat hóa tiêu tốn kiềm; kiềm thấp làm vi khuẩn hoạt động kém và pH dao động.
- **Dùng hóa chất sát trùng, diệt khuẩn trong ao đang nuôi:** làm giảm cả vi khuẩn có lợi.
- **Tảo tàn đột ngột, mưa lớn:** lượng hữu cơ tăng nhanh trong khi tảo hấp thu đạm giảm.
- **Đáy ao bẩn, xi phông không đều:** bùn và chất thải tích tụ ở vùng xoáy giữa ao.

## Cách đo NO2 đúng
1. Dùng bộ test NO₂⁻ (thường theo phương pháp tạo màu) còn hạn, bảo quản đúng cách.
2. Lấy mẫu ở tầng giữa, cách bờ và xa quạt, cùng khung giờ mỗi lần đo.
3. Đọc màu trong ánh sáng tự nhiên, đúng thời gian chờ ghi trên hướng dẫn bộ test.
4. Phân biệt đơn vị: một số bộ test đọc theo NO₂⁻, số khác theo NO₂-N; hai đơn vị này không bằng nhau.
5. Ghi kết quả cùng pH, độ kiềm, TAN, DO vào nhật ký để thấy xu hướng.

Chi tiết cách dùng bộ test xem tại [cách đo chỉ tiêu nước ao tôm bằng test kit](/vi/blog/cach-do-chi-tieu-nuoc-ao-tom-bang-test-kit).

## Các bước xử lý khi NO2 cao
1. **Giảm hoặc ngưng một cữ ăn** trong ngày phát hiện NO2 cao, sau đó cho ăn theo sàng. Đây là bước có hiệu quả nhất vì cắt nguồn đạm.
2. **Tăng oxy:** chạy thêm quạt nước, máy thổi khí, ưu tiên ban đêm và rạng sáng. DO nên duy trì từ 5 mg/L trở lên.
3. **Kiểm tra và nâng độ kiềm** nếu thấp, đưa về khoảng 120–180 mg CaCO₃/L để vi khuẩn nitrat hóa làm việc. Có thể dùng khoáng tạt ao như **MIX 79**: theo nhãn, khi cần tăng độ kiềm dùng 5 kg/1.500 m³ nước, liên tục 2 ngày, tạt vào chiều tối.
4. **Xi phông đáy** (ao bạt) hoặc gom chất thải ở vùng giữa ao để giảm lượng hữu cơ đang phân hủy.
5. **Thay một phần nước** đã xử lý, có độ mặn và nhiệt độ gần với nước ao để tránh sốc. Thay nước làm giảm nhanh nồng độ nhưng không giải quyết nguyên nhân.
6. **Bổ sung vi sinh xử lý nước, đáy** để tăng tốc phân hủy hữu cơ và ổn định hệ vi sinh, ví dụ **CLEAR 12H** (ủ với đường, sục khí 12–24 giờ; ao đất 10–15 lít/1.000 m³, ao bạt 15–20 lít/1.000 m³ theo nhãn). Lưu ý: không dùng vi sinh cùng lúc với hóa chất sát trùng.
7. **Theo dõi lại** NO2 sau 24–48 giờ. Nếu không giảm, xem lại lượng ăn, DO và đáy ao.

Với ao độ mặn thấp, một số kỹ thuật viên tăng nhẹ clorua trong nước để giảm độc tính của nitrit. Việc này cần tính toán theo kết quả phân tích nước và độ mặn mục tiêu; bà con nên hỏi kỹ thuật trước khi làm.

### Yucca có giảm được NO2 không?
Chế phẩm yucca chủ yếu giúp hấp thu NH₃, không trực tiếp xử lý NO₂⁻. Tuy nhiên giảm NH₃ sớm cũng giảm lượng nguyên liệu cho NO₂⁻ hình thành về sau. Ví dụ **VH-YUCCA C** theo nhãn: định kỳ 1 lít/4.000–6.000 m³, khi khí độc cao 1 lít/3.000–4.000 m³. Xem thêm [yucca trong nuôi tôm](/vi/blog/yucca-trong-nuoi-tom-tac-dung-cach-dung).

## Phòng NO2 tăng trong suốt vụ
| Việc cần làm | Mục đích |
|---|---|
| Cho ăn theo sàng, chia nhiều cữ | Giảm thức ăn thừa |
| Duy trì DO ≥ 5 mg/L cả ngày đêm | Vi khuẩn nitrat hóa cần oxy |
| Giữ kiềm 120–180 mg CaCO₃/L | Ổn định pH, đủ kiềm cho nitrat hóa |
| Xi phông, gom chất thải định kỳ | Giảm hữu cơ ở đáy |
| Dùng vi sinh đều đặn, tránh lạm dụng hóa chất | Giữ hệ vi sinh ổn định |
| Đo NO2 ít nhất 2–3 lần/tuần từ giữa vụ | Phát hiện xu hướng sớm |

Khí độc thường đi kèm nhau; nên đọc thêm [khí độc H₂S ở đáy ao tôm](/vi/blog/khi-doc-h2s-day-ao-nuoi-tom-nhan-biet-xu-ly) và trang bệnh [khí độc NH₃, NO₂](/vi/diseases/khi-doc-nh3-no2).

## Sai lầm thường gặp khi xử lý NO2
1. **Chỉ thay nước mà không giảm ăn.** NO2 giảm vài giờ rồi tăng lại vì nguồn đạm vẫn còn.
2. **Đánh hóa chất diệt khuẩn khi thấy NO2 cao.** Vi khuẩn nitrat hóa bị ảnh hưởng, ao càng khó tự xử lý nitrit.
3. **Dùng vi sinh khi thiếu oxy.** Vi khuẩn có lợi cần oxy; tạt vi sinh lúc đêm, quạt chạy ít sẽ kém hiệu quả.
4. **Bỏ qua độ kiềm.** Nitrat hóa tiêu tốn kiềm; kiềm thấp kéo dài thì quá trình chuyển NO₂⁻ thành NO₃⁻ chậm lại.
5. **Đo không đều.** Mỗi lần đo một giờ, một vị trí khác nhau khiến khó thấy xu hướng.
6. **Nhầm đơn vị bộ test.** NO₂⁻ và NO₂-N khác nhau khoảng 3,3 lần; đọc nhầm sẽ đánh giá sai mức độ.

### Liên hệ giữa NH3, NO2 và H2S
| Khí độc | Hình thành khi | Ưu tiên xử lý |
|---|---|---|
| NH₃ | Dư đạm, pH và nhiệt độ cao | Giảm ăn, hấp thu NH₃, ổn định pH |
| NO₂⁻ | Nitrat hóa chậm, thiếu oxy, kiềm thấp | Giảm ăn, tăng oxy, giữ kiềm, vi sinh |
| H₂S | Đáy yếm khí, bùn đen | Xi phông, oxy đáy, vi sinh xử lý đáy |

Ba loại khí độc thường xuất hiện cùng nhau trong ao dư hữu cơ, nên xử lý gốc vẫn là kiểm soát thức ăn, oxy và đáy ao.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### NO2 trong ao tôm bao nhiêu là nguy hiểm?
Mức tham khảo là dưới 1 mg/L với ao độ mặn từ khoảng 10‰ trở lên và dưới 0,5 mg/L với ao độ mặn thấp. Quan trọng hơn con số là xu hướng: NO2 tăng liên tục qua nhiều lần đo thì cần xử lý ngay.

### Vì sao ao độ mặn thấp dễ bị ngộ độc NO2 hơn?
Vì nước ít ion clorua. Clorua cạnh tranh với nitrit khi đi qua mang tôm, nên khi clorua thấp, tôm hấp thu nitrit nhiều hơn.

### Thay nước có giảm được NO2 không?
Có, thay nước làm giảm nồng độ ngay nhưng NO2 sẽ tăng lại nếu vẫn cho ăn dư, thiếu oxy hoặc hệ vi sinh chưa ổn định. Cần kết hợp giảm ăn, tăng oxy và xử lý đáy.

### Dùng vi sinh bao lâu thì NO2 giảm?
Tùy tình trạng ao, nhiệt độ và oxy. Vi khuẩn cần thời gian để tăng sinh, vì vậy nên dùng vi sinh đều đặn theo nhãn từ đầu vụ thay vì chỉ dùng khi NO2 đã cao.

### Có nên dùng hóa chất diệt khuẩn khi NO2 cao?
Không nên. Hóa chất sát trùng làm giảm cả vi khuẩn nitrat hóa có lợi, có thể khiến NO2 tăng thêm sau đó.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'kiem-soat-vibrio-trong-ao-nuoi-tom', topic: 'disease', daysAgo: 0, date: `${DAY}08:10:00+07:00`,
    title: L('Kiểm soát Vibrio trong ao nuôi tôm: đếm khuẩn và cách giảm'),
    excerpt: L('Vibrio trong ao nuôi tôm tăng khi dư hữu cơ, đáy bẩn, môi trường dao động. Cách đếm khuẩn trên đĩa TCBS, đọc khuẩn lạc vàng, xanh và các bước giảm Vibrio.'),
    body: L(
`Vibrio là nhóm vi khuẩn luôn có sẵn trong nước lợ, mặn và trong ao nuôi tôm. Phần lớn chúng không gây bệnh khi mật độ thấp, nhưng khi ao dư hữu cơ, đáy bẩn và tôm bị stress, một số loài như *Vibrio parahaemolyticus*, *V. harveyi* có thể tăng nhanh và gây bệnh. Kiểm soát Vibrio vì vậy không phải là "diệt sạch" mà là **giữ mật độ thấp và ổn định** bằng quản lý đáy, thức ăn và hệ vi sinh có lợi.

## Vibrio gây hại cho tôm như thế nào?
- **Hoại tử gan tụy cấp (AHPND, trước đây gọi là EMS):** do một số chủng *V. parahaemolyticus* (và vài loài Vibrio khác) mang gen độc tố PirA/PirB. Xem [trang bệnh AHPND](/vi/diseases/hoai-tu-gan-tuy-cap-ahpnd) và bài [bệnh gan tụy trên tôm thẻ](/vi/blog/benh-gan-tuy-tren-tom-the-dau-hieu-nguyen-nhan-phong-ngua).
- **Bệnh phát sáng:** thường liên quan *V. harveyi*, gặp nhiều ở trại giống và ao nuôi giai đoạn tôm nhỏ.
- **Nhiễm khuẩn thứ phát:** đốm đen, hoại tử phụ bộ, đường ruột, khi tôm đã yếu vì môi trường xấu.

Vibrio thường đi kèm các vấn đề khác, nên tăng Vibrio là tín hiệu cho thấy môi trường ao đang có vấn đề.

## Cách đếm Vibrio trên đĩa TCBS
Đĩa thạch TCBS (thiosulfate citrate bile salts sucrose) là môi trường chọn lọc cho Vibrio, được nhiều trại và đại lý dùng để theo dõi định kỳ.

1. Lấy mẫu nước ở tầng giữa, cùng vị trí, cùng giờ mỗi lần (thường buổi sáng). Có thể lấy thêm mẫu bùn đáy, gan tụy hoặc ruột tôm khi cần.
2. Pha loãng mẫu theo hướng dẫn phòng xét nghiệm, cấy một thể tích xác định lên đĩa.
3. Ủ ở nhiệt độ phòng thí nghiệm theo quy trình, thường đọc sau 18–24 giờ.
4. Đếm số khuẩn lạc, nhân với hệ số pha loãng để ra CFU/mL (nước) hoặc CFU/g (mẫu tôm, bùn).

### Khuẩn lạc vàng và khuẩn lạc xanh khác nhau thế nào?
| Màu khuẩn lạc | Đặc điểm | Ý nghĩa tham khảo |
|---|---|---|
| Vàng | Vibrio lên men đường sucrose (ví dụ *V. alginolyticus*) | Thường gặp, theo dõi tổng số |
| Xanh lục | Vibrio không lên men sucrose (nhóm có *V. parahaemolyticus*, *V. vulnificus*) | Cần chú ý hơn khi tỷ lệ xanh tăng |
| Phát sáng trong tối | Thường liên quan *V. harveyi* | Cảnh báo bệnh phát sáng |

Màu khuẩn lạc chỉ giúp sàng lọc, **không xác định được chủng có độc lực**. Muốn biết tôm có nhiễm chủng gây AHPND hay không phải xét nghiệm PCR. Mức mật độ "chấp nhận được" cũng khác nhau giữa các tài liệu và vùng nuôi; điều quan trọng là theo dõi xu hướng trong cùng một ao.

## Nguyên nhân làm Vibrio tăng
- Thức ăn thừa, xác tảo, phân tôm tích tụ ở đáy: nguồn dinh dưỡng cho Vibrio.
- Tảo tàn, nước đục, đáy đen có mùi.
- Độ mặn cao, nhiệt độ cao (Vibrio phát triển mạnh khi nước ấm).
- pH, độ kiềm dao động lớn, tôm stress.
- Lạm dụng hóa chất sát trùng làm mất vi khuẩn có lợi, sau đó Vibrio phục hồi nhanh hơn.
- Tôm chết không được vớt bỏ.

## Các bước giảm Vibrio trong ao đang nuôi
1. **Giảm hữu cơ đầu vào:** cho ăn theo sàng, giảm ăn khi thời tiết xấu hoặc tôm yếu.
2. **Làm sạch đáy:** xi phông thường xuyên với ao bạt; ao đất gom chất thải về khu vực giữa ao và hút bỏ nếu có thể. Xem [quản lý đáy ao bạt](/vi/blog/quan-ly-day-ao-bat-nuoi-tom-the-xi-phong-quat-nuoc).
3. **Tăng oxy:** đáy đủ oxy giúp phân hủy hữu cơ triệt để, hạn chế vùng yếm khí.
4. **Dùng vi sinh xử lý nước, đáy đều đặn:** vi khuẩn có lợi (thường là *Bacillus*) cạnh tranh dinh dưỡng và không gian với Vibrio. Ví dụ **ROVAZYME** theo nhãn 454 g/3.000 m³ nước, định kỳ 5 ngày/lần, dùng sáng sớm hoặc chiều mát.
5. **Sát trùng nước khi cần, có kiểm soát:** khi mật độ Vibrio tăng cao hoặc có dấu hiệu phát sáng, có thể sát trùng nguồn nước bằng sản phẩm phù hợp, ví dụ **BEN BKC** (nhãn ghi hỗ trợ sát khuẩn gây phát sáng; trong quá trình nuôi dùng 0,5–1 lít/1.000 m³ nước). Sau khi sát trùng 2–3 ngày mới bổ sung lại vi sinh.
6. **Hỗ trợ đường ruột tôm:** trộn lợi khuẩn vào thức ăn giúp hệ vi sinh đường ruột ổn định, ví dụ **BIOTIC 99** theo nhãn 3 ml/kg thức ăn hằng ngày.
7. **Đếm lại Vibrio** sau 3–5 ngày để đánh giá.

## Phòng Vibrio ngay từ khâu chuẩn bị ao
- Cải tạo đáy, loại bỏ bùn đen trước vụ: [cải tạo ao sau thu hoạch](/vi/blog/cai-tao-ao-sau-thu-hoach-nuoi-tom).
- Xử lý nước cấp qua ao lắng, lọc, sát trùng, rồi gây màu và cấy vi sinh trước khi thả giống: [xử lý nước trước khi thả giống](/vi/blog/xu-ly-nuoc-truoc-khi-tha-giong-tom).
- Chọn tôm giống đã xét nghiệm PCR âm tính với AHPND: [xét nghiệm PCR tôm giống](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).
- Duy trì màu nước ổn định, tránh tảo tàn đột ngột.

## Lịch theo dõi Vibrio tham khảo
| Giai đoạn | Việc cần làm |
|---|---|
| Trước khi thả giống | Đếm Vibrio nước ao sau khi xử lý, gây màu |
| Tháng đầu | Đếm định kỳ hằng tuần; tôm nhỏ nhạy cảm với AHPND |
| Giữa và cuối vụ | Đếm định kỳ, thêm mẫu bùn đáy khi đáy bẩn |
| Sau mưa lớn, tảo tàn, tôm giảm ăn | Đếm ngay, kết hợp đo NH₃, NO₂⁻, H₂S |

## Sai lầm thường gặp
1. **Diệt khuẩn liên tục.** Hóa chất làm giảm cả vi khuẩn có lợi; khi hết tác dụng, Vibrio thường phục hồi nhanh hơn.
2. **Chỉ nhìn tổng số khuẩn.** Cần theo dõi cả tỷ lệ khuẩn lạc xanh và dấu hiệu phát sáng.
3. **Bổ sung đường, mật rỉ quá nhiều.** Nguồn carbon dư có thể làm vi khuẩn tăng mạnh, tiêu tốn oxy; cần tính toán theo lượng thức ăn và tình trạng ao.
4. **Không vớt tôm chết.** Xác tôm là nơi Vibrio phát triển và lây lan.
5. **Lấy mẫu không đồng nhất.** Mỗi lần một vị trí, một giờ khác nhau khiến kết quả khó so sánh.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Ao có Vibrio thì tôm có chắc chắn bị bệnh không?
Không. Vibrio có mặt trong hầu hết ao nuôi tôm. Rủi ro tăng khi mật độ cao, tỷ lệ khuẩn lạc xanh tăng và tôm đang yếu vì môi trường xấu.

### Đĩa TCBS có phát hiện được bệnh AHPND không?
Không. TCBS chỉ đếm và sàng lọc nhóm Vibrio. Để biết tôm có nhiễm chủng gây AHPND cần xét nghiệm PCR tại phòng xét nghiệm.

### Bao lâu nên đếm Vibrio một lần?
Nhiều hộ đếm định kỳ hằng tuần và đếm thêm khi thời tiết thay đổi, tôm giảm ăn hoặc có tôm chết. Giữ cách lấy mẫu giống nhau để so sánh được.

### Có nên dùng kháng sinh để giảm Vibrio trong nước?
Không nên dùng kháng sinh để xử lý nước. Kháng sinh chỉ dùng khi có chẩn đoán và theo chỉ định của cán bộ thú y, tuân thủ thời gian ngưng thuốc trước thu hoạch.

### Vi sinh và hóa chất sát trùng có dùng chung được không?
Không nên dùng cùng lúc vì hóa chất sẽ làm giảm vi sinh. Thường sau khi sát trùng 2–3 ngày mới cấy lại vi sinh, theo hướng dẫn trên nhãn sản phẩm.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'benh-ehp-vi-bao-tu-trung-tren-tom-the', topic: 'disease', daysAgo: 0, date: `${DAY}08:20:00+07:00`,
    title: L('Bệnh EHP (vi bào tử trùng) trên tôm thẻ: dấu hiệu, cách phòng'),
    excerpt: L('Bệnh EHP do vi bào tử trùng ký sinh gan tụy làm tôm thẻ chậm lớn, lệch cỡ. Dấu hiệu, xét nghiệm PCR, vì sao khó trị và các bước phòng EHP từ khâu cải tạo ao.'),
    body: L(
`Bệnh EHP trên tôm thẻ chân trắng do vi bào tử trùng *Enterocytozoon hepatopenaei* gây ra. Tác nhân ký sinh trong tế bào ống gan tụy, làm tôm hấp thu dinh dưỡng kém nên **chậm lớn, lớn không đều**, dù vẫn ăn và tỷ lệ chết thường không cao. Hiện chưa có thuốc được công nhận điều trị EHP trong ao nuôi, vì vậy cách hiệu quả nhất là phòng: chọn giống PCR âm tính, cải tạo ao kỹ để diệt bào tử và quản lý tốt môi trường, thức ăn.

## EHP là gì?
EHP (Enterocytozoon hepatopenaei) là một loài vi bào tử trùng (microsporidia), sinh vật đơn bào ký sinh nội bào bắt buộc. Bào tử EHP rất nhỏ, có vỏ dày nên tồn tại lâu trong bùn đáy và chịu được nhiều loại hóa chất sát trùng ở liều thông thường. EHP được ghi nhận ở nhiều nước nuôi tôm châu Á, trong đó có Việt Nam.

Đọc thêm phần mô tả bệnh tại [trang bệnh vi bào tử trùng EHP](/vi/diseases/vi-bao-tu-trung-ehp).

## Dấu hiệu tôm nhiễm EHP
- Tôm **chậm lớn rõ rệt** so với tuổi, tốc độ tăng trọng ngày (ADG) thấp.
- **Lệch cỡ** nhiều trong cùng một ao; khi chài thấy tôm lớn, tôm nhỏ lẫn lộn.
- Tôm vẫn ăn nhưng **FCR tăng** vì thức ăn không chuyển thành tăng trọng.
- Gan tụy có thể nhạt màu, teo nhỏ hoặc mềm; một số ao kèm hiện tượng phân trắng.
- Tỷ lệ chết thường thấp, nên bệnh dễ bị bỏ qua cho đến khi tôm "không chịu lớn".

Các dấu hiệu này **không đặc trưng**: thiếu thức ăn, môi trường xấu, bệnh gan tụy khác cũng làm tôm chậm lớn. Xem [tôm chậm lớn, lớn không đều: 8 nguyên nhân](/vi/blog/tom-cham-lon-lon-khong-deu-8-nguyen-nhan-cach-khac-phuc).

## Chẩn đoán: cần xét nghiệm
| Phương pháp | Mẫu | Ghi chú |
|---|---|---|
| PCR (thường hoặc real-time) | Gan tụy tôm, tôm giống, phân tôm | Phương pháp phổ biến, độ nhạy cao |
| Mô bệnh học | Gan tụy cố định | Thấy bào tử trong tế bào ống gan tụy |
| Nhuộm, soi kính hiển vi | Gan tụy, phân | Cần người có kinh nghiệm, độ nhạy thấp hơn PCR |

Khi nghi EHP, bà con nên lấy mẫu tôm (cả con lớn, con nhỏ) gửi phòng xét nghiệm để có kết quả PCR. Nên xét nghiệm cả tôm giống trước khi thả, xem [xét nghiệm PCR tôm giống: xét bệnh gì](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).

## EHP lây truyền như thế nào?
1. **Từ tôm giống:** tôm bố mẹ hoặc thức ăn tươi sống cho tôm bố mẹ nhiễm EHP có thể truyền bệnh sang tôm giống.
2. **Trong ao:** tôm ăn phân, ăn xác tôm nhiễm bệnh; bào tử thải ra theo phân tích tụ ở đáy và lây cho tôm khác.
3. **Từ ao cũ:** bào tử tồn tại trong bùn đáy nếu không cải tạo kỹ.
4. **Qua dụng cụ, nước:** chài, vợt, ống xi phông dùng chung giữa các ao.

## Các bước phòng EHP
1. **Chọn giống PCR âm tính EHP** tại trại có quản lý tôm bố mẹ tốt; lấy mẫu kiểm tra độc lập khi có thể.
2. **Cải tạo ao triệt để:** nạo vét bùn, phơi đáy. Đối với ao đất, nhiều khuyến cáo dùng vôi sống (CaO) liều cao rải lên đáy ẩm rồi cày xới để nâng pH đất rất cao, giúp bất hoạt bào tử; liều cụ thể tham khảo khuyến cáo của cơ quan chuyên môn và kỹ thuật viên. Ao bạt cần cọ rửa, loại hết bùn bám ở mối nối và hố xi phông.
3. **Xử lý nước cấp** qua ao lắng, lọc kỹ, sát trùng trước khi thả giống.
4. **Siphon và gom chất thải thường xuyên** để giảm lượng phân tôm chứa bào tử ở đáy.
5. **Vớt bỏ tôm chết, tôm yếu** để hạn chế tôm ăn xác lẫn nhau.
6. **Không dùng chung dụng cụ** giữa các ao; rửa, sát trùng sau mỗi lần dùng.
7. **Cho ăn đúng lượng** và hỗ trợ đường ruột, gan tụy để tôm tiêu hóa tốt. Có thể bổ sung men tiêu hóa hoặc acid hữu cơ vào thức ăn như **DAVI CID LIQUID** (theo nhãn trộn 3 ml/kg thức ăn hằng ngày) hoặc chất bổ gan như **LIVER - MAX** (trộn 10 ml/kg thức ăn). Các sản phẩm này chỉ hỗ trợ tiêu hóa, gan tụy; **không điều trị EHP**.

## Ao đã nhiễm EHP thì làm gì?
- Đánh giá lại mật độ và kích cỡ bằng chài, cân mẫu; ước lại sinh khối để cho ăn đúng, tránh dư ăn. Xem [ước lượng tỷ lệ sống và sản lượng tôm](/vi/blog/uoc-luong-ty-le-song-san-luong-tom).
- Giữ môi trường ổn định, oxy đầy đủ để tôm không bị bệnh khác chồng lên.
- Cân nhắc thu tỉa hoặc thu hoạch sớm nếu tôm gần như không tăng trọng, chi phí thức ăn cao.
- Sau thu hoạch, cải tạo ao thật kỹ trước vụ mới; không xả nước, bùn chưa xử lý ra kênh chung.

## Phân biệt EHP với các nguyên nhân làm tôm chậm lớn khác
| Nguyên nhân | Đặc điểm gợi ý | Cách kiểm tra |
|---|---|---|
| EHP | Lệch cỡ nhiều, tôm vẫn ăn nhưng không tăng trọng | PCR gan tụy, phân |
| Thiếu thức ăn, chia ăn sai | Sàng sạch nhanh, tôm đói | Tính lại sinh khối, lượng ăn |
| Môi trường xấu | Khí độc cao, oxy thấp, tôm giảm ăn | Đo NH₃, NO₂⁻, DO |
| Bệnh gan tụy khác | Gan tụy teo, nhạt màu, tôm chết rải rác | Soi gan tụy, PCR |
| Con giống kém | Lệch cỡ ngay từ đầu | Hồ sơ giống, kết quả PCR |

## Tính toán thiệt hại để ra quyết định
Khi ao đã xác định nhiễm EHP, bà con nên ước lượng lại: trọng lượng trung bình, tốc độ tăng trọng tuần (ADG), lượng thức ăn đã dùng và FCR hiện tại. Nếu ADG rất thấp trong nhiều tuần liên tiếp, mỗi kg tôm tăng thêm tốn nhiều thức ăn, việc tiếp tục nuôi có thể không còn hiệu quả. Cách tính FCR xem [FCR là gì, cách tính](/vi/blog/tinh-fcr-ho-so-chuyen-doi-thuc-an-tom).

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### EHP có làm tôm chết hàng loạt không?
Thường không. EHP chủ yếu làm tôm chậm lớn, lệch cỡ và tăng FCR. Tuy nhiên tôm nhiễm EHP yếu hơn nên dễ mắc thêm các bệnh khác.

### Có thuốc trị dứt EHP không?
Hiện chưa có thuốc được công nhận điều trị EHP trong ao nuôi. Các sản phẩm bổ gan, men tiêu hóa chỉ hỗ trợ tôm tiêu hóa tốt hơn. Phòng bệnh từ con giống và cải tạo ao là biện pháp chính.

### Làm sao biết tôm chậm lớn là do EHP?
Chỉ có xét nghiệm PCR hoặc mô bệnh học mới khẳng định được. Nên gửi mẫu gan tụy tôm đến phòng xét nghiệm, đồng thời kiểm tra lại thức ăn và môi trường.

### Ao đã nhiễm EHP vụ trước có nuôi lại được không?
Được, nếu cải tạo kỹ: nạo vét bùn, phơi đáy, xử lý vôi theo khuyến cáo, vệ sinh dụng cụ và thả giống PCR âm tính.

### EHP có lây sang người không?
EHP là tác nhân gây bệnh trên tôm, không được ghi nhận là gây bệnh cho người.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'phong-benh-dom-trang-tom-the-an-toan-sinh-hoc', topic: 'disease', daysAgo: 0, date: `${DAY}08:30:00+07:00`,
    title: L('Phòng bệnh đốm trắng tôm thẻ: 9 biện pháp an toàn sinh học'),
    excerpt: L('Phòng bệnh đốm trắng (WSSV) trên tôm thẻ bằng an toàn sinh học: chọn giống PCR, chặn vật chủ trung gian, xử lý nước, giảm sốc và việc cần làm khi có dịch.'),
    body: L(
`Bệnh đốm trắng trên tôm thẻ do virus WSSV (White Spot Syndrome Virus) gây ra, có thể làm tôm chết rất nhanh chỉ trong vài ngày sau khi có dấu hiệu. Chưa có thuốc điều trị bệnh do virus trong ao nuôi, nên cách phòng đốm trắng hiệu quả nhất là **an toàn sinh học**: không để virus vào ao (qua con giống, nước, giáp xác, chim, dụng cụ) và hạn chế các cú sốc môi trường làm bệnh bùng phát.

## Bệnh đốm trắng nguy hiểm thế nào?
WSSV lây nhiễm trên nhiều loài giáp xác: tôm, cua, còng, tép, một số loài giáp xác nhỏ (copepod) trong nước. Virus có thể tồn tại trong tôm mang mầm bệnh mà chưa phát bệnh. Khi tôm bị sốc (nhiệt độ giảm, mưa lớn, độ mặn thay đổi đột ngột), virus nhân lên nhanh và bệnh bùng phát.

Dấu hiệu thường gặp:
- Tôm giảm ăn đột ngột, bơi lờ đờ, dạt bờ.
- Xuất hiện **đốm trắng** dưới vỏ, rõ nhất ở vỏ đầu ngực và đốt bụng cuối (không phải trường hợp nào cũng thấy).
- Thân có thể đỏ nhạt.
- Tôm chết tăng nhanh.

Đốm trắng trên vỏ cũng có thể do nguyên nhân khác (ví dụ khoáng, vi khuẩn), nên **phải xét nghiệm PCR** để khẳng định. Xem [trang bệnh đốm trắng WSSV](/vi/diseases/dom-trang-wssv).

## 9 biện pháp an toàn sinh học phòng đốm trắng
### 1. Chọn tôm giống PCR âm tính WSSV
Mua giống ở trại uy tín, có kiểm dịch. Lấy mẫu xét nghiệm độc lập khi có thể. Chi tiết tại [xét nghiệm PCR tôm giống](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).

### 2. Xử lý nước cấp kỹ trước khi đưa vào ao nuôi
Nước lấy vào ao lắng, lọc qua túi lọc mắt nhỏ, diệt giáp xác, sát trùng và để đủ thời gian trước khi cấp sang ao nuôi. Ví dụ sát trùng bằng **BEN BKC**: theo nhãn, chuẩn bị ao dùng 1,5 lít/1.000 m³ nước, để 2–3 ngày rồi thả giống. Quy trình đầy đủ: [xử lý nước trước khi thả giống](/vi/blog/xu-ly-nuoc-truoc-khi-tha-giong-tom).

### 3. Chặn cua, còng và giáp xác hoang dã
Rào lưới quanh bờ ao, chôn chân lưới xuống đất; kiểm tra lỗ mọi, cống. Cua, còng có thể mang WSSV.

### 4. Giăng dây, lưới chắn chim
Chim có thể làm rơi tôm bệnh từ ao này sang ao khác.

### 5. Hạn chế thay nước khi vùng nuôi có dịch
Khi khu vực xung quanh có ao bệnh, ưu tiên dùng nước đã xử lý dự trữ trong ao chứa; không lấy nước trực tiếp từ kênh.

### 6. Dụng cụ riêng cho từng ao
Chài, vợt, sàng ăn, ống xi phông dùng riêng; rửa và sát trùng sau khi dùng. Người ra vào khu nuôi nên rửa chân, tay qua hố sát trùng.

### 7. Giữ môi trường ổn định, tránh sốc
| Yếu tố gây sốc | Cách hạn chế |
|---|---|
| Nhiệt độ giảm khi mưa, lạnh | Giữ mực nước sâu, chạy quạt hợp lý, che chắn (ao bạt, nhà màng) |
| Độ mặn giảm đột ngột sau mưa | Xả nước mặt ao, theo dõi độ mặn sau mưa |
| pH, độ kiềm dao động | Bổ sung vôi, khoáng theo kết quả đo |
| Thiếu oxy về đêm | Đủ quạt, máy thổi khí, máy phát dự phòng |

Xem thêm [nuôi tôm mùa lạnh, nhiệt độ thấp](/vi/blog/nuoi-tom-mua-lanh-nhiet-do-thap) và [quản lý khí độc ao nuôi mùa mưa](/vi/blog/quan-ly-khi-doc-ao-nuoi-mua-mua).

### 8. Giảm stress, tăng sức đề kháng
Không cho ăn dư, quản lý đáy sạch. Khi thời tiết thay đổi, có thể tạt vitamin C để tôm giảm sốc, ví dụ **VITA C TAT NEW** theo nhãn 5 kg/3.000 m³ nước, tạt ngay khi tôm bị stress, thời tiết thay đổi.

### 9. Ghi nhật ký và theo dõi hằng ngày
Ghi sức ăn, tôm chết, chỉ tiêu nước để phát hiện bất thường sớm: [nhật ký ao nuôi tôm](/vi/blog/nhat-ky-ao-nuoi-tom-ghi-gi-moi-ngay).

## Khi nghi ngờ ao bị đốm trắng
1. Lấy mẫu tôm có dấu hiệu gửi xét nghiệm PCR ngay.
2. **Không xả nước** ao nghi bệnh ra kênh chung.
3. Báo cho cán bộ thú y địa phương; bệnh đốm trắng thuộc nhóm bệnh phải khai báo, cơ quan chuyên môn sẽ hướng dẫn xử lý ao bệnh.
4. Nếu tôm đã đạt cỡ thương phẩm, cân nhắc thu hoạch theo hướng dẫn của cơ quan thú y.
5. Ao bệnh phải được xử lý, sát trùng theo hướng dẫn trước khi xả thải hoặc nuôi lại.

Tuyệt đối không dùng kháng sinh để "trị" đốm trắng: kháng sinh không có tác dụng với virus và gây tồn dư.

## Bảng tự kiểm tra an toàn sinh học trước khi thả giống
| Hạng mục | Đã làm? |
|---|---|
| Tôm giống có phiếu PCR âm tính WSSV của chính lô sẽ thả | |
| Ao lắng, ao xử lý có đủ nước dự trữ | |
| Lưới chắn cua quanh bờ, cống có lưới lọc | |
| Dây hoặc lưới chắn chim | |
| Dụng cụ riêng từng ao, khu rửa và sát trùng dụng cụ | |
| Hố sát trùng ở lối ra vào | |
| Máy phát điện, quạt dự phòng | |
| Kế hoạch xử lý khi trời mưa, lạnh | |

Bà con có thể in bảng này, đánh dấu từng mục trước mỗi vụ. Những mục chưa làm được là điểm virus có thể đi vào trại.

## Phối hợp với hộ nuôi xung quanh
WSSV lây theo nguồn nước chung, nên một ao bệnh xả thải không xử lý có thể ảnh hưởng cả vùng. Thả giống đồng loạt theo lịch thời vụ địa phương, thông báo cho nhau khi có ao bệnh và cùng tuân thủ hướng dẫn của cơ quan thú y giúp giảm nguy cơ lây lan.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Bệnh đốm trắng có chữa được không?
Hiện chưa có thuốc điều trị bệnh do virus WSSV trong ao nuôi. Các biện pháp chủ yếu là phòng bệnh bằng an toàn sinh học và xử lý ao bệnh theo hướng dẫn của cơ quan thú y.

### Tôm có đốm trắng trên vỏ có chắc chắn bị WSSV không?
Không chắc chắn. Đốm trắng cũng có thể do khoáng hoặc vi khuẩn. Cần xét nghiệm PCR để khẳng định.

### Vì sao đốm trắng hay bùng phát khi trời mưa, lạnh?
Nhiệt độ giảm, độ mặn và pH thay đổi đột ngột làm tôm stress. Nếu tôm đã mang virus, đây là thời điểm virus dễ nhân lên và gây bệnh.

### Nuôi ao bạt có tránh được đốm trắng không?
Ao bạt giúp kiểm soát đáy và nước tốt hơn, nhưng virus vẫn có thể vào qua con giống, nước cấp, giáp xác và chim nếu không làm tốt an toàn sinh học.

### Tôm giống PCR âm tính có chắc không mang virus?
Kết quả âm tính nghĩa là không phát hiện virus trong mẫu đã xét nghiệm. Vẫn còn rủi ro nếu tỷ lệ nhiễm rất thấp hoặc mẫu chưa đại diện, nên cần kết hợp các biện pháp an toàn sinh học khác.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'xet-nghiem-pcr-tom-giong-xet-benh-gi', topic: 'technique', daysAgo: 0, date: `${DAY}08:40:00+07:00`,
    title: L('Xét nghiệm PCR tôm giống: xét bệnh gì, lấy mẫu và đọc kết quả'),
    excerpt: L('Xét nghiệm PCR tôm giống giúp phát hiện WSSV, AHPND, EHP, IHHNV trước khi thả. Nên xét bệnh nào, cách lấy mẫu đại diện, đọc kết quả âm tính, dương tính, Ct.'),
    body: L(
`Xét nghiệm PCR tôm giống là cách phát hiện vật chất di truyền (DNA/RNA) của tác nhân gây bệnh trong mẫu tôm post (PL) trước khi thả nuôi. Với tôm thẻ chân trắng, các tác nhân thường được xét là **WSSV (đốm trắng), AHPND (hoại tử gan tụy cấp), EHP (vi bào tử trùng) và IHHNV**. Kết quả PCR chỉ đáng tin khi mẫu được lấy đúng cách và đủ đại diện; vì vậy bà con nên nắm rõ nên xét gì, lấy mẫu thế nào và đọc kết quả ra sao.

## PCR là gì, khác gì soi kính hiển vi?
PCR (phản ứng chuỗi polymerase) nhân bản một đoạn gen đặc trưng của tác nhân gây bệnh lên rất nhiều lần để phát hiện được. Ưu điểm là phát hiện được mầm bệnh ngay cả khi tôm chưa có dấu hiệu. Soi kính hiển vi, quan sát ngoại hình chỉ đánh giá được sức khỏe chung (độ đồng đều, phản xạ, đường ruột, gan tụy, ký sinh trùng), không xác định được virus.

Có hai dạng thường gặp:
- **PCR thông thường:** cho kết quả dương tính hoặc âm tính.
- **Real-time PCR (qPCR):** cho thêm giá trị **Ct**, giúp ước lượng tương đối lượng mầm bệnh trong mẫu.

## Nên xét nghiệm những bệnh nào?
| Tác nhân | Bệnh | Vì sao nên xét |
|---|---|---|
| WSSV | Đốm trắng | Gây chết nhanh, lây mạnh |
| AHPND (Vibrio mang gen độc tố PirA/PirB) | Hoại tử gan tụy cấp (trước đây gọi là EMS) | Gây chết sớm trong tháng đầu |
| EHP | Vi bào tử trùng | Làm tôm chậm lớn, lệch cỡ |
| IHHNV | Hoại tử cơ quan tạo máu và biểu mô | Có thể gây còi, dị hình (hội chứng RDS) |

Tùy vùng và yêu cầu, có thể xét thêm TSV, YHV hoặc tác nhân khác theo khuyến cáo của cơ quan thú y. Tham khảo các trang bệnh: [đốm trắng](/vi/diseases/dom-trang-wssv), [AHPND](/vi/diseases/hoai-tu-gan-tuy-cap-ahpnd), [EHP](/vi/diseases/vi-bao-tu-trung-ehp).

## Cách lấy mẫu tôm giống đúng
1. **Lấy mẫu từ chính lô tôm sẽ mua**, không nhận mẫu do người bán chuẩn bị sẵn.
2. **Lấy ngẫu nhiên ở nhiều bể, nhiều vị trí** trong lô, cả tôm khỏe và tôm yếu.
3. **Đủ số lượng** theo yêu cầu của phòng xét nghiệm. Số mẫu càng lớn thì khả năng phát hiện mầm bệnh có tỷ lệ nhiễm thấp càng cao.
4. **Bảo quản đúng cách:** cho vào túi, lọ sạch có ghi nhãn (trại, lô, ngày); bảo quản lạnh hoặc cồn theo hướng dẫn phòng xét nghiệm; tránh để mẫu nóng, hư.
5. **Gửi đến phòng xét nghiệm độc lập** có năng lực, càng sớm càng tốt.
6. **Lưu phiếu kết quả** cùng hồ sơ con giống để đối chiếu khi có sự cố.

## Đọc kết quả PCR như thế nào?
- **Âm tính (Negative):** không phát hiện tác nhân trong mẫu đã xét nghiệm. Không có nghĩa là toàn bộ lô chắc chắn sạch bệnh.
- **Dương tính (Positive):** phát hiện tác nhân trong mẫu. Với WSSV, AHPND, không nên thả lô giống này.
- **Giá trị Ct (real-time PCR):** Ct càng **thấp** nghĩa là lượng mầm bệnh càng **nhiều**; Ct cao gần ngưỡng là lượng rất ít. Cách diễn giải Ct phụ thuộc bộ kit và quy định của từng phòng xét nghiệm, nên hỏi trực tiếp nơi xét nghiệm.

### Những giới hạn cần biết
- Mẫu không đại diện (ít con, chỉ lấy một bể) có thể cho kết quả âm tính giả.
- PCR không cho biết tôm khỏe hay yếu, không phản ánh chất lượng di truyền.
- Tôm có thể nhiễm bệnh **sau khi thả** từ nước, đáy ao, giáp xác. PCR giống chỉ là một khâu của an toàn sinh học.

## Kết hợp PCR với kiểm tra chất lượng khác
| Kiểm tra | Cách làm | Ý nghĩa |
|---|---|---|
| Quan sát ngoại hình | Màu sắc, độ đồng đều, phụ bộ | Loại lô có nhiều con dị hình, lệch cỡ |
| Phản xạ, bơi ngược dòng | Khuấy nước trong thau | Tôm khỏe bơi mạnh, bám thành |
| Gây sốc (độ mặn, formalin) | Theo hướng dẫn kỹ thuật, có đối chứng | Đánh giá sức chịu đựng |
| Soi kính hiển vi | Gan tụy, đường ruột, mang | Phát hiện ký sinh trùng, gan tụy bất thường |

Đọc thêm [cách chọn tôm giống thẻ chân trắng chất lượng](/vi/blog/cach-chon-tom-giong-the-chan-trang-chat-luong).

## Sau khi có kết quả PCR âm tính
1. Chuẩn bị ao, nước đã xử lý và gây màu ổn định.
2. Thuần độ mặn, nhiệt độ khi thả để tôm không bị sốc; có thể tạt vitamin C trước khi thả, ví dụ **VITA C TAT NEW** theo nhãn 5 kg/2.000 m³ nước, tạt trước khi thả tôm 30 phút.
3. Theo dõi kỹ 30 ngày đầu: [tôm 30 ngày đầu cần làm gì](/vi/blog/tom-30-ngay-dau-can-lam-gi).
4. Có thể xét nghiệm lại tôm trong ao khi có dấu hiệu bất thường.

## Mẫu phiếu kết quả PCR thường gồm những gì?
1. **Thông tin mẫu:** tên trại, lô, ngày lấy mẫu, ngày nhận mẫu, loại mẫu (PL, gan tụy, phân).
2. **Chỉ tiêu xét nghiệm:** tên tác nhân (WSSV, AHPND, EHP, IHHNV…), phương pháp (PCR, real-time PCR).
3. **Kết quả:** âm tính hoặc dương tính; với real-time PCR có thể kèm giá trị Ct.
4. **Ghi chú:** giới hạn của kết quả, ví dụ kết quả chỉ có giá trị trên mẫu đã nhận.

Khi đọc phiếu, hãy kiểm tra **ngày lấy mẫu có khớp với lô tôm bà con sẽ mua không** và mẫu có do chính bà con hoặc người được ủy quyền lấy không.

## Chi phí xét nghiệm có đáng không?
So với tổng chi phí một vụ nuôi (con giống, thức ăn, điện, chế phẩm), chi phí xét nghiệm PCR cho một lô giống thường nhỏ. Thả phải lô giống nhiễm WSSV hay AHPND có thể mất cả vụ, nhiễm EHP có thể làm tôm chậm lớn và FCR tăng. Vì vậy nhiều hộ nuôi coi xét nghiệm PCR là bước bắt buộc trước khi thả.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Xét nghiệm PCR tôm giống mất bao lâu?
Tùy phòng xét nghiệm và số chỉ tiêu, thường có kết quả trong ngày hoặc vài ngày. Nên hỏi trước thời gian trả kết quả để chủ động lịch thả.

### Trại giống đã có phiếu PCR, có cần xét lại không?
Nên xét lại nếu có thể, bằng mẫu do chính bà con lấy từ lô tôm sẽ mua. Phiếu của trại có thể là của lô khác hoặc lấy mẫu từ thời điểm khác.

### Ct bao nhiêu thì được coi là âm tính?
Ngưỡng Ct khác nhau tùy bộ kit và quy trình của từng phòng xét nghiệm. Hãy đọc theo kết luận trên phiếu và hỏi phòng xét nghiệm khi có giá trị Ct gần ngưỡng.

### Tôm giống dương tính EHP mức thấp có nên thả không?
Không nên. EHP làm tôm chậm lớn và bào tử tồn tại lâu trong đáy ao, ảnh hưởng cả các vụ sau.

### PCR âm tính rồi có cần làm an toàn sinh học nữa không?
Có. Tôm vẫn có thể nhiễm bệnh từ nước cấp, giáp xác, chim, dụng cụ sau khi thả. Xem [phòng bệnh đốm trắng bằng an toàn sinh học](/vi/blog/phong-benh-dom-trang-tom-the-an-toan-sinh-hoc).
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'tom-cong-than-duc-co-nguyen-nhan-cach-xu-ly', topic: 'disease', daysAgo: 0, date: `${DAY}08:50:00+07:00`,
    title: L('Tôm cong thân, đục cơ: nguyên nhân và cách xử lý'),
    excerpt: L('Tôm cong thân, đục cơ thường do sốc nhiệt độ, độ mặn, thiếu oxy hoặc mất cân bằng khoáng; đôi khi do virus. Cách kiểm tra, xử lý ban đầu và phòng ngừa.'),
    body: L(
`Tôm cong thân, đục cơ là hiện tượng thân tôm co gập, không duỗi thẳng được và phần cơ bụng chuyển màu trắng đục, thường bắt đầu từ các đốt bụng cuối. Nguyên nhân phổ biến nhất là **sốc môi trường** (nhiệt độ, độ mặn thay đổi đột ngột, thiếu oxy) và **mất cân bằng khoáng**, nhất là ở ao độ mặn thấp. Một số virus như IMNV cũng gây hoại tử cơ, vì vậy khi tôm chết tăng hoặc đục cơ lan rộng cần xét nghiệm để loại trừ.

## Nhận biết tôm cong thân, đục cơ
- Thân tôm co cong, nhất là sau khi chài, sau mưa hoặc lúc trưa nắng nóng.
- Cơ bụng mất độ trong, chuyển trắng đục từng mảng hoặc cả đốt; nặng có thể chuyển hồng, đỏ.
- Tôm yếu, giảm ăn, dạt bờ; có thể chết rải rác.
- Trường hợp nhẹ do sốc, tôm có thể hồi phục khi môi trường ổn định; cơ đục nhiều và lâu thường khó hồi phục.

## Nguyên nhân thường gặp
| Nhóm nguyên nhân | Biểu hiện, hoàn cảnh | Cần kiểm tra |
|---|---|---|
| Sốc nhiệt độ | Trưa nắng gắt ao cạn nước, hoặc trời trở lạnh đột ngột | Nhiệt độ sáng, trưa, chiều |
| Sốc độ mặn | Sau mưa lớn, sau thay nhiều nước | Độ mặn tầng mặt và tầng đáy |
| Thiếu oxy | Tôm cong thân kèm nổi đầu lúc rạng sáng | DO rạng sáng, quạt nước |
| Mất cân bằng khoáng | Ao độ mặn thấp, kiềm thấp, tôm mềm vỏ kèm theo | Độ kiềm, Ca, Mg, K nếu có điều kiện |
| Stress khi thao tác | Sau chài, cân mẫu, sang ao | Cách thao tác, thời điểm |
| Virus (ví dụ IMNV) | Đục cơ lan rộng, tôm chết tăng dần | Xét nghiệm RT-PCR (IMNV là virus RNA) |

### Vì sao khoáng quan trọng?
Cơ và vỏ tôm cần các khoáng như canxi, magie, kali để co duỗi và lột xác bình thường. Ao độ mặn thấp thường thiếu hoặc lệch tỷ lệ các ion này, khiến tôm dễ cong thân, đục cơ, mềm vỏ. Xem thêm [độ mặn ao tôm: cách đo và điều chỉnh](/vi/blog/do-do-man-va-dieu-chinh-do-man-ao-tom) và [khoáng trộn thức ăn và khoáng tạt ao khác nhau thế nào](/vi/blog/khoang-tron-thuc-an-va-khoang-tat-ao-khac-nhau-the-nao).

### Kiểm tra nhanh tại ao
1. Vớt vài con tôm cong thân, quan sát cơ bụng dưới ánh sáng: cơ trong là bình thường, cơ trắng đục là đã tổn thương.
2. Thả tôm vào thau nước ao có sục khí, theo dõi 15–30 phút xem tôm có duỗi thẳng và bơi lại bình thường không.
3. Kiểm tra mang, gan tụy, đường ruột để xem có dấu hiệu bệnh khác đi kèm.
4. So với nhật ký: lần gần nhất thay nước, mưa, chài, tạt hóa chất là khi nào.

Nếu tôm hồi phục nhanh trong thau, nguyên nhân nhiều khả năng là sốc tạm thời; nếu không, cần xem xét khoáng và bệnh.

## Các bước xử lý khi tôm cong thân, đục cơ
1. **Đo ngay các chỉ tiêu:** nhiệt độ, DO, độ mặn, pH, độ kiềm. Ghi lại thời điểm tôm bị.
2. **Tăng oxy:** chạy toàn bộ quạt, máy thổi khí; giảm hoặc ngưng một cữ ăn.
3. **Hạn chế thêm sốc:** tạm ngưng chài, xi phông mạnh, thay nước lớn cho đến khi tôm ổn định. Nếu nắng nóng, nâng mực nước; nếu mưa, xả bớt nước mặt.
4. **Bổ sung khoáng tạt ao** theo độ kiềm đo được, tạt vào chiều tối. Ví dụ **MIX 79** theo nhãn: định kỳ 5 kg/3.000 m³ nước, 2 ngày/lần; khi cần tăng kiềm 5 kg/1.500 m³, liên tục 2 ngày.
5. **Bổ sung canxi, kali qua thức ăn:** ví dụ **VH-CANCI MILK** theo nhãn trộn 3–5 ml/kg thức ăn, cho ăn 3 lần/ngày; nhãn ghi khi tôm mềm vỏ, khó lột, chậm cứng vỏ, cong thân đục cơ thì trộn liều gấp đôi.
6. **Giảm stress:** có thể tạt **VITA C TAT NEW** theo nhãn 5 kg/3.000 m³ nước ngay sau khi tôm bị stress, thời tiết thay đổi.
7. **Theo dõi 2–3 ngày:** nếu số tôm bị tăng, tôm chết nhiều, cơ đục lan rộng, lấy mẫu gửi xét nghiệm PCR để loại trừ virus.

## Phòng tôm cong thân, đục cơ
- Duy trì mực nước đủ sâu để hạn chế dao động nhiệt độ; ao bạt, nhà màng giúp ổn định nhiệt.
- Trước mùa mưa, chuẩn bị nước dự trữ, vôi, khoáng; sau mưa kiểm tra độ mặn, pH ngay.
- Ao độ mặn thấp: bổ sung khoáng định kỳ theo kết quả đo, không chờ tôm có dấu hiệu.
- Đủ quạt, máy thổi khí và máy phát điện dự phòng.
- Chài, cân mẫu vào lúc mát, thao tác nhẹ, nhanh.
- Ghi nhật ký để biết tôm hay bị vào thời điểm nào.

Đọc thêm: [tôm mềm vỏ, chậm lột xác](/vi/blog/tom-mem-vo-cham-lot-xac-nguyen-nhan-cach-xu-ly), [tôm đỏ thân, đỏ đuôi](/vi/blog/tom-do-than-do-duoi-nguyen-nhan-cach-xu-ly), [nuôi tôm mùa nắng nóng](/vi/blog/nuoi-tom-mua-nang-nong-giam-nhiet-giu-oxy).

## Phân biệt cong thân do sốc và do bệnh
| Đặc điểm | Do sốc môi trường, khoáng | Nghi do virus |
|---|---|---|
| Thời điểm | Sau mưa, nắng nóng, chài, thay nước | Không liên quan rõ đến sự kiện nào |
| Số tôm bị | Nhiều con cùng lúc, sau đó giảm | Tăng dần theo ngày |
| Hồi phục | Có thể hồi phục khi môi trường ổn định | Ít hồi phục, chết tăng |
| Cơ đục | Thường ở đốt cuối, mức nhẹ | Lan rộng, có thể chuyển hồng đỏ |

Bảng chỉ có tính gợi ý; khi còn nghi ngờ, xét nghiệm là cách duy nhất để khẳng định.

## Ghi chép để tìm nguyên nhân
Mỗi lần thấy tôm cong thân, bà con nên ghi lại: giờ phát hiện, thời tiết, nhiệt độ, độ mặn, DO, độ kiềm, việc vừa làm (chài, thay nước, tạt hóa chất). Sau vài lần, nhật ký sẽ cho thấy tôm hay bị trong điều kiện nào để chủ động phòng.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Tôm cong thân có tự hết không?
Nếu chỉ do sốc nhẹ, tôm có thể hồi phục khi môi trường ổn định trở lại. Nếu cơ đã đục nhiều, kéo dài, tôm khó hồi phục và dễ chết.

### Vì sao tôm hay cong thân sau khi chài?
Chài, cân mẫu làm tôm hoảng, va chạm và thiếu oxy tạm thời. Tôm đang yếu hoặc thiếu khoáng dễ bị co cơ hơn. Nên chài lúc mát và thao tác nhanh.

### Ao độ mặn thấp có dễ bị cong thân, đục cơ hơn không?
Có xu hướng dễ hơn vì nước thường thiếu hoặc lệch tỷ lệ khoáng như canxi, magie, kali. Cần đo kiềm và bổ sung khoáng định kỳ.

### Khi nào nghi tôm đục cơ do virus?
Khi đục cơ lan rộng trong đàn, tôm chết tăng dần dù môi trường đã ổn định. Lúc đó cần gửi mẫu xét nghiệm PCR để xác định.

### Bổ sung khoáng bao lâu thì thấy tôm khỏe lại?
Tùy mức độ và nguyên nhân. Nếu đúng do thiếu khoáng, thường sẽ thấy cải thiện sau vài ngày. Nếu không cải thiện, cần xem lại các nguyên nhân khác.
`),
  },
];
