'use strict';
/**
 * Bản đồ từ khóa SEO tiếng Việt (nguồn: docs/seo-tu-khoa.md).
 * t  = <title> ≤ 60 ký tự, từ khóa chính đứng đầu
 * d  = meta description 140–160 ký tự
 * kw = từ khóa chính · kw2 = từ khóa phụ
 * Chỉ áp cho bản tiếng Việt; EN/ZH giữ cách sinh tự động.
 * Không dùng lời quảng cáo chữa bệnh ("trị dứt điểm", "100%", "số 1").
 */

const pages = {
  home: {
    t: 'Thuốc thủy sản, men vi sinh nuôi tôm cá | Thủy Sản Tím',
    d: 'Thuốc thủy sản, men vi sinh, vi sinh xử lý đáy, khoáng tạt, vitamin C, bổ gan cho tôm thẻ, tôm sú, cá tra. Tư vấn kỹ thuật miễn phí, giao hàng toàn quốc.',
    kw: 'thuốc thủy sản',
    kw2: ['men vi sinh nuôi tôm', 'chế phẩm sinh học thủy sản', 'thuốc nuôi tôm', 'thuốc thủy sản TP.HCM'],
  },
  products: {
    t: 'Sản phẩm thuốc thủy sản cho tôm, cá | Thủy Sản Tím',
    d: 'Danh mục 19 chế phẩm thủy sản: sát trùng, xử lý tảo, vi sinh xử lý đáy, khoáng tạt, vitamin C, men vi sinh, bổ gan cho tôm thẻ, tôm sú, cá. Giao toàn quốc.',
    kw: 'sản phẩm thuốc thủy sản',
    kw2: ['chế phẩm nuôi tôm', 'giá thuốc thủy sản', 'mua thuốc thủy sản online'],
  },
  diseases: {
    t: 'Tra cứu bệnh tôm, cá: dấu hiệu và cách phòng',
    d: 'Tra cứu bệnh tôm thẻ, tôm sú, cá tra thường gặp: hoại tử gan tụy, đốm trắng, phân trắng, EHP, mềm vỏ, khí độc NH3/NO2. Dấu hiệu, nguyên nhân, cách phòng.',
    kw: 'bệnh tôm thẻ',
    kw2: ['bệnh trên tôm', 'bệnh cá tra', 'dấu hiệu bệnh tôm', 'cách phòng bệnh tôm'],
  },
  blog: {
    t: 'Kỹ thuật nuôi tôm thẻ, tôm sú, ao bạt | Thủy Sản Tím',
    d: 'Kỹ thuật nuôi tôm thẻ chân trắng, tôm sú, ao bạt: chuẩn bị ao, gây màu nước, quản lý pH, kiềm, khí độc, tảo, phòng bệnh. Kinh nghiệm thực tế từ kỹ thuật viên.',
    kw: 'kỹ thuật nuôi tôm thẻ',
    kw2: ['kinh nghiệm nuôi tôm', 'nuôi tôm ao bạt', 'quản lý ao tôm'],
  },
  contact: {
    t: 'Liên hệ Thủy Sản Tím – Hotline 1900 252 667',
    d: 'Liên hệ Công ty TNHH Thủy Sản Tím: hotline 1900 252 667, 295/30 Tân Kỳ Tân Quý, Tân Sơn Nhì, TP.HCM. Tư vấn kỹ thuật nuôi tôm cá, báo giá, đăng ký đại lý.',
    kw: 'Thủy Sản Tím',
    kw2: ['đại lý thuốc thủy sản', 'mua thuốc thủy sản TP.HCM', 'tư vấn nuôi tôm'],
  },
};

const categories = {
  'sat-trung': {
    diseases: ['dom-trang-wssv', 'vi-bao-tu-trung-ehp', 'xuat-huyet-ca'],
    t: 'Thuốc sát trùng ao nuôi tôm, cá | Thủy Sản Tím',
    d: 'Thuốc sát trùng nguồn nước ao nuôi tôm, cá: BKC, iodine (PVP), glutaraldehyde. Giúp giảm vi khuẩn, nấm, nguyên sinh động vật trong nước. Giao hàng toàn quốc.',
    h1: 'Thuốc sát trùng ao nuôi tôm, cá',
    kw: 'thuốc sát trùng ao tôm',
    kw2: ['BKC thủy sản', 'iodine thủy sản', 'diệt khuẩn nước ao nuôi', 'sát trùng nước ao'],
    intro: 'Sát trùng nguồn nước là bước nền khi chuẩn bị ao và trong quá trình nuôi: giúp giảm vi khuẩn, nấm, nguyên sinh động vật gây hại trong nước ao tôm, cá. Nhóm này gồm BKC (benzalkonium chloride), iodine dạng PVP và glutaraldehyde, liều dùng ghi rõ theo m³ nước. Sau khi sát trùng 2–3 ngày nên bổ sung lại vi sinh để ổn định hệ vi sinh có lợi trong ao.',
  },
  'xu-ly-nuoc-day': {
    diseases: ['khi-doc-nh3-no2', 'hoai-tu-gan-tuy-cap-ahpnd', 'phan-trang-wfd'],
    t: 'Xử lý nước, đáy ao tôm: vi sinh, yucca, cắt tảo',
    d: 'Chế phẩm xử lý nước và đáy ao tôm: vi sinh xử lý đáy, làm sạch nhớt bạt, yucca hấp thu khí độc NH3, xử lý tảo, EDTA giải độc phèn. Tư vấn liều theo ao miễn phí.',
    h1: 'Xử lý nước & đáy ao nuôi tôm',
    kw: 'xử lý đáy ao tôm',
    kw2: ['vi sinh xử lý đáy', 'xử lý khí độc ao tôm', 'nhớt bạt ao tôm', 'yucca thủy sản', 'cắt tảo ao tôm', 'EDTA xử lý phèn'],
    intro: 'Đáy ao bẩn, khí độc NH3, H2S, tảo phát triển quá mức và nước nhiễm phèn là những nguyên nhân hay làm tôm yếu, giảm ăn. Nhóm xử lý nước & đáy gồm vi sinh Bacillus phân hủy mùn bã hữu cơ, hỗ trợ làm sạch nhớt bạt; yucca hấp thu khí độc NH3; chế phẩm đồng xử lý tảo; EDTA giải độc phèn, kim loại nặng. Đo pH, kiềm, NH3, NO2 trước khi xử lý để chọn đúng sản phẩm và liều.',
  },
  'khoang-vitamin': {
    diseases: ['mem-vo', 'khi-doc-nh3-no2'],
    t: 'Khoáng tạt ao tôm, vitamin C chống sốc | Thủy Sản Tím',
    d: 'Khoáng tạt ao, canxi nước và vitamin C tạt cho tôm thẻ, tôm sú: hỗ trợ lột xác, tạo vỏ, hạn chế mềm vỏ, giảm stress khi thời tiết thay đổi. Giao toàn quốc.',
    h1: 'Khoáng tạt ao & vitamin C cho tôm',
    kw: 'khoáng tạt ao tôm',
    kw2: ['vitamin C tạt ao', 'chống sốc cho tôm', 'tôm mềm vỏ', 'canxi cho tôm', 'khoáng cho tôm thẻ'],
    intro: 'Tôm cần canxi, magie, phốt pho, kali từ môi trường để lột xác và cứng vỏ, nhất là ao độ mặn thấp và ao bạt thay nước nhiều. Nhóm khoáng & vitamin gồm khoáng tạt ao, canxi – kali dạng nước trộn ăn và vitamin C tạt ao giúp tôm giảm stress khi mưa, nắng gắt, sau lột hoặc khi nổi đầu. Nên tạt khoáng vào ban đêm, kết hợp kiểm tra độ kiềm thường xuyên.',
  },
  'men-vi-sinh': {
    diseases: ['phan-trang-wfd', 'vi-bao-tu-trung-ehp', 'hoai-tu-gan-tuy-cap-ahpnd'],
    t: 'Men vi sinh trộn thức ăn cho tôm, cá | Thủy Sản Tím',
    d: 'Men vi sinh, enzyme tiêu hóa trộn thức ăn cho tôm thẻ, tôm sú, cá: Bacillus nhiều chủng, amylase, protease. Hỗ trợ đường ruột, tiêu hóa, hạn chế phân trắng.',
    h1: 'Men vi sinh đường ruột cho tôm, cá',
    kw: 'men vi sinh cho tôm',
    kw2: ['men tiêu hóa cho tôm', 'men vi sinh trộn thức ăn', 'men đường ruột tôm', 'enzyme tiêu hóa thủy sản'],
    intro: 'Đường ruột khỏe giúp tôm, cá hấp thu thức ăn tốt, tăng trọng đều và giảm hệ số FCR. Nhóm men vi sinh gồm lợi khuẩn Bacillus dạng bột và dạng nước, cùng enzyme amylase, protease trộn vào thức ăn hằng ngày. Sử dụng định kỳ giúp hỗ trợ đường ruột, hạn chế phân lỏng, phân trắng, đứt khúc; trộn đều, ủ 15–30 phút rồi cho ăn.',
  },
  'gan-ruot': {
    diseases: ['hoai-tu-gan-tuy-cap-ahpnd', 'phan-trang-wfd', 'gan-than-mu-ca-tra'],
    t: 'Thuốc bổ gan tôm, acid hữu cơ đường ruột | Thủy Sản Tím',
    d: 'Bổ gan tôm cá với sorbitol, methionine, betaine; acid hữu cơ ổn định pH đường ruột; đạm cá, acid amin kích thích bắt mồi. Hỗ trợ gan tụy, tiêu hóa.',
    h1: 'Bổ gan & đường ruột cho tôm, cá',
    kw: 'thuốc bổ gan tôm',
    kw2: ['bổ gan cho tôm thẻ', 'gan tụy tôm', 'acid hữu cơ cho tôm', 'phân trắng tôm', 'đạm cá cho tôm'],
    intro: 'Gan tụy là cơ quan tiêu hóa và giải độc quan trọng nhất của tôm; gan yếu làm tôm chậm lớn, dễ mắc bệnh đường ruột, phân trắng. Nhóm bổ gan & đường ruột gồm sorbitol – methionine – betaine bồi bổ gan, acid hữu cơ ổn định pH đường ruột và đạm cá, acid amin giúp tôm ham ăn. Dùng định kỳ theo giai đoạn nuôi và tăng cường khi thời tiết bất lợi.',
  },
};

const products = {
  'ben-bkc': {
    diseases: ['dom-trang-wssv', 'xuat-huyet-ca'],
    t: 'BKC 50% sát trùng nguồn nước ao tôm – BEN BKC',
    d: 'BEN BKC chứa Benzalkonium chloride 50%, sát trùng nguồn nước ao tôm, cá; giúp giảm vi khuẩn, nấm, nguyên sinh động vật gây đen mang, vàng mang. Chai 1 lít.',
    kw: 'BKC sát trùng ao tôm',
    kw2: ['benzalkonium chloride thủy sản', 'thuốc sát trùng ao nuôi', 'đen mang vàng mang tôm', 'BKC 50%'],
    faq: [
      ['BEN BKC dùng liều bao nhiêu?', 'Chuẩn bị ao: 1,5 lít/1.000 m³ nước, để 2–3 ngày rồi thả giống. Trong quá trình nuôi: 0,5–1 lít/1.000 m³ nước, hòa nước gấp 100 lần rồi tạt đều khắp ao.'],
      ['Sau khi dùng BKC có cần bổ sung vi sinh không?', 'Nên bổ sung lại vi sinh xử lý nước sau khi sát trùng 2–3 ngày để ổn định hệ vi sinh có lợi trong ao.'],
    ],
  },
  'aqua-squick': {
    diseases: ['dom-trang-wssv', 'vi-bao-tu-trung-ehp'],
    t: 'Glutaraldehyde sát trùng, cắt tảo ao tôm – AQUA SQUICK',
    d: 'AQUA SQUICK chứa Glutaraldehyde 15%, sát trùng nguồn nước ao nuôi tôm, khử mùi hôi đáy ao và hỗ trợ quản lý mật độ tảo. Chai 1 lít, giao hàng toàn quốc.',
    kw: 'glutaraldehyde thủy sản',
    kw2: ['sát trùng ao tôm', 'cắt tảo ao tôm', 'khử mùi hôi đáy ao'],
    faq: [
      ['AQUA SQUICK dùng liều bao nhiêu?', 'Trước thả giống: 1 lít/2.000 m³ nước, trước 3–5 ngày. Trong quá trình nuôi: 1 lít/3.000–5.000 m³ nước, định kỳ 7–10 ngày/lần.'],
      ['Có dùng AQUA SQUICK khi trời mưa, nắng gắt không?', 'Không nên. Tùy sức khỏe tôm để điều chỉnh liều; mở quạt nước khi tạt để sản phẩm phân tán đều.'],
    ],
  },
  'vh-dio-99': {
    diseases: ['dom-trang-wssv', 'phan-trang-wfd'],
    t: 'Iodine sát trùng nước ao tôm, cá – VH-DIO 99',
    d: 'VH-DIO 99 chứa PVP Iodine 120 g/lít, sát trùng nguồn nước, giúp giảm vi khuẩn, nấm, nguyên sinh động vật gây hại trong ao tôm, cá. Chai 1 lít, giao toàn quốc.',
    kw: 'iodine thủy sản',
    kw2: ['PVP iodine cho tôm', 'sát trùng nước ao nuôi', 'thuốc diệt khuẩn ao tôm'],
    faq: [
      ['VH-DIO 99 khác BKC thế nào?', 'VH-DIO 99 dùng hoạt chất PVP Iodine, BEN BKC dùng Benzalkonium chloride. Cả hai đều sát trùng nguồn nước; kỹ thuật viên sẽ tư vấn luân phiên theo tình trạng ao.'],
      ['Dùng VH-DIO 99 vào lúc nào trong ngày?', 'Nên tạt vào buổi sáng khi trời nắng nhẹ, bật quạt nước để sản phẩm phân tán đều.'],
    ],
  },
  'ben-copper-500': {
    diseases: ['khi-doc-nh3-no2'],
    t: 'Thuốc xử lý tảo ao tôm gốc đồng – BEN COPPER 500',
    d: 'BEN COPPER 500 chứa Cu (dạng CuSO₄) 1.000 ppm, xử lý các loại tảo trong ao nuôi trồng thủy sản, giúp màu nước ổn định. Chai 1 lít, tư vấn liều theo ao miễn phí.',
    kw: 'thuốc xử lý tảo ao tôm',
    kw2: ['diệt tảo ao tôm', 'đồng sunfat thủy sản', 'ổn định màu nước ao', 'tảo lam ao tôm'],
    faq: [
      ['Khi nào cần xử lý tảo trong ao tôm?', 'Khi mật độ tảo quá dày, nước xanh đậm, pH dao động lớn giữa sáng và chiều hoặc xuất hiện tảo lam, tảo độc.'],
      ['Sau khi xử lý tảo cần làm gì?', 'Tăng cường quạt khí vì tảo tàn làm giảm oxy, sau đó bổ sung vi sinh xử lý đáy để phân hủy xác tảo.'],
    ],
  },
  'super-cut-alga': {
    diseases: ['khi-doc-nh3-no2'],
    t: 'Cắt tảo ao tôm dạng bột – SUPER CUT ALGA 250 g',
    d: 'SUPER CUT ALGA chứa Cu (dạng CuSO₄) 1.000 ppm trên nền zeolite, xử lý tảo trong ao nuôi thủy sản, giúp ổn định màu nước. Gói 250 g, giao hàng toàn quốc.',
    kw: 'cắt tảo ao tôm',
    kw2: ['xử lý tảo dày', 'thuốc diệt tảo ao nuôi', 'ổn định màu nước ao tôm'],
    faq: [
      ['SUPER CUT ALGA khác BEN COPPER 500 thế nào?', 'Cùng hàm lượng đồng 1.000 ppm; SUPER CUT ALGA ở dạng bột trên nền zeolite, BEN COPPER 500 ở dạng nước.'],
      ['Có cần quạt khí khi cắt tảo không?', 'Có. Tảo tàn làm giảm oxy hòa tan, cần chạy quạt nước liên tục và theo dõi tôm sau khi xử lý.'],
    ],
  },
  'edta-99': {
    diseases: ['mem-vo', 'khi-doc-nh3-no2'],
    t: 'EDTA giải độc phèn, kim loại nặng ao tôm – EDTA 99',
    d: 'EDTA 99 giúp giải độc phèn, kim loại nặng, thuốc trừ sâu tồn dư ở đáy ao, làm mềm nước, hỗ trợ ổn định pH cho ao nuôi tôm. Gói 3 kg, giao hàng toàn quốc.',
    kw: 'EDTA xử lý phèn ao tôm',
    kw2: ['giải độc phèn', 'giải độc kim loại nặng ao tôm', 'làm mềm nước ao nuôi', 'ao nhiễm phèn'],
    faq: [
      ['Khi nào nên dùng EDTA trong ao tôm?', 'Khi lấy nước mới từ vùng đất phèn, sau mưa lớn rửa trôi phèn, nước có độ cứng cao hoặc nghi nhiễm kim loại nặng.'],
      ['Nên dùng EDTA trước hay sau khi gây màu nước?', 'Thường xử lý EDTA sau khi lấy nước, trước khi gây màu; kỹ thuật viên sẽ tư vấn liều theo độ cứng và pH thực tế.'],
    ],
  },
  'clear-12h': {
    diseases: ['khi-doc-nh3-no2'],
    t: 'Vi sinh xử lý đáy ao, làm sạch nhớt bạt – CLEAR 12H',
    d: 'CLEAR 12H chứa 3 chủng Bacillus 1×10⁹ cfu/g, phân hủy mùn bã hữu cơ, giảm khí độc NH3, H2S, hỗ trợ làm sạch nhớt bạt ao tôm. Gói 227 g, giao hàng toàn quốc.',
    kw: 'vi sinh xử lý đáy ao',
    kw2: ['nhớt bạt ao tôm', 'xử lý khí độc NH3 H2S', 'vi sinh xử lý nước', 'vi sinh Bacillus cho ao tôm'],
    faq: [
      ['CLEAR 12H có làm sạch nhớt bạt không?', 'Sản phẩm hỗ trợ phân hủy mùn bã hữu cơ, thức ăn thừa, xác tảo – nguồn gây nhớt bạt, nhớt nước – khi dùng định kỳ kết hợp siphon đáy.'],
      ['Nên dùng vi sinh xử lý đáy vào lúc nào?', 'Nên dùng vào buổi tối hoặc sáng sớm, bật quạt nước để tăng oxy cho vi sinh hoạt động; không dùng cùng lúc với thuốc sát trùng.'],
    ],
  },
  rovazyme: {
    diseases: ['khi-doc-nh3-no2'],
    t: 'Vi sinh phân hủy mùn bã, cắt tảo Lablab – ROVAZYME',
    d: 'ROVAZYME chứa Bacillus 1×10⁹ cfu/g, phân hủy mùn bã hữu cơ, xác tảo, giảm NH3, H2S, mùi hôi đáy ao, hỗ trợ cắt tảo Lablab ao tôm. Gói 227 g, giao toàn quốc.',
    kw: 'vi sinh phân hủy mùn bã hữu cơ',
    kw2: ['tảo Lablab ao tôm', 'xử lý đáy ao tôm', 'giảm khí độc ao nuôi', 'xử lý mùi hôi đáy ao'],
    faq: [
      ['ROVAZYME có xử lý được tảo Lablab không?', 'ROVAZYME hỗ trợ làm giảm tảo độc và hỗ trợ cắt tảo Lablab nhờ cạnh tranh dinh dưỡng và phân hủy chất hữu cơ – nguồn dinh dưỡng của tảo.'],
      ['Có dùng ROVAZYME sau khi sát trùng được không?', 'Được, sau khi sát trùng 2–3 ngày để không ảnh hưởng đến vi sinh.'],
    ],
  },
  'vh-yucca-c': {
    diseases: ['khi-doc-nh3-no2'],
    t: 'Yucca hấp thu khí độc NH3 ao tôm – VH-YUCCA C',
    d: 'VH-YUCCA C chứa saponin từ Yucca schidigera 3%, hấp thu khí độc NH3 trong ao nuôi, dùng khi tôm nổi đầu do khí độc, cải thiện chất lượng nước. Chai 1 lít.',
    kw: 'yucca hấp thu khí độc',
    kw2: ['xử lý khí độc NH3 ao tôm', 'tôm nổi đầu do khí độc', 'yucca thủy sản dạng nước', 'giảm NH3 ao nuôi'],
    faq: [
      ['Tôm nổi đầu do khí độc có dùng VH-YUCCA C được không?', 'Được. Sản phẩm hấp thu nhanh khí độc NH3; cần đồng thời tăng quạt khí, kiểm tra oxy và giảm lượng thức ăn.'],
      ['Yucca có xử lý được NO2 không?', 'Yucca chủ yếu hấp thu NH3. Với NO2 cao, nên kết hợp vi sinh xử lý nước, giảm thức ăn và kiểm tra độ kiềm.'],
    ],
  },
  'mix-79': {
    diseases: ['mem-vo'],
    t: 'Khoáng tạt ao tôm, hỗ trợ lột xác – MIX 79',
    d: 'MIX 79 bổ sung khoáng P, Ca, Mg vào môi trường ao nuôi, giúp tôm lột xác đúng chu kỳ, vỏ cứng, thịt săn chắc, hạn chế mềm vỏ. Gói 5 kg, giao hàng toàn quốc.',
    kw: 'khoáng tạt ao tôm',
    kw2: ['tôm mềm vỏ', 'khoáng cho tôm thẻ', 'tôm lột xác', 'khoáng ao bạt'],
    faq: [
      ['Nên tạt khoáng vào lúc nào?', 'Nên tạt vào ban đêm, nhất là ngày tôm lột xác hoặc sau mưa, để tôm hấp thu khoáng tạo vỏ mới.'],
      ['Ao độ mặn thấp có cần tạt khoáng nhiều hơn không?', 'Thường cần bổ sung khoáng thường xuyên hơn vì nước ít khoáng tự nhiên; kỹ thuật viên sẽ tư vấn liều theo độ mặn và độ kiềm.'],
    ],
  },
  'vita-c-tat-new': {
    diseases: ['mem-vo', 'khi-doc-nh3-no2'],
    t: 'Vitamin C tạt ao chống sốc cho tôm – VITA C TAT NEW',
    d: 'VITA C TAT NEW là vitamin C tạt trực tiếp xuống ao, giúp tăng sức đề kháng, giảm stress, chống sốc cho tôm khi thời tiết thay đổi, sau lột. Gói 5 kg.',
    kw: 'vitamin C tạt ao',
    kw2: ['chống sốc cho tôm', 'giảm stress cho tôm', 'tôm sốc thời tiết', 'vitamin C cho tôm thẻ'],
    faq: [
      ['Khi nào nên tạt vitamin C cho tôm?', 'Khi thời tiết thay đổi đột ngột (mưa, nắng gắt), tôm mới lột, sau khi xử lý nước hoặc khi tôm có dấu hiệu sốc, nổi đầu.'],
      ['Vitamin C tạt có thay được việc trộn ăn không?', 'Tạt ao giúp giảm stress nhanh; trộn vitamin C vào thức ăn giúp duy trì sức đề kháng. Hai cách bổ trợ nhau.'],
    ],
  },
  'nb-biobest': {
    diseases: ['phan-trang-wfd', 'vi-bao-tu-trung-ehp'],
    t: 'Men vi sinh trộn thức ăn tôm 4 chủng – NB BIOBEST',
    d: 'NB BIOBEST chứa 4 chủng Bacillus 1×10⁹ cfu/g trộn thức ăn, hỗ trợ tiêu hóa, hấp thu, hạn chế bệnh đường ruột, phân trắng trên tôm. Gói 500 g, giao toàn quốc.',
    kw: 'men vi sinh trộn thức ăn tôm',
    kw2: ['men tiêu hóa cho tôm', 'men đường ruột tôm', 'phân trắng tôm', 'Bacillus subtilis cho tôm'],
    faq: [
      ['Trộn NB BIOBEST vào thức ăn thế nào?', 'Trộn đều với thức ăn, có thể dùng chất bao bọc, để 15–30 phút cho thấm rồi cho tôm ăn; dùng định kỳ hằng ngày hoặc theo hướng dẫn trên nhãn.'],
      ['Có dùng men vi sinh cùng kháng sinh được không?', 'Không nên dùng cùng lúc vì kháng sinh làm giảm lợi khuẩn; dùng lại men vi sinh sau khi kết thúc liệu trình.'],
    ],
  },
  prozym: {
    diseases: ['phan-trang-wfd'],
    t: 'Enzyme tiêu hóa cho tôm, cá – PROZYM',
    d: 'PROZYM bổ sung enzyme amylase, protease vào thức ăn, hỗ trợ tiêu hóa và hấp thu thức ăn, hạn chế trống đường ruột, phân trắng trên tôm. Gói 500 g.',
    kw: 'enzyme tiêu hóa cho tôm',
    kw2: ['men tiêu hóa tôm', 'trống đường ruột tôm', 'tăng hấp thu thức ăn', 'giảm FCR'],
    faq: [
      ['Enzyme tiêu hóa khác men vi sinh thế nào?', 'Enzyme (amylase, protease) trực tiếp giúp phân giải tinh bột, đạm; men vi sinh là lợi khuẩn sống cư trú trong ruột. Có thể dùng luân phiên hoặc kết hợp.'],
      ['Khi nào nên dùng PROZYM?', 'Khi tôm ăn yếu, đường ruột lỏng, thức ăn thừa nhiều hoặc giai đoạn tăng lượng ăn nhanh.'],
    ],
  },
  'biotic-99': {
    diseases: ['phan-trang-wfd'],
    t: 'Men vi sinh dạng nước cho tôm, cá – BIOTIC 99',
    d: 'BIOTIC 99 là lợi khuẩn Bacillus dạng nước trộn thức ăn, giúp tôm cá tiêu hóa tốt, cải thiện phân lỏng, phân trắng, phân đứt khúc, giảm FCR. Chai 1 lít.',
    kw: 'men vi sinh dạng nước',
    kw2: ['lợi khuẩn cho tôm', 'tôm phân lỏng đứt khúc', 'men đường ruột cho cá', 'giảm FCR'],
    faq: [
      ['Men vi sinh dạng nước có ưu điểm gì?', 'Dễ trộn đều, bám thức ăn tốt, tiện cho ao có lượng ăn lớn.'],
      ['Có dùng BIOTIC 99 cho cá được không?', 'Được, sản phẩm dùng cho cả tôm và cá theo liều trên nhãn.'],
    ],
  },
  'amin-care': {
    diseases: ['mem-vo'],
    t: 'Đạm cá, acid amin cho tôm, cá – AMIN CARE',
    d: 'AMIN CARE bổ sung đạm cá 25%, acid amin thiết yếu cho tôm, cá: mùi tanh kích thích bắt mồi, giúp ham ăn, hạn chế mềm vỏ, chậm lớn. Chai 1 lít, giao toàn quốc.',
    kw: 'đạm cá cho tôm',
    kw2: ['acid amin cho tôm', 'tôm chậm lớn', 'kích thích tôm ăn', 'tôm bắt mồi kém'],
    faq: [
      ['Khi nào nên dùng AMIN CARE?', 'Khi tôm, cá ăn yếu, bắt mồi chậm, chậm lớn hoặc giai đoạn cần tăng trọng.'],
      ['Trộn AMIN CARE với các sản phẩm khác được không?', 'Được, có thể trộn cùng men vi sinh, bổ gan trong cùng cữ ăn.'],
    ],
  },
  'liver-max': {
    diseases: ['hoai-tu-gan-tuy-cap-ahpnd', 'phan-trang-wfd', 'gan-than-mu-ca-tra'],
    t: 'Bổ gan tôm sorbitol, methionine – LIVER - MAX',
    d: 'LIVER - MAX bổ sung sorbitol, methionine, betaine vào thức ăn, hỗ trợ bồi bổ gan, giải độc gan, giúp tôm cá tiêu hóa tốt. Trộn ăn hoặc tạt ao. Chai 1 lít.',
    kw: 'thuốc bổ gan tôm',
    kw2: ['bổ gan cho tôm thẻ', 'sorbitol cho tôm', 'gan tôm nhạt màu', 'giải độc gan tôm'],
    faq: [
      ['Dấu hiệu gan tôm yếu là gì?', 'Gan nhạt màu hoặc sưng, teo, tôm ăn yếu, chậm lớn, phân lỏng. Nên kiểm tra gan định kỳ khi chài tôm.'],
      ['LIVER - MAX khác VH-LIVER PRO thế nào?', 'Hai sản phẩm cùng công thức sorbitol – methionine – betaine; bà con có thể chọn theo nhu cầu.'],
    ],
  },
  'vh-liver-pro': {
    diseases: ['hoai-tu-gan-tuy-cap-ahpnd', 'gan-than-mu-ca-tra'],
    t: 'Bổ gan tụy cho tôm thẻ, cá – VH-LIVER PRO',
    d: 'VH-LIVER PRO bổ sung sorbitol, methionine, betaine, hỗ trợ bồi bổ gan tụy, giải độc gan, giúp tôm cá hấp thu thức ăn tốt. Trộn ăn hoặc tạt ao. Chai 1 lít.',
    kw: 'bổ gan tụy cho tôm',
    kw2: ['thuốc bổ gan tôm', 'gan tụy tôm thẻ', 'bổ gan cá tra', 'methionine cho tôm'],
    faq: [
      ['Nên dùng bổ gan cho tôm khi nào?', 'Định kỳ suốt vụ nuôi và tăng cường khi đổi thức ăn, sau khi xử lý thuốc, thời tiết bất lợi hoặc gan có dấu hiệu nhạt màu.'],
      ['VH-LIVER PRO tạt ao được không?', 'Được, sản phẩm có thể trộn ăn hoặc tạt ao theo hướng dẫn trên nhãn.'],
    ],
  },
  'vh-canci-milk': {
    diseases: ['mem-vo'],
    t: 'Canxi nước cho tôm, hỗ trợ lột xác – VH-CANCI MILK',
    d: 'VH-CANCI MILK bổ sung canxi (CaCl₂), kali vào thức ăn cho tôm, hỗ trợ quá trình lột xác và tạo vỏ, hạn chế tôm mềm vỏ. Chai 1 lít, giao hàng toàn quốc.',
    kw: 'canxi cho tôm',
    kw2: ['tôm mềm vỏ', 'khoáng nước cho tôm', 'tôm lột xác', 'canxi kali cho tôm'],
    faq: [
      ['Canxi trộn ăn khác khoáng tạt ao thế nào?', 'Canxi trộn ăn được tôm hấp thu qua đường ruột; khoáng tạt bổ sung vào nước ao. Ao nuôi mật độ cao thường dùng kết hợp cả hai.'],
      ['Nên cho ăn VH-CANCI MILK vào cữ nào?', 'Nên trộn vào cữ chiều tối, trước thời điểm tôm lột xác.'],
    ],
  },
  'davi-cid-liquid': {
    diseases: ['phan-trang-wfd', 'hoai-tu-gan-tuy-cap-ahpnd'],
    t: 'Acid hữu cơ đường ruột tôm, phân trắng – DAVI CID',
    d: 'DAVI CID LIQUID chứa acid propionic, lactic, giúp hạ và ổn định pH đường ruột tôm, hỗ trợ tôm bị phân trắng, gan tụy, trống ruột. Chai 500 ml, giao toàn quốc.',
    kw: 'acid hữu cơ cho tôm',
    kw2: ['tôm phân trắng', 'trống đường ruột tôm', 'pH đường ruột tôm', 'acid lactic cho tôm'],
    faq: [
      ['Acid hữu cơ giúp gì cho tôm bị phân trắng?', 'Acid hữu cơ hạ và ổn định pH đường ruột, tạo môi trường bất lợi cho vi khuẩn có hại, hỗ trợ cùng các biện pháp quản lý ao và thức ăn.'],
      ['DAVI CID LIQUID dùng được cho tôm giai đoạn nào?', 'Sử dụng an toàn cho tôm nuôi ở tất cả các giai đoạn theo liều trên nhãn.'],
    ],
  },
};

const diseases = {
  'hoai-tu-gan-tuy-cap-ahpnd': {
    t: 'Bệnh hoại tử gan tụy cấp (EMS) trên tôm: dấu hiệu',
    d: 'Bệnh hoại tử gan tụy cấp AHPND/EMS trên tôm thẻ, tôm sú: dấu hiệu gan teo, nhạt màu, tôm chết sớm, nguyên nhân Vibrio và cách phòng bằng quản lý ao, bổ gan.',
    kw: 'bệnh hoại tử gan tụy',
  },
  'dom-trang-wssv': {
    t: 'Bệnh đốm trắng trên tôm (WSSV): dấu hiệu, cách phòng',
    d: 'Bệnh đốm trắng WSSV trên tôm thẻ, tôm sú: dấu hiệu đốm trắng trên vỏ, tôm đỏ thân, tấp mé; nguyên nhân do virus, cách phòng bằng an toàn sinh học.',
    kw: 'bệnh đốm trắng tôm',
  },
  'phan-trang-wfd': {
    t: 'Bệnh phân trắng trên tôm: dấu hiệu, nguyên nhân',
    d: 'Bệnh phân trắng trên tôm thẻ: dấu hiệu phân trắng nổi mặt ao, ruột trống, gan nhạt; nguyên nhân và cách phòng bằng men vi sinh, acid hữu cơ, bổ gan, quản lý ao.',
    kw: 'bệnh phân trắng tôm',
  },
  'vi-bao-tu-trung-ehp': {
    t: 'Vi bào tử trùng EHP trên tôm: dấu hiệu, cách phòng',
    d: 'Vi bào tử trùng EHP làm tôm thẻ chậm lớn, phân lệch cỡ, gan tụy teo. Tìm hiểu dấu hiệu, nguyên nhân và cách phòng EHP: chuẩn bị ao, sát trùng, quản lý thức ăn.',
    kw: 'bệnh EHP trên tôm',
  },
  'mem-vo': {
    t: 'Tôm mềm vỏ, cong thân: nguyên nhân và cách khắc phục',
    d: 'Tôm mềm vỏ, cong thân do thiếu khoáng, kiềm thấp, sốc môi trường. Dấu hiệu, nguyên nhân và cách phòng: khoáng tạt ao, canxi trộn ăn, vitamin C, ổn định độ kiềm.',
    kw: 'tôm mềm vỏ',
  },
  'gan-than-mu-ca-tra': {
    t: 'Bệnh gan thận mủ trên cá tra: dấu hiệu, cách phòng',
    d: 'Bệnh gan thận mủ (BNP) trên cá tra do vi khuẩn Edwardsiella ictaluri: dấu hiệu đốm trắng trên gan, thận, lách và cách phòng bằng quản lý ao, bổ gan.',
    kw: 'bệnh gan thận mủ cá tra',
  },
  'xuat-huyet-ca': {
    t: 'Bệnh xuất huyết trên cá: dấu hiệu, nguyên nhân',
    d: 'Bệnh xuất huyết trên cá tra, cá rô phi: dấu hiệu đốm đỏ trên da, vây, hậu môn; nguyên nhân Aeromonas, cách phòng bằng quản lý nước, tăng đề kháng.',
    kw: 'bệnh xuất huyết trên cá',
  },
  'khi-doc-nh3-no2': {
    t: 'Khí độc NH3, NO2, H2S trong ao tôm: dấu hiệu, xử lý',
    d: 'Khí độc NH3, NO2, H2S trong ao tôm: dấu hiệu tôm nổi đầu, giảm ăn, mang đen; nguyên nhân và cách xử lý bằng yucca, vi sinh xử lý đáy, quạt khí, giảm thức ăn.',
    kw: 'xử lý khí độc ao tôm',
  },
};

const get = (map, key, locale) => (locale === 'vi' && Object.prototype.hasOwnProperty.call(map, key) ? map[key] : null);

module.exports = {
  pages,
  categories,
  products,
  diseases,
  page: (k, l) => get(pages, k, l),
  category: (k, l) => get(categories, k, l),
  product: (k, l) => get(products, k, l),
  disease: (k, l) => get(diseases, k, l),
  BANNED: [/trị dứt điểm/i, /100\s*%/, /số\s*1\b/i, /đặc trị/i, /khỏi hẳn/i],
};
