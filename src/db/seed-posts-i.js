'use strict';
/**
 * Batch I (29/11/2026): six Vietnamese guides on farm systems and water:
 * two-phase shrimp culture (nursery), pond algae types, acid sulfate (phèn) ponds, farm layout,
 * shrimp–rice rotation, commercial pangasius (cá tra) culture.
 * Same conventions as seed-posts-a..h.js (see src/services/article.js). Doses only from product labels (catalog-tim.json).
 * Vietnamese only: en/zh fall back to vi. Covers and inline photos are real Pexels photos (scripts/covers/map.js, CREDITS.md).
 */
const L = (vi, en, zh) => ({ vi, en, zh });
const DAY = '2026-11-29T';

module.exports = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'nuoi-tom-2-giai-doan-uong-tom-giong', topic: 'technique', daysAgo: 0, date: `${DAY}09:00:00+07:00`,
    title: L('Nuôi tôm 2 giai đoạn: kỹ thuật ương tôm giống trước khi ra ao'),
    excerpt: L('Nuôi tôm 2 giai đoạn là ương tôm giống trong bể, ao nhỏ rồi mới chuyển sang ao nuôi. Ưu nhược điểm, thiết kế khu ương, quy trình ương và cách san tôm an toàn.'),
    body: L(
`Nuôi tôm 2 giai đoạn là cách tách vụ nuôi thành hai phần: **giai đoạn ương** tôm post (PL) ở mật độ cao trong bể hoặc ao nhỏ có kiểm soát (thường có mái che, nhà màng), và **giai đoạn nuôi thương phẩm** sau khi san tôm sang ao lớn. Mô hình này giúp kiểm soát tốt tháng đầu, thời điểm tôm nhỏ yếu nhất, rút ngắn thời gian tôm ở ao nuôi và tăng số vụ trong năm. Bên cạnh đó, nó đòi hỏi đầu tư hạ tầng, kỹ thuật và rủi ro khi san tôm.

## Vì sao nhiều trại chuyển sang nuôi 2 giai đoạn?
| Lợi ích | Giải thích |
|---|---|
| Kiểm soát tốt tháng đầu | Diện tích nhỏ, dễ giữ nhiệt độ, oxy, chất lượng nước |
| Theo dõi sát sức khỏe tôm | Dễ quan sát, đếm, đánh giá tỷ lệ sống |
| Rút ngắn thời gian ở ao nuôi | Ao lớn được dùng cho tôm đã lớn, tăng số vụ/năm |
| Giảm rủi ro mất trắng | Phát hiện bệnh sớm trước khi thả ra ao lớn |
| Tiết kiệm khi lô giống kém | Loại bỏ sớm, chi phí thấp hơn so với thả thẳng ao lớn |

Nhược điểm: chi phí xây bể, nhà màng, hệ thống oxy; cần kỹ thuật tốt vì mật độ ương cao; tôm có thể bị sốc khi san nếu môi trường hai nơi chênh lệch.

## Thiết kế khu ương
1. **Bể hoặc ao ương:** bể tròn lót bạt, bể xi măng hoặc ao nhỏ lót bạt; đáy dốc về hố xi phông giữa để gom chất thải.
2. **Mái che, nhà màng:** giúp ổn định nhiệt độ, hạn chế mưa làm thay đổi độ mặn, pH.
3. **Hệ thống sục khí mạnh:** máy thổi khí, đĩa hoặc ống sục khí phân bố đều; có máy phát điện dự phòng.
4. **Nguồn nước đã xử lý:** lấy từ ao lắng, ao xử lý của trại, cùng độ mặn với ao nuôi sắp san.
5. **Đường san tôm:** ống dẫn có độ dốc từ bể ương sang ao nuôi, hoặc phương án vận chuyển ngắn.

Vị trí khu ương trong trại xem bài [thiết kế trại nuôi tôm: ao lắng, ao nuôi, ao xử lý thải](/vi/blog/thiet-ke-trai-nuoi-tom-ao-lang-ao-xu-ly).

## Quy trình ương tôm giống
1. **Chuẩn bị bể:** vệ sinh, sát trùng bể và dụng cụ; cấp nước đã xử lý, chỉnh độ mặn, kiềm, pH.
2. **Ổn định hệ vi sinh:** gây màu nhẹ hoặc chạy vi sinh trước khi thả để nước có hệ vi khuẩn có lợi.
3. **Chọn giống:** lô giống xét nghiệm PCR âm tính các bệnh chính; xem [xét nghiệm PCR tôm giống](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).
4. **Thả giống:** thuần nhiệt độ, độ mặn trước khi thả; thả lúc trời mát.
5. **Cho ăn:** thức ăn mảnh, cỡ hạt nhỏ phù hợp, chia nhiều cữ trong ngày; quan sát thức ăn thừa để điều chỉnh.
6. **Quản lý đáy và nước:** xi phông hằng ngày, theo dõi NH₃/NH₄⁺, NO₂⁻, DO, pH, kiềm. Mật độ cao nên khí độc tăng nhanh; xem [khí độc NO2 trong ao nuôi tôm](/vi/blog/khi-doc-no2-trong-ao-nuoi-tom).
7. **Đánh giá tôm định kỳ:** độ đồng đều, đường ruột, gan tụy, tỷ lệ sống ước tính.

Mật độ ương, thời gian ương và cỡ tôm khi san khác nhau tùy hệ thống, mùa vụ và năng lực quản lý của từng trại. Thời gian ương thường kéo dài vài tuần; bà con nên bắt đầu ở mật độ vừa phải và tăng dần khi đã làm chủ kỹ thuật.

### Các chỉ tiêu cần theo dõi trong bể ương
| Chỉ tiêu | Mục tiêu tham khảo | Tần suất |
|---|---|---|
| DO | ≥ 5 mg/L | Nhiều lần/ngày, nhất là rạng sáng |
| pH | 7,5 – 8,5, dao động ngày đêm nhỏ | 2 lần/ngày |
| Độ kiềm | 120 – 180 mg CaCO₃/L | 2–3 lần/tuần |
| TAN, NO₂⁻ | Càng thấp càng tốt, theo dõi xu hướng | Hằng ngày hoặc cách ngày |
| Nhiệt độ | Ổn định, tránh dao động lớn | Sáng, chiều |

## San tôm sang ao nuôi
1. **Chuẩn bị ao nuôi** trước 1–2 tuần: nước đã xử lý, màu nước ổn định, vi sinh đã chạy.
2. **Cân bằng môi trường:** đo độ mặn, nhiệt độ, pH, kiềm ở bể ương và ao nuôi; chênh lệch càng ít càng tốt.
3. **Giảm ăn trước khi san** theo hướng dẫn kỹ thuật để tôm không bị đầy ruột khi vận chuyển.
4. **San vào lúc mát** (sáng sớm hoặc chiều tối), tránh trời mưa, nắng gắt.
5. **Dùng ống dẫn hoặc vận chuyển nhanh**, đủ oxy, thao tác nhẹ.
6. **Hỗ trợ giảm sốc:** có thể tạt **VITA C TAT NEW** theo nhãn 5 kg/2.000 m³ nước, tạt trước khi thả tôm 30 phút.
7. **Đếm, cân mẫu** khi san để có số liệu ban đầu tính lượng ăn và tỷ lệ sống: [ước lượng tỷ lệ sống và sản lượng tôm](/vi/blog/uoc-luong-ty-le-song-san-luong-tom).

## Sau khi san: chăm sóc tuần đầu
- Cho ăn từ ít đến nhiều, theo dõi sàng ăn kỹ.
- Bổ sung khoáng định kỳ để tôm lột xác thuận lợi, ví dụ **MIX 79** theo nhãn 5 kg/3.000 m³ nước, 2 ngày/lần, tạt chiều tối.
- Duy trì vi sinh xử lý nước, đáy theo nhãn sản phẩm.
- Theo dõi tôm chết ở bờ, sàng và quạt.

## Sai lầm thường gặp khi ương tôm
1. **Ương mật độ quá cao** so với khả năng sục khí và xử lý nước, khí độc tăng nhanh.
2. **Thiếu oxy dự phòng.** Mất điện vài chục phút ở mật độ cao có thể gây thiệt hại lớn.
3. **Không xi phông hằng ngày.** Chất thải tích tụ ở đáy bể sinh NH₃, NO₂⁻, H₂S.
4. **Nước bể ương và ao nuôi chênh lệch** độ mặn, nhiệt độ, pH, làm tôm sốc khi san.
5. **Kéo dài thời gian ương** khi tôm đã lớn, bể quá tải.
6. **Bỏ qua ghi chép:** không có số liệu về lượng ăn, tỷ lệ sống, cỡ tôm để tính toán giai đoạn sau.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Nuôi tôm 2 giai đoạn có phù hợp với hộ nhỏ không?
Có thể, nếu bắt đầu với một bể ương nhỏ, có mái che và sục khí tốt. Quan trọng là làm chủ kỹ thuật quản lý nước ở mật độ cao trước khi mở rộng.

### Ương tôm bao lâu thì san ra ao?
Tùy hệ thống và kích cỡ mong muốn, thường vài tuần. Không nên kéo dài quá khả năng chịu tải của bể vì khí độc tăng nhanh khi tôm lớn.

### San tôm có làm tôm hao hụt không?
Có thể có hao hụt nếu môi trường bể ương và ao nuôi chênh lệch hoặc thao tác mạnh. Cân bằng độ mặn, nhiệt độ, san lúc mát và thao tác nhẹ giúp giảm hao hụt.

### Có cần nhà màng khi ương tôm không?
Không bắt buộc nhưng rất có lợi, nhất là mùa mưa, mùa lạnh, vì giúp ổn định nhiệt độ và hạn chế nước mưa làm thay đổi môi trường.

### Nuôi 3 giai đoạn khác gì 2 giai đoạn?
Nuôi 3 giai đoạn thêm một bước chuyển tôm sang ao lớn hơn ở giữa vụ, giúp tận dụng diện tích tốt hơn nhưng có thêm một lần san tôm và đòi hỏi quản lý chặt hơn.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cac-loai-tao-trong-ao-nuoi-tom', topic: 'technique', daysAgo: 0, date: `${DAY}09:10:00+07:00`,
    title: L('Các loại tảo trong ao nuôi tôm: tảo có lợi, tảo hại'),
    excerpt: L('Các loại tảo trong ao nuôi tôm: tảo khuê, tảo lục có lợi; tảo lam, tảo giáp, tảo mắt gây hại. Cách nhận biết qua màu nước, độ trong và giữ tảo có lợi ổn định.'),
    body: L(
`Trong ao nuôi tôm có nhiều nhóm tảo, nhưng có thể chia đơn giản thành **tảo có lợi** (tảo khuê, tảo lục) và **tảo có hại khi phát triển mạnh** (tảo lam, tảo giáp, tảo mắt). Tảo có lợi tạo màu nước ổn định, cung cấp oxy ban ngày, hấp thu đạm và che đáy ao; tảo hại làm pH dao động mạnh, gây thiếu oxy ban đêm, tạo váng, mùi và một số loài tiết độc tố. Nhận biết qua màu nước, độ trong và soi mẫu giúp bà con xử lý sớm.

## Vai trò của tảo trong ao tôm
- **Quang hợp tạo oxy** vào ban ngày; ban đêm tảo lại tiêu thụ oxy.
- **Hấp thu đạm** (NH₄⁺, NO₃⁻) và lân, giúp giảm khí độc.
- **Ổn định màu nước, che bóng đáy**, hạn chế tảo đáy và rong phát triển.
- **Ảnh hưởng pH:** tảo hấp thu CO₂ ban ngày làm pH tăng chiều; tảo càng dày, pH dao động càng lớn.

## Bảng nhận biết các nhóm tảo
| Nhóm tảo | Màu nước thường gặp | Đặc điểm | Đánh giá |
|---|---|---|---|
| Tảo khuê (Bacillariophyta, ví dụ *Chaetoceros*, *Skeletonema*) | Nâu vàng, vàng nâu | Thường chiếm ưu thế ở nước lợ, mặn | Có lợi, là thức ăn tự nhiên tốt |
| Tảo lục (Chlorophyta, ví dụ *Chlorella*) | Xanh lục nhạt, xanh vỏ đậu | Ổn định, ít tàn đột ngột | Có lợi |
| Tảo lam (vi khuẩn lam, ví dụ *Microcystis*, *Oscillatoria*) | Xanh đậm, xanh lam, có váng | Nổi váng chiều, mùi hôi, nước nhớt | Có hại khi dày |
| Tảo giáp (Dinoflagellata) | Nâu đỏ, đỏ nâu | Có thể nở hoa đột ngột | Một số loài có hại |
| Tảo mắt (Euglenophyta) | Xanh đậm, có thể có váng đỏ, nâu | Thích nước giàu hữu cơ | Có hại khi dày |

Màu nước chỉ giúp đoán nhóm tảo chiếm ưu thế. Muốn chắc chắn, nên soi mẫu nước dưới kính hiển vi hoặc nhờ phòng xét nghiệm định danh và đếm mật độ.

## Khi nào tảo trở thành vấn đề?
1. **Tảo quá dày:** độ trong dưới khoảng 25–30 cm, pH chiều cao, rạng sáng thiếu oxy.
2. **Tảo tàn:** nước chuyển đục, màu nhạt, có bọt, xác tảo chìm xuống đáy gây thối, tăng NH₃, H₂S.
3. **Tảo lam chiếm ưu thế:** váng xanh đặc, mùi tanh, tôm có thể bị ảnh hưởng do độc tố, gan tụy yếu.
4. **Màu nước thay đổi nhanh trong 1–2 ngày:** dấu hiệu hệ tảo không ổn định.

Mục tiêu tham khảo phổ biến là độ trong khoảng 30–40 cm, màu xanh vỏ đậu hoặc nâu nhạt, pH dao động ngày đêm không quá 0,5.

## Vì sao tảo hại phát triển?
- Dư dinh dưỡng từ thức ăn thừa, phân tôm, nhất là dư lân.
- Tỷ lệ đạm/lân trong nước mất cân bằng.
- Nước ít trao đổi, nắng nóng kéo dài, độ mặn thấp (tảo lam ưa nước lợ nhạt).
- Độ kiềm thấp, pH dao động lớn làm tảo có lợi yếu đi.
- Dùng hóa chất diệt tảo liên tục khiến tảo tàn, rồi tảo lam quay lại nhanh hơn.

## Cách giữ tảo có lợi ổn định
1. **Gây màu đúng cách từ đầu vụ:** bón khoáng, dinh dưỡng phù hợp để tảo khuê, tảo lục phát triển trước. Xem [cách gây màu nước ao nuôi tôm](/vi/blog/cach-gay-mau-nuoc-ao-nuoi-tom).
2. **Giữ độ kiềm ổn định** 120–180 mg CaCO₃/L: [cách tăng kiềm, ổn định pH](/vi/blog/cach-tang-kiem-on-dinh-ph-ao-nuoi-tom).
3. **Kiểm soát thức ăn thừa** để không dư dinh dưỡng.
4. **Dùng vi sinh phân hủy hữu cơ** để cạnh tranh dinh dưỡng với tảo hại, ví dụ **ROVAZYME** theo nhãn 454 g/3.000 m³ nước, định kỳ 5 ngày/lần; trường hợp tảo dày dùng liên tục 2 ngày.
5. **Thay một phần nước** khi tảo quá dày, dùng nước đã xử lý.
6. **Đo độ trong, pH sáng chiều** mỗi ngày và ghi nhật ký.

## Xử lý khi tảo hại chiếm ưu thế
1. Giảm ăn, tăng oxy, nhất là ban đêm.
2. Vớt váng tảo ở cuối hướng gió.
3. Dùng vi sinh xử lý nước, đáy để phân hủy xác tảo, ví dụ **CLEAR 12H** (nhãn ghi hỗ trợ làm giảm tảo độc, cắt tảo; ủ với đường, sục khí 12–24 giờ trước khi dùng).
4. Khi tảo quá dày, có thể cắt tảo bằng sản phẩm xử lý tảo, ví dụ **SUPER CUT ALGA** theo nhãn: ao có tôm dùng 100 g/1.000 m³ nước vào 10–11 giờ trưa khi có nắng gắt, không mưa. Chỉ cắt một phần, không cắt mạnh một lúc, mở quạt liên tục và theo dõi DO.
5. Sau khi cắt tảo 1–2 ngày, cấy lại vi sinh và bón khoáng để tảo có lợi phát triển lại.

Chi tiết xử lý tảo lam, tảo đáy: [xử lý tảo lam, tảo đáy ao nuôi tôm](/vi/blog/xu-ly-tao-lam-tao-day-ao-nuoi-tom) và [diệt tảo bằng đồng CuSO4 an toàn](/vi/blog/diet-tao-bang-dong-cuso4-ao-nuoi-tom-an-toan).

## Đo độ trong bằng đĩa Secchi
1. Dùng đĩa tròn trắng đen (đĩa Secchi) gắn vào thước hoặc dây có vạch.
2. Đo vào khoảng giữa buổi sáng, cùng giờ mỗi ngày, ở phía khuất nắng.
3. Thả đĩa từ từ đến khi vừa không còn nhìn thấy, đọc độ sâu.
4. Ghi lại cùng pH sáng và chiều.

Độ trong giảm nhanh qua vài ngày là dấu hiệu tảo đang tăng mạnh; độ trong tăng đột ngột cùng nước đục, bọt là dấu hiệu tảo tàn.

## Sai lầm thường gặp
- Bón phân, dinh dưỡng gây màu liên tục khi tảo đã đủ dày.
- Cắt tảo mạnh một lần, làm tảo tàn đồng loạt.
- Không đo pH chiều nên không biết tảo đang làm pH dao động lớn.
- Bỏ qua khoáng, kiềm, khiến tảo có lợi khó duy trì.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Màu nước nào là tốt nhất cho ao tôm?
Màu xanh vỏ đậu (tảo lục) hoặc nâu nhạt, vàng nâu (tảo khuê), độ trong khoảng 30–40 cm và ổn định qua nhiều ngày thường được xem là tốt.

### Làm sao phân biệt tảo khuê và tảo lam bằng mắt?
Tảo khuê cho nước màu nâu vàng, trong, ít váng. Tảo lam cho nước xanh đậm, có váng xanh nổi vào buổi chiều, mùi tanh. Soi kính hiển vi sẽ phân biệt chính xác hơn.

### Có nên diệt hết tảo trong ao không?
Không. Ao tôm cần tảo có lợi để ổn định môi trường. Chỉ giảm mật độ khi tảo quá dày hoặc tảo hại chiếm ưu thế, rồi gây lại tảo có lợi.

### Vì sao cắt tảo xong nước lại bị tảo lam nhanh hơn?
Cắt tảo mạnh làm tảo tàn đồng loạt, dinh dưỡng từ xác tảo giải phóng ra nước, tạo điều kiện cho tảo lam phát triển. Nên cắt từ từ và cấy vi sinh, bón khoáng sau đó.

### Ao độ mặn thấp có dễ bị tảo lam không?
Thường dễ hơn, vì nhiều loài tảo lam phát triển tốt ở nước lợ nhạt và nước ngọt giàu dinh dưỡng.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'xu-ly-phen-ao-nuoi-tom', topic: 'technique', daysAgo: 0, date: `${DAY}09:20:00+07:00`,
    title: L('Xử lý phèn ao nuôi tôm: nhận biết, rửa phèn, bón vôi đúng cách'),
    excerpt: L('Xử lý phèn ao nuôi tôm: dấu hiệu ao nhiễm phèn, đo pH đất, rửa phèn, bón vôi khi cải tạo và cách hạn chế phèn trở lại khi mưa trong lúc nuôi tôm.'),
    body: L(
`Ao nuôi tôm nhiễm phèn khi đất đáy hoặc bờ ao là đất phèn: khoáng pyrit (FeS₂) trong đất gặp không khí bị oxy hóa, tạo axit sunfuric và giải phóng sắt, nhôm hòa tan vào nước. Hậu quả là **pH và độ kiềm giảm**, nước trong bất thường, có váng vàng đỏ, tôm dễ vàng mang, chậm lột xác và chậm lớn. Xử lý phèn cần làm từ khâu cải tạo ao (rửa phèn, bón vôi theo pH đất, che bờ) và tiếp tục kiểm soát trong vụ, nhất là sau mưa.

## Dấu hiệu ao bị nhiễm phèn
- **pH nước thấp**, nhất là sau mưa; độ kiềm giảm nhanh dù đã bón vôi.
- Nước **trong bất thường**, khó gây màu, tảo khó lên.
- **Váng màu vàng, đỏ nâu** (sắt) ở mép ao, bờ ao, cống thoát.
- Đất bờ có vệt vàng rơm (jarosite) khi khô.
- Tôm **vàng mang, đen mang**, chậm lột, mềm vỏ, chậm lớn. Xem [tôm đen mang, vàng mang](/vi/blog/tom-den-mang-vang-mang-nguyen-nhan).

## Vì sao phèn gây hại cho tôm?
| Tác động | Ảnh hưởng đến tôm |
|---|---|
| pH thấp, kiềm thấp | Tôm stress, khó lột xác, vỏ mềm |
| Sắt, nhôm hòa tan | Bám mang, cản trở hô hấp, mang đổi màu |
| Khó gây màu nước | Thiếu tảo, môi trường không ổn định, thiếu thức ăn tự nhiên |
| pH dao động mạnh sau mưa | Sốc, tôm dễ mắc bệnh |

## Các bước xử lý phèn khi cải tạo ao
1. **Đo pH đất** ở nhiều điểm đáy và bờ ao (bộ test pH đất hoặc gửi mẫu phân tích). Kết quả dùng để quyết định lượng vôi.
2. **Không đào, cày sâu vào tầng phèn tiềm tàng.** Tầng đất sâu chứa pyrit chưa oxy hóa; đưa lên mặt sẽ tạo thêm axit.
3. **Rửa phèn:** cấp nước vào ngâm vài ngày rồi xả, lặp lại nhiều lần cho đến khi pH nước ngâm ổn định. Không xả nước phèn trực tiếp ra kênh cấp của khu vực.
4. **Bón vôi theo pH đất:** dùng CaCO₃ hoặc dolomite rải đều đáy và bờ. Vôi sống (CaO) chỉ dùng khi ao trống. Lượng vôi phụ thuộc pH đất và loại vôi; tham khảo kỹ thuật viên địa phương. Xem [dùng vôi trong ao tôm: CaCO3, dolomite, vôi sống](/vi/blog/dung-voi-trong-ao-tom-caco3-dolomite-voi-song).
5. **Che bờ ao:** lót bạt bờ hoặc cả ao để nước mưa không rửa phèn từ bờ xuống. Đây là giải pháp lâu dài hiệu quả ở vùng đất phèn nặng; xem [nuôi tôm ao bạt hay ao đất](/vi/blog/nuoi-tom-ao-bat-hay-ao-dat-so-sanh).
6. **Đào mương thoát phèn quanh bờ** ở vùng phèn nặng để gom nước rửa phèn ra khỏi ao.
7. **Xử lý nước trước khi thả giống:** sau khi cấp nước, có thể dùng chất tạo phức để giảm kim loại hòa tan, ví dụ **EDTA 99**: theo nhãn, trước khi thả giống dùng 3 kg/1.000 m³ nước, hòa nước tạt đều, mở quạt.

## Kiểm soát phèn trong lúc đang nuôi
1. **Theo dõi pH, kiềm sau mỗi trận mưa**, đặc biệt mưa đầu mùa.
2. **Rải vôi quanh bờ trước và sau mưa** (CaCO₃ hoặc dolomite) để trung hòa nước chảy từ bờ xuống ao.
3. **Xả bớt nước mặt** sau mưa lớn vì nước mưa và nước phèn thường nằm ở tầng mặt.
4. **Bổ sung khoáng, nâng kiềm** khi kiềm giảm, ví dụ **MIX 79** theo nhãn khi cần tăng độ kiềm dùng 5 kg/1.500 m³ nước, liên tục 2 ngày, tạt chiều tối.
5. **Dùng chất giải độc phèn khi cần:** **EDTA 99** theo nhãn trong quá trình nuôi dùng 3 kg/3.000 m³ nước, sử dụng sáng sớm hoặc chiều mát.
6. **Tăng oxy** khi nước có phèn, vì sắt hòa tan bị oxy hóa cũng tiêu tốn oxy.

### Lưu ý khi dùng vôi trong ao đang nuôi
- Không tạt vôi sống (CaO) trực tiếp khi có tôm vì làm pH tăng đột ngột.
- Không bón vôi liều cao vào buổi chiều khi pH nước đã cao.
- Đo pH trước và sau khi bón để điều chỉnh liều cho lần sau.

### Đất phèn hoạt động và phèn tiềm tàng
Đất phèn có hai tầng cần phân biệt. **Phèn tiềm tàng** là tầng đất sâu, thường ngập nước, chứa pyrit chưa bị oxy hóa nên chưa chua. **Phèn hoạt động** là tầng pyrit đã gặp không khí, bị oxy hóa, tạo axit và kim loại hòa tan. Mọi việc làm đất như đào sâu, phơi khô kéo dài đều có thể biến phèn tiềm tàng thành phèn hoạt động. Vì vậy ở vùng phèn, nguyên tắc là giữ tầng phèn tiềm tàng luôn ngập hoặc không đụng tới, và chỉ xử lý lớp đất mặt.

## Bảng kiểm tra nhanh sau mưa ở vùng đất phèn
| Kiểm tra | Hành động nếu bất thường |
|---|---|
| pH nước giảm rõ so với trước mưa | Rải vôi bờ, bổ sung kiềm, xả nước mặt |
| Độ kiềm giảm | Bổ sung khoáng, CaCO₃, dolomite |
| Có váng vàng đỏ mép ao | Vớt váng, tăng quạt, cân nhắc EDTA theo nhãn |
| Tôm giảm ăn, dạt bờ | Giảm ăn, tăng oxy, tìm thêm nguyên nhân |

Đọc thêm [quản lý khí độc ao nuôi mùa mưa](/vi/blog/quan-ly-khi-doc-ao-nuoi-mua-mua) và [cải tạo ao sau thu hoạch](/vi/blog/cai-tao-ao-sau-thu-hoach-nuoi-tom).

## Sai lầm thường gặp ở vùng đất phèn
1. **Nạo vét quá sâu** khi cải tạo, đưa tầng phèn tiềm tàng lên mặt.
2. **Phơi đáy quá lâu ở đất phèn nặng**, làm pyrit bị oxy hóa nhiều hơn; cần cân nhắc thời gian phơi phù hợp và rửa phèn kỹ sau đó.
3. **Chỉ bón vôi đáy mà bỏ qua bờ ao**, trong khi nước mưa rửa phèn từ bờ là nguồn chính trong vụ nuôi.
4. **Không đo pH đất**, bón vôi theo cảm tính, thừa hoặc thiếu.
5. **Xả nước rửa phèn ra kênh cấp chung**, ảnh hưởng các ao khác và chính ao mình khi lấy nước lại.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Làm sao biết ao tôm bị phèn?
Dựa vào pH nước thấp, nhất là sau mưa, kiềm giảm nhanh, nước trong khó gây màu, có váng vàng đỏ ở mép ao và đất bờ có vệt vàng. Đo pH đất sẽ khẳng định.

### Rửa phèn bao nhiêu lần là đủ?
Tùy mức độ phèn. Thường ngâm, xả nhiều lần đến khi pH nước ngâm ổn định ở mức chấp nhận được. Nên đo pH sau mỗi lần ngâm để quyết định.

### Có nên dùng vôi sống để xử lý phèn?
Vôi sống chỉ dùng khi ao trống trong giai đoạn cải tạo. Khi ao có tôm, dùng CaCO₃ hoặc dolomite để tránh pH tăng đột ngột.

### EDTA có tác dụng gì với ao phèn?
EDTA là chất tạo phức, liên kết với ion kim loại như sắt, nhôm hòa tan, giúp giảm độc tính của chúng trong nước. Dùng theo đúng liều trên nhãn sản phẩm.

### Ao lót bạt có hết bị phèn không?
Lót bạt toàn bộ hạn chế rất nhiều phèn từ đất. Tuy nhiên nước cấp lấy từ kênh vùng phèn vẫn có thể mang phèn vào, nên vẫn cần xử lý nước cấp.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'thiet-ke-trai-nuoi-tom-ao-lang-ao-xu-ly', topic: 'technique', daysAgo: 0, date: `${DAY}09:30:00+07:00`,
    title: L('Thiết kế trại nuôi tôm: ao lắng, ao nuôi, ao xử lý thải hợp lý'),
    excerpt: L('Thiết kế trại nuôi tôm thâm canh: các loại ao cần có, phân bổ diện tích ao lắng, ao nuôi, ao xử lý thải, kênh cấp thoát, hố xi phông và an toàn sinh học.'),
    body: L(
`Một trại nuôi tôm thâm canh được thiết kế tốt cần tách riêng **đường nước sạch** (lấy nước, lắng, xử lý, cấp vào ao nuôi) và **đường nước thải** (xi phông, xả đáy, ao chứa thải, xử lý trước khi ra môi trường). Bên cạnh ao nuôi, trại cần dành phần diện tích đáng kể cho ao lắng, ao xử lý nước và ao chứa thải. Thiết kế đúng từ đầu giúp chủ động nước, giảm rủi ro dịch bệnh và đáp ứng yêu cầu bảo vệ môi trường.

## Các thành phần của một trại nuôi tôm
| Hạng mục | Chức năng |
|---|---|
| Kênh, cống lấy nước | Đưa nước từ nguồn vào trại, có lưới chắn rác, cá tạp |
| Ao lắng thô | Lắng phù sa, chất lơ lửng |
| Ao xử lý (ao sẵn sàng) | Diệt giáp xác, sát trùng, cân bằng chỉ tiêu nước |
| Ao, bể ương (nếu nuôi 2 giai đoạn) | Ương tôm giống tháng đầu |
| Ao nuôi | Nuôi thương phẩm, có hố xi phông, hệ thống quạt |
| Kênh, ống thoát nước thải | Tách riêng với kênh cấp |
| Ao chứa thải, ao xử lý bùn | Lắng bùn, xử lý nước thải trước khi xả |
| Khu kho, nhà điều hành, máy phát | Bảo quản thức ăn, thuốc; điện dự phòng |
| Hàng rào, lưới chim, hố sát trùng | An toàn sinh học |

## Phân bổ diện tích
Không có một tỷ lệ áp dụng cho mọi trại; tỷ lệ phụ thuộc chất lượng nguồn nước, mật độ nuôi và mức độ tuần hoàn nước. Nguyên tắc chung:

1. **Nuôi càng thâm canh, càng cần nhiều ao lắng, ao xử lý và ao chứa thải** để chủ động nước khi vùng có dịch hoặc nguồn nước xấu.
2. **Thể tích nước dự trữ đã xử lý** nên đủ để bù nước cho ao nuôi trong nhiều ngày mà không phải lấy nước trực tiếp từ kênh.
3. **Ao chứa thải** đủ lớn để lắng bùn từ xi phông và nước xả đáy.

Nhiều mô hình thâm canh dành một phần lớn diện tích, có khi tới một phần ba hoặc hơn, cho ao lắng, ao xử lý và ao chứa thải. Hãy tính theo nhu cầu nước thực tế của trại và tham khảo kỹ thuật viên.

## Thiết kế ao nuôi
1. **Hình dạng:** ao vuông bo góc hoặc ao tròn giúp dòng nước xoay đều, gom chất thải về giữa.
2. **Diện tích:** ao nhỏ dễ quản lý hơn; nhiều trại thâm canh chọn ao vài trăm đến vài nghìn m².
3. **Độ sâu:** đủ sâu để ổn định nhiệt độ; mức nước cụ thể tùy mô hình.
4. **Đáy dốc về hố xi phông giữa ao**, có ống xả đáy dẫn ra kênh thải.
5. **Lót bạt** (toàn bộ hoặc bờ) ở vùng đất phèn, đất cát, đất dễ rò rỉ; xem [xử lý phèn ao nuôi tôm](/vi/blog/xu-ly-phen-ao-nuoi-tom).
6. **Bố trí quạt nước** tạo dòng chảy vòng, kết hợp sục khí đáy; xem [quản lý đáy ao bạt, bố trí quạt](/vi/blog/quan-ly-day-ao-bat-nuoi-tom-the-xi-phong-quat-nuoc).
7. **Mái che, nhà màng** cho ao ương hoặc ao nuôi ở vùng mưa nhiều, mùa lạnh.

## Đường nước: quy trình từ nguồn đến ao nuôi
1. Lấy nước qua lưới lọc vào **ao lắng**, để lắng vài ngày.
2. Bơm sang **ao xử lý**: diệt giáp xác, sát trùng. Ví dụ **BEN BKC** theo nhãn: chuẩn bị ao dùng 1,5 lít/1.000 m³ nước, để 2–3 ngày.
3. Cân bằng pH, độ kiềm, độ mặn; khử kim loại khi cần, ví dụ **EDTA 99** theo nhãn trước khi thả giống 3 kg/1.000 m³ nước.
4. Gây màu, chạy vi sinh, rồi cấp sang ao nuôi qua túi lọc.

Chi tiết xem [xử lý nước trước khi thả giống tôm](/vi/blog/xu-ly-nuoc-truoc-khi-tha-giong-tom).

## Xử lý nước thải và bùn
- Bùn xi phông dẫn về ao chứa thải, để lắng; không xả trực tiếp ra kênh chung.
- Nước sau lắng có thể xử lý thêm bằng vi sinh, ao sinh học (thả cá, nhuyễn thể, rong) trước khi xả hoặc tái sử dụng.
- Ao bệnh phải được xử lý theo hướng dẫn của cơ quan thú y trước khi xả.

Cơ sở nuôi tôm nước lợ cần đáp ứng quy chuẩn về điều kiện vệ sinh thú y, bảo vệ môi trường hiện hành (ví dụ QCVN 02-19:2014/BNNPTNT) và quy định địa phương. Nếu hướng đến chứng nhận VietGAP, ASC, BAP, yêu cầu về xử lý thải càng chặt.

## An toàn sinh học trong thiết kế
- Hàng rào bao quanh trại, lưới chắn cua dưới chân bờ.
- Lưới, dây chắn chim trên ao.
- Hố hoặc khay sát trùng ở cổng ra vào, khu rửa dụng cụ riêng.
- Tách khu ương, khu nuôi, khu thải; đường đi một chiều nếu có thể.
- Kho thức ăn khô ráo, cách mặt đất; kho thuốc, hóa chất riêng.

Xem [phòng bệnh đốm trắng bằng an toàn sinh học](/vi/blog/phong-benh-dom-trang-tom-the-an-toan-sinh-hoc).

## Hệ thống điện và thiết bị
- **Điện ba pha** ổn định cho quạt nước, máy thổi khí, máy bơm.
- **Máy phát điện dự phòng** đủ công suất cho các thiết bị cấp oxy khi mất điện.
- **Tủ điện, dây dẫn** đặt nơi khô ráo, an toàn khi mưa; có thiết bị chống rò điện.
- **Bố trí quạt nước** theo diện tích và mật độ; tính công suất dư cho giai đoạn cuối vụ.

## Sai lầm thường gặp khi xây trại
1. Dồn hết đất làm ao nuôi, thiếu ao lắng và ao chứa thải.
2. Kênh cấp và kênh thải đi chung hoặc quá gần nhau.
3. Đáy ao không đủ dốc, hố xi phông nhỏ, chất thải không gom được.
4. Không tính đường vận chuyển thức ăn, thu hoạch, khiến xe và người phải đi qua bờ ao nuôi.

Cần tư vấn cho trại của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Trại nuôi tôm cần bao nhiêu diện tích ao lắng?
Tùy chất lượng nguồn nước, mật độ nuôi và lượng nước cần bù. Nguyên tắc là đủ nước đã xử lý để không phải lấy nước trực tiếp từ kênh trong nhiều ngày, nhất là khi vùng có dịch.

### Ao tròn hay ao vuông tốt hơn?
Ao tròn, ao vuông bo góc đều giúp gom chất thải về giữa. Ao tròn thường gom tốt hơn nhưng tốn diện tích đất hơn; lựa chọn tùy mặt bằng và chi phí.

### Có bắt buộc phải có ao chứa thải không?
Nên có. Ao chứa thải giúp lắng bùn, xử lý nước trước khi xả, hạn chế lây bệnh và ô nhiễm khu vực, đồng thời đáp ứng yêu cầu bảo vệ môi trường.

### Nên đặt khu ương ở đâu trong trại?
Gần nguồn nước đã xử lý và gần các ao nuôi để san tôm thuận tiện, nhưng tách khỏi khu chứa thải.

### Trại nhỏ có cần thiết kế như trại lớn không?
Quy mô nhỏ hơn nhưng nguyên tắc giống nhau: có ao lắng, xử lý nước, tách đường nước sạch và nước thải, giữ an toàn sinh học.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'mo-hinh-nuoi-tom-lua', topic: 'technique', daysAgo: 0, date: `${DAY}09:40:00+07:00`,
    title: L('Mô hình nuôi tôm – lúa: lịch thời vụ và kỹ thuật cơ bản'),
    excerpt: L('Mô hình nuôi tôm – lúa ở Đồng bằng sông Cửu Long: luân canh tôm mùa khô, lúa mùa mưa. Lịch thời vụ, cải tạo ruộng và mương, rửa mặn, chọn giống, quản lý nước.'),
    body: L(
`Mô hình nuôi tôm – lúa là hình thức luân canh trên cùng một ruộng ở vùng ven biển Đồng bằng sông Cửu Long: **mùa khô** nước mặn, lợ vào ruộng thì nuôi tôm (chủ yếu tôm sú, quảng canh cải tiến); **mùa mưa** nước ngọt rửa mặn thì trồng lúa chịu mặn, có thể nuôi xen tôm càng xanh. Mô hình tận dụng điều kiện tự nhiên, ít dùng hóa chất, giảm rủi ro so với độc canh, nhưng thành công phụ thuộc nhiều vào lịch thời vụ, cải tạo ruộng và rửa mặn đúng lúc.

## Ưu điểm và hạn chế
| Ưu điểm | Hạn chế |
|---|---|
| Thích ứng với xâm nhập mặn theo mùa | Phụ thuộc thời tiết, lượng mưa, độ mặn từng năm |
| Lúa tận dụng chất thải từ vụ tôm, tôm tận dụng gốc rạ, thức ăn tự nhiên | Năng suất tôm thấp hơn nuôi thâm canh |
| Ít dùng thuốc, hóa chất; sản phẩm dễ hướng tới sạch, hữu cơ | Rửa mặn không đủ, lúa dễ bị chết, giảm năng suất |
| Giảm rủi ro dịch bệnh so với nuôi tôm liên tục | Cần hệ thống thủy lợi, cống bọng đồng bộ trong vùng |

## Lịch thời vụ tham khảo
Lịch cụ thể khác nhau theo từng tỉnh, từng năm và hướng dẫn của ngành nông nghiệp địa phương. Nguyên tắc chung:

1. **Đầu mùa khô:** sau thu hoạch lúa, cải tạo ruộng, lấy nước mặn, thả tôm.
2. **Cuối mùa khô, đầu mùa mưa:** thu hoạch tôm trước khi mưa nhiều làm độ mặn giảm.
3. **Mùa mưa:** rửa mặn bằng nước mưa, xuống giống lúa khi độ mặn trên ruộng đã giảm đến mức giống lúa chịu được.
4. **Trong vụ lúa:** có thể nuôi xen tôm càng xanh ở mương và ruộng.

Bà con nên theo dõi lịch xuống giống và bản tin độ mặn của địa phương để chọn thời điểm.

## Cải tạo ruộng và mương bao
1. **Mương bao:** đào quanh ruộng làm nơi trú cho tôm khi nước trên trảng ruộng cạn, nóng. Mương cần đủ sâu, bờ chắc, không rò rỉ.
2. **Bờ bao:** cao và chắc để giữ nước, chống tràn khi triều cường.
3. **Nạo vét bùn mương**, phơi đáy, bón vôi trước vụ tôm. Vùng đất phèn xem [xử lý phèn ao nuôi tôm](/vi/blog/xu-ly-phen-ao-nuoi-tom); có thể dùng **EDTA 99** theo nhãn trước khi thả giống 3 kg/1.000 m³ nước để giảm kim loại hòa tan.
4. **Cống lấy, thoát nước** có lưới chắn để ngăn cá tạp, giáp xác hoang dã.
5. **Diệt tạp** trong mương trước khi thả giống.

## Kỹ thuật vụ tôm
### Chọn và thả giống
- Chọn tôm giống đã xét nghiệm PCR âm tính các bệnh chính: [xét nghiệm PCR tôm giống](/vi/blog/xet-nghiem-pcr-tom-giong-xet-benh-gi).
- Ương tôm trong ao nhỏ hoặc vèo 2–4 tuần trước khi thả ra ruộng giúp tăng tỷ lệ sống (cách làm tương tự [nuôi tôm 2 giai đoạn](/vi/blog/nuoi-tom-2-giai-doan-uong-tom-giong)).
- Mật độ thả thấp, phù hợp quảng canh cải tiến và khả năng cung cấp thức ăn tự nhiên của ruộng; tham khảo khuyến cáo địa phương.
- Thuần độ mặn, nhiệt độ trước khi thả; có thể tạt **VITA C TAT NEW** theo nhãn 5 kg/2.000 m³ nước, 30 phút trước khi thả.

### Quản lý nước và thức ăn
- Giữ mực nước trên trảng ruộng ổn định; mùa nắng nóng tăng mực nước để giảm nhiệt.
- Theo dõi độ mặn, pH, độ kiềm định kỳ, nhất là khi có mưa trái mùa.
- Thức ăn tự nhiên là chính; bổ sung thức ăn công nghiệp khi tôm lớn hoặc mật độ cao hơn, cho ăn theo sàng.
- Thay nước theo con nước, qua lưới lọc, tránh lấy nước khi vùng có dịch.

### Theo dõi sức khỏe tôm trên ruộng
- Kiểm tra tôm ở mương bao vào sáng sớm: tôm nổi đầu, dạt bờ là dấu hiệu thiếu oxy hoặc môi trường xấu.
- Đặt vài sàng ăn ở mương để theo dõi sức ăn, kích cỡ tôm.
- Chài kiểm tra định kỳ để ước lượng tỷ lệ sống: [ước lượng tỷ lệ sống và sản lượng tôm](/vi/blog/uoc-luong-ty-le-song-san-luong-tom).
- Khi tôm chết bất thường, lấy mẫu gửi xét nghiệm và báo cán bộ thú y, không xả nước ra kênh chung.

## Chuyển sang vụ lúa
1. **Thu hoạch tôm** dứt điểm trước khi rửa mặn.
2. **Rửa mặn:** giữ nước mưa trên ruộng rồi xả, lặp lại nhiều lần; đo độ mặn bằng khúc xạ kế hoặc máy đo.
3. **Chọn giống lúa chịu mặn** theo khuyến cáo của địa phương.
4. **Gieo, cấy khi độ mặn đã giảm** đến ngưỡng an toàn cho giống lúa đã chọn.
5. **Hạn chế thuốc bảo vệ thực vật** trong vụ lúa, nhất là khi nuôi xen tôm càng xanh, vì thuốc có thể gây độc cho tôm và tồn dư trong đất ảnh hưởng vụ tôm sau.

Tham khảo thêm [kỹ thuật nuôi tôm càng xanh ao đất](/vi/blog/ky-thuat-nuoi-tom-cang-xanh-ao-dat) và [độ mặn ao tôm: cách đo và điều chỉnh](/vi/blog/do-do-man-va-dieu-chinh-do-man-ao-tom).

## Sai lầm thường gặp trong mô hình tôm – lúa
1. **Thả tôm quá dày** so với khả năng cung cấp thức ăn tự nhiên của ruộng, tôm chậm lớn và dễ bệnh.
2. **Không cải tạo mương** trước vụ tôm; bùn, chất hữu cơ tích tụ làm môi trường xấu.
3. **Rửa mặn chưa đủ** đã xuống giống lúa, lúa chết hoặc giảm năng suất.
4. **Kéo dài vụ tôm** khi mưa đã nhiều, độ mặn giảm đột ngột làm tôm sốc.
5. **Lấy nước khi vùng có dịch**, không có lưới lọc ở cống.

## Liên kết vùng để tăng hiệu quả
Tôm – lúa phụ thuộc vào hệ thống thủy lợi chung. Khi các hộ trong vùng cùng lịch thời vụ, cùng lấy nước và rửa mặn theo kế hoạch của địa phương, việc quản lý nước dễ hơn và hạn chế lây lan dịch bệnh. Tham gia tổ hợp tác, hợp tác xã còn giúp tiếp cận giống tốt, tiêu thụ sản phẩm thuận lợi hơn.

Cần tư vấn cho ruộng nuôi của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Mô hình tôm – lúa nuôi tôm gì là chủ yếu?
Vụ tôm mùa khô thường nuôi tôm sú quảng canh cải tiến; một số nơi nuôi tôm thẻ. Trong vụ lúa có thể nuôi xen tôm càng xanh ở nước ngọt.

### Khi nào thì cấy lúa được sau vụ tôm?
Khi độ mặn trên ruộng đã giảm đến mức giống lúa chọn có thể chịu được, sau khi rửa mặn bằng nước mưa. Nên đo độ mặn thực tế và theo khuyến cáo địa phương.

### Mương bao cần sâu bao nhiêu?
Mương cần đủ sâu để tôm trú khi nước ruộng cạn và nắng nóng. Kích thước cụ thể tùy địa hình, diện tích ruộng; tham khảo cán bộ khuyến nông.

### Có cần cho tôm ăn thức ăn công nghiệp không?
Tôm – lúa chủ yếu dựa vào thức ăn tự nhiên. Có thể bổ sung thức ăn công nghiệp khi tôm lớn, cho ăn theo sàng để tránh dư thừa.

### Vì sao phải hạn chế thuốc trừ sâu trong vụ lúa?
Thuốc trừ sâu có thể gây độc cho tôm càng xanh nuôi xen và tồn dư trong đất, ảnh hưởng vụ tôm tiếp theo.
`),
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ky-thuat-nuoi-ca-tra-thuong-pham-ao-dat', topic: 'technique', daysAgo: 0, date: `${DAY}09:50:00+07:00`,
    title: L('Kỹ thuật nuôi cá tra thương phẩm trong ao đất'),
    excerpt: L('Kỹ thuật nuôi cá tra thương phẩm trong ao đất: chuẩn bị ao, chọn giống, thức ăn và FCR, quản lý nước, phòng bệnh gan thận mủ, xuất huyết và thu hoạch.'),
    body: L(
`Cá tra (*Pangasianodon hypophthalmus*) là đối tượng nuôi chủ lực ở Đồng bằng sông Cửu Long, chủ yếu nuôi thâm canh trong **ao đất sâu, gần sông lớn** để thay nước thuận tiện. Một vụ nuôi thương phẩm thường kéo dài khoảng 6–8 tháng tùy cỡ giống và cỡ thu hoạch. Thành công phụ thuộc vào con giống khỏe, thức ăn và FCR, quản lý nước và phòng các bệnh thường gặp như gan thận mủ, xuất huyết.

## Chuẩn bị ao nuôi
1. **Vị trí:** gần nguồn nước sạch, chủ động cấp thoát; tránh nơi có nguồn thải công nghiệp, sinh hoạt.
2. **Ao:** ao đất, bờ chắc, đủ sâu (ao nuôi cá tra thường sâu hơn nhiều so với ao nuôi tôm), có cống cấp và cống thoát riêng.
3. **Cải tạo:** tháo cạn, nạo vét bùn, bón vôi, phơi đáy; diệt cá tạp, sinh vật gây hại.
4. **Cấp nước** qua lưới lọc, để ổn định vài ngày rồi thả cá.

## Chọn cá giống
- Mua ở cơ sở uy tín, có nguồn gốc, đã kiểm dịch.
- Cá đồng cỡ, bơi khỏe, phản xạ nhanh, không xây xát, không dị hình, không có dấu hiệu xuất huyết.
- Kiểm tra ký sinh trùng mang, da khi có điều kiện; xem [ký sinh trùng trên cá](/vi/blog/ky-sinh-trung-tren-ca-trung-banh-xe-san-la-mang).
- Tắm cá bằng nước muối loãng hoặc theo hướng dẫn cán bộ thú y trước khi thả nếu cần.
- Thả cá lúc trời mát, cân bằng nhiệt độ trước khi thả.

## Mật độ và thời gian nuôi
Mật độ thả cá tra thâm canh khá cao và khác nhau theo độ sâu ao, khả năng thay nước và cỡ giống. Mật độ càng cao, yêu cầu quản lý nước và thức ăn càng chặt. Nên tham khảo khuyến cáo của ngành thủy sản địa phương và tính theo khả năng chịu tải của ao.

## Thức ăn và FCR
| Giai đoạn | Thức ăn | Lưu ý |
|---|---|---|
| Cá nhỏ | Thức ăn viên nổi, đạm cao hơn | Chia nhiều cữ |
| Cá lớn | Thức ăn viên nổi, đạm thấp dần | Cho ăn theo sức ăn thực tế |
| Thời tiết xấu, cá bệnh | Giảm lượng ăn | Theo dõi kỹ cá nổi đầu |

Cách tính lượng ăn theo trọng lượng: [cách tính lượng thức ăn cho cá nuôi ao](/vi/blog/cach-tinh-luong-thuc-an-cho-ca-nuoi-ao).

FCR (hệ số chuyển đổi thức ăn) = tổng thức ăn ÷ tổng sản lượng tăng thêm. FCR thấp giúp giảm chi phí đáng kể vì thức ăn chiếm phần lớn giá thành. Để giảm FCR:
1. Dùng thức ăn đạt chất lượng, bảo quản khô ráo.
2. Cho ăn đúng giờ, quan sát cá ăn, ngưng khi cá ăn chậm lại.
3. Giữ môi trường tốt, oxy đủ.
4. Hỗ trợ tiêu hóa bằng lợi khuẩn trộn thức ăn, ví dụ **BIOTIC 99** (nhãn ghi dùng cho tôm cá; bổ sung hằng ngày 3 ml/kg thức ăn).

## Quản lý nước
- **Thay nước** định kỳ theo thủy triều, lượng thay tùy mật độ và chất lượng nước. Xem [thay nước ao nuôi cá: khi nào, bao nhiêu](/vi/blog/thay-nuoc-ao-nuoi-ca-khi-nao-bao-nhieu).
- **Theo dõi oxy, pH, NH₃** nhất là giai đoạn cá lớn, khi lượng ăn nhiều.
- **Xử lý khi cá nổi đầu:** giảm ăn, tăng thay nước, sục khí; xem [cá nổi đầu thiếu oxy](/vi/blog/ca-noi-dau-thieu-oxy-nguyen-nhan-cach-xu-ly).
- **Định kỳ hút bùn đáy** ở các ao nuôi lâu năm.

## Phòng bệnh thường gặp
| Bệnh | Tác nhân | Thời điểm hay gặp |
|---|---|---|
| Gan thận mủ | Vi khuẩn *Edwardsiella ictaluri* | Khi nhiệt độ nước giảm, mùa nước lũ |
| Xuất huyết | Vi khuẩn *Aeromonas hydrophila* | Giao mùa, môi trường xấu |
| Trắng mang, trắng gan | Nhiều nguyên nhân | Môi trường biến động |
| Ký sinh trùng | Trùng bánh xe, sán lá… | Cá giống, mật độ cao |

Biện pháp phòng chính:
1. Chọn giống tốt, đã kiểm dịch.
2. Không cho ăn dư, giữ nước sạch.
3. Bổ sung chất hỗ trợ gan khi cá ăn nhiều hoặc giao mùa, ví dụ **LIVER - MAX** (nhãn ghi dùng cho tôm, cá; trộn 10 ml/kg thức ăn).
4. Vớt cá chết, xử lý đúng cách, không vứt xuống kênh.
5. Khi cá bệnh, lấy mẫu chẩn đoán; chỉ dùng thuốc kháng sinh khi có chỉ định của cán bộ thú y, tuân thủ thời gian ngưng thuốc.

Chi tiết từng bệnh: [bệnh gan thận mủ cá tra](/vi/blog/benh-gan-than-mu-ca-tra-dau-hieu-cach-phong), [bệnh xuất huyết đốm đỏ trên cá](/vi/blog/benh-xuat-huyet-dom-do-tren-ca-nguyen-nhan-cach-phong).

## Thu hoạch
1. Ngưng cho ăn trước khi thu theo hướng dẫn kỹ thuật để cá rỗng ruột, giảm hao hụt khi vận chuyển.
2. Đảm bảo **thời gian ngưng thuốc** đã hết với mọi thuốc, kháng sinh đã dùng; nhà máy chế biến thường kiểm tra dư lượng.
3. Thu cá lúc mát, thao tác nhanh, tránh xây xát.
4. Ghi chép đầy đủ nhật ký nuôi để truy xuất nguồn gốc, đáp ứng yêu cầu VietGAP, ASC, BAP nếu tham gia chứng nhận.

## Nhật ký nuôi cá tra cần ghi gì?
| Nội dung | Mục đích |
|---|---|
| Ngày thả, số lượng, cỡ giống, nguồn gốc | Truy xuất nguồn gốc, tính tỷ lệ sống |
| Lượng thức ăn mỗi ngày, loại thức ăn | Tính FCR, kiểm soát chi phí |
| Chỉ tiêu nước, lượng nước thay | Phát hiện bất thường sớm |
| Cá chết, dấu hiệu bệnh | Phát hiện dịch bệnh |
| Thuốc, chế phẩm đã dùng, ngày ngưng | Đảm bảo không tồn dư khi thu hoạch |
| Kết quả cân mẫu định kỳ | Theo dõi tăng trọng, điều chỉnh khẩu phần |

## Sai lầm thường gặp
1. Cho ăn theo thói quen, không theo sức ăn thực tế, làm FCR tăng.
2. Chậm thay nước khi cá lớn, lượng ăn nhiều.
3. Dùng kháng sinh khi chưa chẩn đoán, không theo dõi thời gian ngưng thuốc.
4. Không hút bùn đáy các ao nuôi nhiều năm liên tục.

Cần tư vấn cho ao của mình? Gọi hotline 1900 252 667 để kỹ thuật viên Thủy Sản Tím tư vấn.

## Câu hỏi thường gặp

### Nuôi cá tra bao lâu thì thu hoạch?
Thường khoảng 6–8 tháng, tùy cỡ cá giống, mật độ, thức ăn và cỡ cá thương phẩm mà nhà máy, thương lái yêu cầu.

### Ao nuôi cá tra cần sâu bao nhiêu?
Ao nuôi cá tra thâm canh thường sâu, nhiều ao trên 3 m nước. Độ sâu cụ thể tùy địa hình và khả năng thay nước.

### Làm sao giảm FCR khi nuôi cá tra?
Dùng thức ăn chất lượng, cho ăn đúng lượng, giữ môi trường tốt, giảm stress và hỗ trợ tiêu hóa. Theo dõi tăng trọng định kỳ để điều chỉnh khẩu phần.

### Bệnh gan thận mủ hay xảy ra khi nào?
Thường xuất hiện khi nhiệt độ nước giảm, mùa nước lũ và khi môi trường xấu. Nên tăng cường quản lý nước và hỗ trợ sức khỏe cá trước các giai đoạn này.

### Có được dùng kháng sinh khi nuôi cá tra không?
Chỉ dùng kháng sinh được phép, khi có chẩn đoán và chỉ định của cán bộ thú y, đúng liều và tuân thủ thời gian ngưng thuốc trước thu hoạch để tránh tồn dư.
`),
  },
];
