'use strict';
/**
 * Tra cứu bệnh — bản kiểm định kiến thức 02/12/2026 (settings key `diseases_v2`).
 *  - FIXES: sửa nội dung 8 bệnh gốc trong seed-data.js (tên mầm bệnh, thông số, công dụng sản phẩm vượt nhãn)
 *    và trỏ "sản phẩm hỗ trợ" sang 19 sản phẩm đang bán (catalog-tim.json, theo slug).
 *    Trường nào đã sửa ở /admin (khác bản gốc) thì giữ nguyên.
 *  - ADDED: bệnh mới trên tôm (đầu vàng, hoại tử cơ) và cá rô phi/cá nước ngọt (liên cầu khuẩn, TiLV, trùng bánh xe).
 * Nguồn: WOAH Manual of Diagnostic Tests for Aquatic Animals; FAO; Viện Nghiên cứu Nuôi trồng Thủy sản I, II.
 * Trường đã sửa chỉ giữ vi + en (zh tự rơi về tiếng Việt cho tới khi có bản dịch).
 */
const L = (vi, en) => ({ vi, en });

const FIXES = {
  'hoai-tu-gan-tuy-cap-ahpnd': {
    products: ['clear-12h', 'liver-max', 'biotic-99', 'vh-dio-99'],
    name: L('Hoại tử gan tụy cấp (AHPND, trước đây gọi là EMS)', 'Acute Hepatopancreatic Necrosis Disease (AHPND, formerly EMS)'),
    pathogen: L('Vi khuẩn Vibrio parahaemolyticus (và một số loài Vibrio khác như V. campbellii, V. owensii) mang plasmid chứa gen độc tố PirA/PirB', 'Vibrio parahaemolyticus (and some other Vibrio species such as V. campbellii, V. owensii) carrying a plasmid with the PirA/PirB toxin genes'),
    treatment: L('Chưa có thuốc đặc trị. Khi nghi ngờ: lấy mẫu xét nghiệm PCR, báo cán bộ thú y thủy sản địa phương; giảm 30–50% hoặc ngưng cho ăn, tăng oxy, sát trùng nước theo hướng dẫn trên nhãn, vớt tôm chết và không xả nước chưa xử lý ra môi trường. Kháng sinh chỉ dùng khi có chẩn đoán và kê đơn của bác sĩ thú y (kháng sinh đồ), tuân thủ thời gian ngưng thuốc.', 'There is no specific cure. When suspected: send samples for PCR and inform the local aquatic veterinary officer; cut feed by 30–50% or stop feeding, increase aeration, disinfect the water as per the label, remove dead shrimp and never discharge untreated water. Antibiotics only with a veterinary diagnosis and prescription (antibiogram), respecting withdrawal times.'),
  },
  'dom-trang-wssv': {
    products: ['aqua-squick', 'vh-dio-99', 'vita-c-tat-new', 'mix-79'],
    pathogen: L('Virus gây hội chứng đốm trắng (White spot syndrome virus – WSSV), virus DNA thuộc họ Nimaviridae', 'White spot syndrome virus (WSSV), a DNA virus of the family Nimaviridae'),
    symptoms: L('Tôm giảm ăn đột ngột, bơi lờ đờ dạt bờ; vỏ dễ bóc, có đốm trắng tròn (0,5–2 mm) ở mặt trong vỏ đầu ngực và thân; một số con đỏ thân. Tỷ lệ chết có thể tới 100% trong 3–10 ngày (WOAH). Có ca không có đốm trắng rõ — cần xét nghiệm PCR để khẳng định.', 'Sudden drop in feeding, lethargic shrimp at the pond edge; loose shell with round white spots (0.5–2 mm) on the inner surface of the carapace and body; some turn reddish. Mortality can reach 100% within 3–10 days (WOAH). Spots may be absent — confirm by PCR.'),
    prevention: L('An toàn sinh học: giống xét nghiệm PCR âm tính WSSV, ao lắng – sát trùng nước cấp, rào lưới chắn cua còng và chim; tránh thay đổi nhiệt độ, độ mặn đột ngột; bổ sung vitamin C, khoáng theo nhãn để tôm khỏe khi chuyển mùa.', 'Biosecurity: PCR-negative seed, settling reservoir and disinfected intake water, crab and bird fences; avoid sudden changes in temperature or salinity; vitamin C and minerals per label to keep shrimp strong during seasonal changes.'),
  },
  'phan-trang-wfd': {
    products: ['nb-biobest', 'biotic-99', 'davi-cid-liquid', 'liver-max'],
    pathogen: L('Hội chứng phức hợp: vi khuẩn Vibrio đường ruột, trùng hai tế bào (Gregarine), vi bào tử trùng EHP; tảo độc và môi trường xấu là yếu tố thúc đẩy', 'Multifactorial syndrome: gut Vibrio, gregarines and the microsporidian EHP; toxic algae and poor water quality are triggers'),
    prevention: L('Quản lý thức ăn theo nhá (sàng ăn), không cho ăn dư; trộn men vi sinh, enzyme tiêu hóa vào thức ăn theo nhãn; giữ đáy sạch (xi phông, vi sinh xử lý đáy), kiểm soát tảo; xét nghiệm EHP cho tôm giống.', 'Feed by checking trays, never overfeed; add probiotics and digestive enzymes to feed per label; keep the bottom clean (siphoning, bottom probiotics) and control algae; test seed for EHP.'),
    treatment: L('Giảm 20–30% lượng ăn, xi phông đáy, tăng vi sinh xử lý nước; trộn lợi khuẩn hoặc acid hữu cơ liều "khi có dấu hiệu" ghi trên nhãn; kiểm tra Vibrio, EHP để xử lý đúng nguyên nhân. Kháng sinh chỉ dùng khi có kê đơn của bác sĩ thú y.', 'Cut feed by 20–30%, siphon the bottom and strengthen water probiotics; add probiotics or organic acids at the "when signs appear" label dose; test for Vibrio and EHP to address the cause. Antibiotics only on veterinary prescription.'),
  },
  'vi-bao-tu-trung-ehp': {
    products: ['nb-biobest', 'liver-max', 'clear-12h'],
    name: L('Vi bào tử trùng (EHP) – bệnh tôm chậm lớn', 'Microsporidiosis (EHP) – slow growth disease'),
    symptoms: L('Tôm chậm lớn, phân đàn (lệch cỡ) rõ, thường thấy từ tháng nuôi thứ hai; tỷ lệ chết thấp nhưng FCR cao; gan tụy có thể nhạt màu, mềm; hay đi kèm phân trắng.', 'Stunted growth and marked size variation, usually from the second month; low mortality but high FCR; hepatopancreas may be pale and soft; often occurs with white faeces.'),
    prevention: L('Cải tạo ao kỹ: dọn sạch bùn, rải vôi nung (CaO) liều cao trên đáy ao ẩm rồi phơi (khuyến cáo khoảng 6 tấn/ha, theo nhóm nghiên cứu Đại học Mahidol – Thái Lan) để diệt bào tử; giống xét nghiệm PCR âm tính EHP; không cho ăn thức ăn tươi sống (nhuyễn thể, giun nhiều tơ) chưa xử lý.', 'Thorough pond preparation: remove sludge, apply high-dose quicklime (CaO) to the moist bottom and dry it (about 6 t/ha recommended by Mahidol University researchers, Thailand) to kill spores; PCR-negative seed; no untreated live/fresh feed (molluscs, polychaetes).'),
    treatment: L('Chưa có thuốc đặc trị. Phân loại, giảm mật độ hoặc thu sớm khi tôm không lớn; tối ưu thức ăn, hỗ trợ gan ruột để tôm vẫn tăng trưởng; sau vụ phải cải tạo ao triệt để.', 'No specific cure. Grade, thin out or harvest early when growth stalls; optimise feeding and support liver and gut; disinfect the pond thoroughly after harvest.'),
  },
  'mem-vo': {
    products: ['mix-79', 'vh-canci-milk', 'vita-c-tat-new'],
    causes: L('Thiếu khoáng (Ca, Mg, K) trong nước, đặc biệt ao độ mặn thấp hoặc sau mưa lớn; độ kiềm thấp, pH dao động mạnh; tôm lột xác đồng loạt; thức ăn thiếu khoáng, vitamin; gan tụy yếu.', 'Lack of minerals (Ca, Mg, K), especially in low-salinity ponds or after heavy rain; low alkalinity and large pH swings; mass moulting; feed lacking minerals and vitamins; weak hepatopancreas.'),
    prevention: L('Duy trì kiềm 120–180 mg CaCO₃/L; tạt khoáng định kỳ vào chiều tối theo nhãn; bổ sung khoáng, vitamin C vào thức ăn; theo dõi kiềm sau mưa.', 'Keep alkalinity at 120–180 mg CaCO₃/L; apply minerals routinely in the evening per label; add minerals and vitamin C to feed; check alkalinity after rain.'),
    treatment: L('Đo kiềm, nâng lên 120–150 mg/L nếu thấp; tạt khoáng theo liều "tôm chậm cứng vỏ" trên nhãn 2 đêm liên tục; trộn canxi, khoáng vào thức ăn liều gấp đôi theo nhãn; giảm 20% lượng ăn tới khi tôm cứng vỏ.', 'Test alkalinity and raise it to 120–150 mg/L if low; apply minerals at the "slow shell hardening" label dose for 2 nights; double the calcium/mineral feed dose per label; cut feed by 20% until shells harden.'),
  },
  'gan-than-mu-ca-tra': {
    products: ['ben-bkc', 'vh-dio-99', 'amin-care'],
    causes: L('Thường bùng phát vào mùa lũ và khi nhiệt độ nước giảm (khoảng 25–28 °C); mật độ cao, nước bẩn, cá bị sốc khi san thả.', 'Outbreaks are typical in the flood season when water temperature drops (around 25–28 °C); high density, poor water and handling stress.'),
    prevention: L('Chọn giống khỏe, có thể tiêm vắc-xin phòng gan thận mủ đã được cấp phép lưu hành cho cá giống; giữ mật độ hợp lý, thay nước, sát trùng nước theo nhãn; tăng sức đề kháng (vitamin C, đạm, lợi khuẩn) trước mùa bệnh; vớt và hủy cá chết đúng cách.', 'Use healthy fingerlings, which can be vaccinated with a licensed BNP vaccine; keep reasonable density, exchange and disinfect water per label; strengthen resistance (vitamin C, protein, probiotics) before the disease season; remove and dispose of dead fish properly.'),
  },
  'xuat-huyet-ca': {
    products: ['vh-dio-99', 'ben-bkc', 'biotic-99'],
    pathogen: L('Vi khuẩn Aeromonas hydrophila và các Aeromonas di động khác (bệnh xuất huyết, đốm đỏ)', 'Aeromonas hydrophila and other motile Aeromonas (haemorrhagic septicaemia, red spot)'),
    prevention: L('Giữ nước sạch, đáy ao ít bùn; hạn chế xây xát khi vận chuyển, san cá và sát trùng nước sau đó theo nhãn; cho ăn đủ, bổ sung vitamin C, lợi khuẩn để tăng sức đề kháng.', 'Keep water clean and sludge low; avoid handling injuries and disinfect the water afterwards per label; feed well and add vitamin C and probiotics to strengthen resistance.'),
  },
  'khi-doc-nh3-no2': {
    products: ['vh-yucca-c', 'clear-12h', 'rovazyme'],
    symptoms: L('Tôm cá nổi đầu vào rạng sáng, mang đen/nâu, bỏ ăn; tôm yếu, lột xác kéo dài. Ngưỡng tham khảo ao tôm: NH₃ tự do < 0,1 mg/L, NO₂ < 1 mg/L (ao độ mặn thấp cần thấp hơn), H₂S < 0,05 mg/L.', 'Animals gasp at dawn, gills turn black/brown, stop feeding; weak shrimp with prolonged moulting. Reference limits for shrimp ponds: free NH₃ < 0.1 mg/L, NO₂ < 1 mg/L (lower in low-salinity ponds), H₂S < 0.05 mg/L.'),
    prevention: L('Định kỳ dùng vi sinh xử lý đáy, nước; quản lý thức ăn không dư thừa; xi phông đáy; giữ oxy hòa tan ≥ 5 mg/L (tối thiểu 4 mg/L) và pH ổn định 7,5–8,5.', 'Routine bottom and water probiotics; no overfeeding; siphon the bottom; keep dissolved oxygen ≥ 5 mg/L (minimum 4 mg/L) and a stable pH of 7.5–8.5.'),
    treatment: L('Cấp cứu: mở tối đa quạt nước, máy thổi khí; giảm 50% hoặc ngưng cho ăn; tạt yucca theo liều "khí độc cao" trên nhãn để hấp thu NH₃; khi pH cao, không bón vôi nóng. Sau 24 giờ dùng vi sinh xử lý đáy và kiểm tra lại chỉ tiêu.', 'Emergency: run all paddlewheels and blowers; cut feed by 50% or stop; apply yucca at the "high toxic gas" label dose to bind NH₃; do not lime when pH is high. After 24 h apply bottom probiotics and re-test.'),
  },
};

const ADDED = [
  {
    slug: 'dau-vang-yhv', species: 'shrimp', severity: 'high', products: ['vh-dio-99', 'aqua-squick', 'vita-c-tat-new'],
    name: L('Bệnh đầu vàng (YHV)', 'Yellow Head Disease (YHV)'),
    pathogen: L('Virus đầu vàng (Yellow head virus – YHV genotype 1), virus RNA thuộc họ Roniviridae', 'Yellow head virus (YHV genotype 1), an RNA virus of the family Roniviridae'),
    symptoms: L('Tôm (thường 50–70 ngày tuổi) ăn nhiều bất thường rồi bỏ ăn đột ngột, dạt bờ; phần đầu ngực và gan tụy chuyển vàng nhạt, mang vàng hoặc nâu; thân bạc màu. Tỷ lệ chết có thể tới 100% trong 3–5 ngày.', 'Shrimp (often 50–70 days old) feed heavily then stop suddenly and gather at the edge; cephalothorax and hepatopancreas turn pale yellow, gills yellow or brown; body bleached. Mortality can reach 100% within 3–5 days.'),
    causes: L('Lây qua tôm giống mang virus, giáp xác hoang dã trong nguồn nước; bùng phát khi tôm sốc do thay đổi môi trường (pH, nhiệt độ, độ mặn).', 'Spread by carrier seed and wild crustaceans in intake water; outbreaks follow stress from environmental change (pH, temperature, salinity).'),
    prevention: L('Giống xét nghiệm RT-PCR âm tính YHV; lọc và sát trùng nước cấp, rào chắn giáp xác; giữ môi trường ổn định, tránh sốc.', 'RT-PCR-negative seed; filter and disinfect intake water, fence out crustaceans; keep conditions stable.'),
    treatment: L('Chưa có thuốc đặc trị. Bệnh thuộc nhóm phải báo cơ quan thú y: cách ly ao, xét nghiệm, sát trùng nước trước khi thải, thu hoạch hoặc tiêu hủy theo hướng dẫn của cơ quan thú y địa phương.', 'No cure. Report to the veterinary authority: isolate the pond, test, disinfect water before discharge, and harvest or destroy as instructed by local officers.'),
  },
  {
    slug: 'hoai-tu-co-imnv', species: 'shrimp', severity: 'medium', products: ['vita-c-tat-new', 'mix-79', 'vh-canci-milk'],
    name: L('Bệnh hoại tử cơ (IMNV)', 'Infectious Myonecrosis (IMNV)'),
    pathogen: L('Virus gây hoại tử cơ (Infectious myonecrosis virus – IMNV), virus RNA', 'Infectious myonecrosis virus (IMNV), an RNA virus'),
    symptoms: L('Cơ ở các đốt bụng cuối và đuôi trắng đục rồi chuyển đỏ (như tôm luộc); tôm yếu, chết rải rác kéo dài, tăng sau khi bị sốc (kéo lưới, thay đổi nhiệt độ, độ mặn). Dễ nhầm với đục cơ do sốc môi trường — cần xét nghiệm RT-PCR.', 'Opaque white muscle in the distal abdominal segments and tail that later turns red (cooked appearance); weak shrimp with prolonged, scattered mortality that rises after stress (netting, temperature or salinity change). Easily confused with stress-related opaque muscle — confirm by RT-PCR.'),
    causes: L('Tôm giống mang virus; sốc nhiệt độ, độ mặn, thiếu oxy làm bệnh bộc phát.', 'Carrier seed; temperature/salinity shock and low oxygen trigger outbreaks.'),
    prevention: L('Giống xét nghiệm RT-PCR âm tính IMNV; hạn chế thao tác gây sốc; giữ nhiệt độ, độ mặn, oxy ổn định; bổ sung khoáng, vitamin C theo nhãn.', 'RT-PCR-negative seed; minimise stressful handling; keep temperature, salinity and oxygen stable; minerals and vitamin C per label.'),
    treatment: L('Chưa có thuốc đặc trị. Giảm sốc (tăng oxy, ổn định môi trường, giảm cho ăn), vớt tôm yếu, chết; báo cán bộ thú y khi nghi ngờ.', 'No cure. Reduce stress (more oxygen, stable conditions, less feed), remove weak and dead shrimp; inform the veterinary officer when suspected.'),
  },
  {
    slug: 'lien-cau-khuan-ca-ro-phi', species: 'fish', severity: 'high', products: ['ben-bkc', 'vh-dio-99', 'amin-care'],
    name: L('Bệnh liên cầu khuẩn trên cá rô phi', 'Streptococcosis in Tilapia'),
    pathogen: L('Vi khuẩn Streptococcus agalactiae và Streptococcus iniae', 'Streptococcus agalactiae and Streptococcus iniae'),
    symptoms: L('Cá bơi xoắn vặn, mất phương hướng, nổi lờ đờ; mắt lồi, đục, xuất huyết; bụng chướng, xuất huyết gốc vây, nắp mang; chết rải rác kéo dài, nhiều ở cá trên 100 g.', 'Erratic spiralling swimming, loss of balance, lethargy; exophthalmia, cloudy or bloody eyes; distended belly, haemorrhages at fin bases and opercula; prolonged mortality, mostly in fish above 100 g.'),
    causes: L('Nhiệt độ nước cao (trên khoảng 30 °C) kéo dài, mật độ cao, oxy thấp, nước ô nhiễm hữu cơ, cho ăn dư.', 'Prolonged high water temperature (above about 30 °C), high density, low oxygen, organic pollution and overfeeding.'),
    prevention: L('Giảm mật độ và lượng ăn trong mùa nóng; giữ oxy ≥ 4 mg/L, tăng mực nước, thay nước; sát trùng nước định kỳ theo nhãn; vớt cá bệnh, cá chết; có thể dùng vắc-xin phòng liên cầu đã được cấp phép.', 'Lower density and feed in the hot season; keep oxygen ≥ 4 mg/L, deepen and exchange water; disinfect water routinely per label; remove sick and dead fish; licensed streptococcal vaccines can be used.'),
    treatment: L('Giảm 30–50% thức ăn, cải thiện môi trường. Dùng kháng sinh chỉ khi có chẩn đoán, kháng sinh đồ và kê đơn của bác sĩ thú y; tuân thủ thời gian ngưng thuốc trước thu hoạch.', 'Cut feed by 30–50% and improve water quality. Antibiotics only with diagnosis, antibiogram and veterinary prescription; respect withdrawal times before harvest.'),
  },
  {
    slug: 'tilv-ca-ro-phi', species: 'fish', severity: 'high', products: ['vh-dio-99', 'ben-bkc'],
    name: L('Bệnh do virus TiLV trên cá rô phi', 'Tilapia Lake Virus Disease (TiLV)'),
    pathogen: L('Virus hồ cá rô phi (Tilapia lake virus – TiLV), virus RNA', 'Tilapia lake virus (TiLV), an RNA virus'),
    symptoms: L('Cá bỏ ăn, lờ đờ, sẫm hoặc bạc màu; tróc vảy, loét da, xuất huyết; mắt lồi, đục; bụng chướng. Thường gặp ở cá giống và cá mới thả trong 1 tháng đầu; tỷ lệ chết từ 20% đến 90% (WOAH).', 'Inappetence, lethargy, darkened or pale skin; scale loss, skin erosions, haemorrhages; exophthalmia and cloudy eyes; distended belly. Mostly in fingerlings and in the first month after stocking; mortality 20–90% (WOAH).'),
    causes: L('Lây qua cá giống mang virus và nước; bùng phát khi cá bị sốc vận chuyển, nhiệt độ cao, chất lượng nước kém.', 'Spread by carrier fingerlings and water; outbreaks after transport stress, high temperature and poor water quality.'),
    prevention: L('Mua giống rõ nguồn gốc, có xét nghiệm RT-PCR; cách ly và theo dõi cá mới; không dùng chung dụng cụ giữa các ao; giữ nước tốt, giảm sốc khi vận chuyển.', 'Buy traceable, RT-PCR-tested fingerlings; quarantine new fish; do not share equipment between ponds; keep water quality good and reduce transport stress.'),
    treatment: L('Chưa có thuốc đặc trị. Báo cán bộ thú y, cách ly ao, ngưng chuyển cá đi nơi khác, tiêu hủy cá chết đúng cách và sát trùng ao trước vụ sau.', 'No cure. Inform the veterinary officer, isolate the pond, stop moving fish, dispose of dead fish properly and disinfect before the next crop.'),
  },
  {
    slug: 'trung-banh-xe-ca', species: 'fish', severity: 'medium', products: ['ben-bkc', 'vh-dio-99'],
    name: L('Bệnh trùng bánh xe trên cá', 'Trichodiniasis in Fish'),
    pathogen: L('Nguyên sinh động vật Trichodina spp. (trùng bánh xe) ký sinh ở da, mang', 'Trichodina spp. protozoa parasitising skin and gills'),
    symptoms: L('Da, mang tiết nhiều nhớt, có lớp mờ trắng đục; cá cọ mình vào thành ao, nổi đầu, bơi lờ đờ; mang nhợt, thối mang khi nặng. Gây chết nhiều ở cá giống.', 'Excess mucus and a greyish film on skin and gills; fish flash against pond walls, gasp at the surface and swim sluggishly; pale gills, gill rot in heavy cases. Heavy losses in fingerlings.'),
    causes: L('Mật độ cao, nước bẩn, nhiều chất hữu cơ; thời tiết chuyển mùa, nhiệt độ thấp; cá giống yếu.', 'High density, dirty water rich in organic matter; seasonal change and low temperature; weak fingerlings.'),
    prevention: L('Cải tạo ao, bón vôi trước khi thả; tắm cá giống bằng nước muối 2–3% trong 5–15 phút trước khi thả; giữ nước sạch, mật độ hợp lý.', 'Prepare and lime the pond before stocking; bathe fingerlings in 2–3% salt water for 5–15 minutes before stocking; keep water clean and density reasonable.'),
    treatment: L('Soi nhớt da, mang dưới kính hiển vi để xác định. Thay nước, giảm cho ăn; sát trùng nước bằng sản phẩm có công dụng giảm nguyên sinh động vật theo đúng nhãn; theo dõi cá sau 2–3 ngày.', 'Confirm by microscopy of skin and gill mucus. Exchange water and reduce feeding; disinfect the water with a product labelled against protozoa, at the label dose; check the fish again after 2–3 days.'),
  },
];

module.exports = { FIXES, ADDED };
