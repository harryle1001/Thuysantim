'use strict';
/**
 * Tra cứu bệnh — bản kiểm định kiến thức 02/12/2026 (settings key `diseases_v2`).
 *  - FIXES: sửa nội dung 8 bệnh gốc trong seed-data.js (tên mầm bệnh, thông số, công dụng sản phẩm vượt nhãn)
 *    và trỏ "sản phẩm hỗ trợ" sang 19 sản phẩm đang bán (catalog-tim.json, theo slug).
 *    Trường nào đã sửa ở /admin (khác bản gốc) thì giữ nguyên.
 *  - ADDED: bệnh mới trên tôm (đầu vàng, hoại tử cơ) và cá rô phi/cá nước ngọt (liên cầu khuẩn, TiLV, trùng bánh xe).
 * Nguồn: WOAH Manual of Diagnostic Tests for Aquatic Animals; FAO; Viện Nghiên cứu Nuôi trồng Thủy sản I, II.
 * Mỗi trường có đủ vi, en, zh (zh bổ sung 02/12/2026, đồng bộ lên DB qua syncDiseasesV3).
 */
const L = (vi, en, zh) => ({ vi, en, zh });

const FIXES = {
  'hoai-tu-gan-tuy-cap-ahpnd': {
    products: ['clear-12h', 'liver-max', 'biotic-99', 'vh-dio-99'],
    name: L('Hoại tử gan tụy cấp (AHPND, trước đây gọi là EMS)', 'Acute Hepatopancreatic Necrosis Disease (AHPND, formerly EMS)', '急性肝胰腺坏死病（AHPND，旧称EMS）'),
    pathogen: L('Vi khuẩn Vibrio parahaemolyticus (và một số loài Vibrio khác như V. campbellii, V. owensii) mang plasmid chứa gen độc tố PirA/PirB', 'Vibrio parahaemolyticus (and some other Vibrio species such as V. campbellii, V. owensii) carrying a plasmid with the PirA/PirB toxin genes', '携带PirA/PirB毒素基因质粒的副溶血性弧菌（及坎氏弧菌、欧文斯弧菌等部分弧菌）'),
    treatment: L('Chưa có thuốc đặc trị. Khi nghi ngờ: lấy mẫu xét nghiệm PCR, báo cán bộ thú y thủy sản địa phương; giảm 30–50% hoặc ngưng cho ăn, tăng oxy, sát trùng nước theo hướng dẫn trên nhãn, vớt tôm chết và không xả nước chưa xử lý ra môi trường. Kháng sinh chỉ dùng khi có chẩn đoán và kê đơn của bác sĩ thú y (kháng sinh đồ), tuân thủ thời gian ngưng thuốc.', 'There is no specific cure. When suspected: send samples for PCR and inform the local aquatic veterinary officer; cut feed by 30–50% or stop feeding, increase aeration, disinfect the water as per the label, remove dead shrimp and never discharge untreated water. Antibiotics only with a veterinary diagnosis and prescription (antibiogram), respecting withdrawal times.', '尚无特效药。疑似发病时：取样做PCR检测并通报当地水产兽医；减料30–50%或停喂，加强增氧，按标签说明消毒水体，捞出死虾，未经处理的池水不得外排。抗生素仅在兽医诊断并开具处方（药敏试验）后使用，并遵守休药期。'),
  },
  'dom-trang-wssv': {
    products: ['aqua-squick', 'vh-dio-99', 'vita-c-tat-new', 'mix-79'],
    pathogen: L('Virus gây hội chứng đốm trắng (White spot syndrome virus – WSSV), virus DNA thuộc họ Nimaviridae', 'White spot syndrome virus (WSSV), a DNA virus of the family Nimaviridae', '白斑综合征病毒（WSSV），线头病毒科DNA病毒'),
    symptoms: L('Tôm giảm ăn đột ngột, bơi lờ đờ dạt bờ; vỏ dễ bóc, có đốm trắng tròn (0,5–2 mm) ở mặt trong vỏ đầu ngực và thân; một số con đỏ thân. Tỷ lệ chết có thể tới 100% trong 3–10 ngày (WOAH). Có ca không có đốm trắng rõ — cần xét nghiệm PCR để khẳng định.', 'Sudden drop in feeding, lethargic shrimp at the pond edge; loose shell with round white spots (0.5–2 mm) on the inner surface of the carapace and body; some turn reddish. Mortality can reach 100% within 3–10 days (WOAH). Spots may be absent — confirm by PCR.', '虾突然减料，游动迟缓靠边；虾壳易剥离，头胸甲内侧及体表有圆形白斑（0.5–2 mm）；部分虾体发红。3–10天内死亡率可达100%（WOAH）。部分病例白斑不明显，需PCR确诊。'),
    prevention: L('An toàn sinh học: giống xét nghiệm PCR âm tính WSSV, ao lắng – sát trùng nước cấp, rào lưới chắn cua còng và chim; tránh thay đổi nhiệt độ, độ mặn đột ngột; bổ sung vitamin C, khoáng theo nhãn để tôm khỏe khi chuyển mùa.', 'Biosecurity: PCR-negative seed, settling reservoir and disinfected intake water, crab and bird fences; avoid sudden changes in temperature or salinity; vitamin C and minerals per label to keep shrimp strong during seasonal changes.', '生物安保：苗种PCR检测WSSV阴性，设蓄水沉淀池并对进水消毒，设置防蟹网与防鸟线；避免温度、盐度骤变；换季时按标签补充维生素C与矿物质，增强体质。'),
  },
  'phan-trang-wfd': {
    products: ['nb-biobest', 'biotic-99', 'davi-cid-liquid', 'liver-max'],
    pathogen: L('Hội chứng phức hợp: vi khuẩn Vibrio đường ruột, trùng hai tế bào (Gregarine), vi bào tử trùng EHP; tảo độc và môi trường xấu là yếu tố thúc đẩy', 'Multifactorial syndrome: gut Vibrio, gregarines and the microsporidian EHP; toxic algae and poor water quality are triggers', '多因素综合征：肠道弧菌、簇虫（Gregarine）、肝肠胞虫EHP；有害藻类与水质恶化为诱因'),
    prevention: L('Quản lý thức ăn theo nhá (sàng ăn), không cho ăn dư; trộn men vi sinh, enzyme tiêu hóa vào thức ăn theo nhãn; giữ đáy sạch (xi phông, vi sinh xử lý đáy), kiểm soát tảo; xét nghiệm EHP cho tôm giống.', 'Feed by checking trays, never overfeed; add probiotics and digestive enzymes to feed per label; keep the bottom clean (siphoning, bottom probiotics) and control algae; test seed for EHP.', '按料台管理投喂，避免过量；按标签在饲料中添加益生菌、消化酶；保持池底清洁（排污、底质益生菌），控制藻类；苗种检测EHP。'),
    treatment: L('Giảm 20–30% lượng ăn, xi phông đáy, tăng vi sinh xử lý nước; trộn lợi khuẩn hoặc acid hữu cơ liều "khi có dấu hiệu" ghi trên nhãn; kiểm tra Vibrio, EHP để xử lý đúng nguyên nhân. Kháng sinh chỉ dùng khi có kê đơn của bác sĩ thú y.', 'Cut feed by 20–30%, siphon the bottom and strengthen water probiotics; add probiotics or organic acids at the "when signs appear" label dose; test for Vibrio and EHP to address the cause. Antibiotics only on veterinary prescription.', '减料20–30%，排污并加强水质益生菌；按标签“出现症状时”的剂量拌喂益生菌或有机酸；检测弧菌与EHP以对因处理。抗生素仅凭兽医处方使用。'),
  },
  'vi-bao-tu-trung-ehp': {
    products: ['nb-biobest', 'liver-max', 'clear-12h'],
    name: L('Vi bào tử trùng (EHP) – bệnh tôm chậm lớn', 'Microsporidiosis (EHP) – slow growth disease', '肝肠胞虫病（EHP）——虾生长缓慢病'),
    symptoms: L('Tôm chậm lớn, phân đàn (lệch cỡ) rõ, thường thấy từ tháng nuôi thứ hai; tỷ lệ chết thấp nhưng FCR cao; gan tụy có thể nhạt màu, mềm; hay đi kèm phân trắng.', 'Stunted growth and marked size variation, usually from the second month; low mortality but high FCR; hepatopancreas may be pale and soft; often occurs with white faeces.', '虾生长缓慢，规格差异明显，常见于养殖第二个月起；死亡率低但饵料系数高；肝胰腺可能发白、变软；常伴随白便。'),
    prevention: L('Cải tạo ao kỹ: dọn sạch bùn, rải vôi nung (CaO) liều cao trên đáy ao ẩm rồi phơi (khuyến cáo khoảng 6 tấn/ha, theo nhóm nghiên cứu Đại học Mahidol – Thái Lan) để diệt bào tử; giống xét nghiệm PCR âm tính EHP; không cho ăn thức ăn tươi sống (nhuyễn thể, giun nhiều tơ) chưa xử lý.', 'Thorough pond preparation: remove sludge, apply high-dose quicklime (CaO) to the moist bottom and dry it (about 6 t/ha recommended by Mahidol University researchers, Thailand) to kill spores; PCR-negative seed; no untreated live/fresh feed (molluscs, polychaetes).', '彻底清塘：清除淤泥，在湿润池底大剂量施用生石灰（CaO）后晒池（泰国玛希隆大学研究团队建议约6吨/公顷）以杀灭孢子；苗种PCR检测EHP阴性；不投喂未经处理的鲜活饵料（贝类、沙蚕）。'),
    treatment: L('Chưa có thuốc đặc trị. Phân loại, giảm mật độ hoặc thu sớm khi tôm không lớn; tối ưu thức ăn, hỗ trợ gan ruột để tôm vẫn tăng trưởng; sau vụ phải cải tạo ao triệt để.', 'No specific cure. Grade, thin out or harvest early when growth stalls; optimise feeding and support liver and gut; disinfect the pond thoroughly after harvest.', '尚无特效药。分级、降低密度或在虾停止生长时提前收获；优化投喂，护肝护肠以维持生长；收获后须彻底清塘消毒。'),
  },
  'mem-vo': {
    products: ['mix-79', 'vh-canci-milk', 'vita-c-tat-new'],
    causes: L('Thiếu khoáng (Ca, Mg, K) trong nước, đặc biệt ao độ mặn thấp hoặc sau mưa lớn; độ kiềm thấp, pH dao động mạnh; tôm lột xác đồng loạt; thức ăn thiếu khoáng, vitamin; gan tụy yếu.', 'Lack of minerals (Ca, Mg, K), especially in low-salinity ponds or after heavy rain; low alkalinity and large pH swings; mass moulting; feed lacking minerals and vitamins; weak hepatopancreas.', '水中缺乏矿物质（钙、镁、钾），尤其是低盐度池或大雨后；碱度低、pH波动大；虾集中蜕壳；饲料缺乏矿物质与维生素；肝胰腺虚弱。'),
    prevention: L('Duy trì kiềm 120–180 mg CaCO₃/L; tạt khoáng định kỳ vào chiều tối theo nhãn; bổ sung khoáng, vitamin C vào thức ăn; theo dõi kiềm sau mưa.', 'Keep alkalinity at 120–180 mg CaCO₃/L; apply minerals routinely in the evening per label; add minerals and vitamin C to feed; check alkalinity after rain.', '保持碱度120–180 mg CaCO₃/L；按标签于傍晚定期泼洒矿物质；饲料中添加矿物质与维生素C；雨后检测碱度。'),
    treatment: L('Đo kiềm, nâng lên 120–150 mg/L nếu thấp; tạt khoáng theo liều "tôm chậm cứng vỏ" trên nhãn 2 đêm liên tục; trộn canxi, khoáng vào thức ăn liều gấp đôi theo nhãn; giảm 20% lượng ăn tới khi tôm cứng vỏ.', 'Test alkalinity and raise it to 120–150 mg/L if low; apply minerals at the "slow shell hardening" label dose for 2 nights; double the calcium/mineral feed dose per label; cut feed by 20% until shells harden.', '检测碱度，偏低时提高至120–150 mg/L；按标签“虾壳硬化慢”剂量连续2晚泼洒矿物质；按标签加倍拌喂钙与矿物质；减料20%直至虾壳变硬。'),
  },
  'gan-than-mu-ca-tra': {
    products: ['ben-bkc', 'vh-dio-99', 'amin-care'],
    causes: L('Thường bùng phát vào mùa lũ và khi nhiệt độ nước giảm (khoảng 25–28 °C); mật độ cao, nước bẩn, cá bị sốc khi san thả.', 'Outbreaks are typical in the flood season when water temperature drops (around 25–28 °C); high density, poor water and handling stress.', '多在洪水季、水温下降（约25–28 °C）时暴发；密度高、水质差、分池放养时鱼体应激。'),
    prevention: L('Chọn giống khỏe, có thể tiêm vắc-xin phòng gan thận mủ đã được cấp phép lưu hành cho cá giống; giữ mật độ hợp lý, thay nước, sát trùng nước theo nhãn; tăng sức đề kháng (vitamin C, đạm, lợi khuẩn) trước mùa bệnh; vớt và hủy cá chết đúng cách.', 'Use healthy fingerlings, which can be vaccinated with a licensed BNP vaccine; keep reasonable density, exchange and disinfect water per label; strengthen resistance (vitamin C, protein, probiotics) before the disease season; remove and dispose of dead fish properly.', '选用健康鱼种，可为鱼种注射已获准上市的肝肾脓肿病疫苗；保持合理密度，换水并按标签消毒水体；发病季前用维生素C、蛋白质、益生菌增强抵抗力；及时、妥善处理死鱼。'),
  },
  'xuat-huyet-ca': {
    products: ['vh-dio-99', 'ben-bkc', 'biotic-99'],
    pathogen: L('Vi khuẩn Aeromonas hydrophila và các Aeromonas di động khác (bệnh xuất huyết, đốm đỏ)', 'Aeromonas hydrophila and other motile Aeromonas (haemorrhagic septicaemia, red spot)', '嗜水气单胞菌及其他运动性气单胞菌（出血病、红斑病）'),
    prevention: L('Giữ nước sạch, đáy ao ít bùn; hạn chế xây xát khi vận chuyển, san cá và sát trùng nước sau đó theo nhãn; cho ăn đủ, bổ sung vitamin C, lợi khuẩn để tăng sức đề kháng.', 'Keep water clean and sludge low; avoid handling injuries and disinfect the water afterwards per label; feed well and add vitamin C and probiotics to strengthen resistance.', '保持水质清洁、池底少淤泥；运输、分池时减少擦伤，事后按标签消毒水体；投喂充足，补充维生素C与益生菌增强抵抗力。'),
  },
  'khi-doc-nh3-no2': {
    products: ['vh-yucca-c', 'clear-12h', 'rovazyme'],
    symptoms: L('Tôm cá nổi đầu vào rạng sáng, mang đen/nâu, bỏ ăn; tôm yếu, lột xác kéo dài. Ngưỡng tham khảo ao tôm: NH₃ tự do < 0,1 mg/L, NO₂ < 1 mg/L (ao độ mặn thấp cần thấp hơn), H₂S < 0,05 mg/L.', 'Animals gasp at dawn, gills turn black/brown, stop feeding; weak shrimp with prolonged moulting. Reference limits for shrimp ponds: free NH₃ < 0.1 mg/L, NO₂ < 1 mg/L (lower in low-salinity ponds), H₂S < 0.05 mg/L.', '清晨浮头，鳃发黑/褐，停食；虾体虚弱，蜕壳延迟。虾池参考限值：游离氨 < 0.1 mg/L，亚硝酸盐 < 1 mg/L（低盐度池须更低），硫化氢 < 0.05 mg/L。'),
    prevention: L('Định kỳ dùng vi sinh xử lý đáy, nước; quản lý thức ăn không dư thừa; xi phông đáy; giữ oxy hòa tan ≥ 5 mg/L (tối thiểu 4 mg/L) và pH ổn định 7,5–8,5.', 'Routine bottom and water probiotics; no overfeeding; siphon the bottom; keep dissolved oxygen ≥ 5 mg/L (minimum 4 mg/L) and a stable pH of 7.5–8.5.', '定期使用底质、水质益生菌；不过量投喂；排污；保持溶解氧 ≥ 5 mg/L（最低4 mg/L），pH稳定在7.5–8.5。'),
    treatment: L('Cấp cứu: mở tối đa quạt nước, máy thổi khí; giảm 50% hoặc ngưng cho ăn; tạt yucca theo liều "khí độc cao" trên nhãn để hấp thu NH₃; khi pH cao, không bón vôi nóng. Sau 24 giờ dùng vi sinh xử lý đáy và kiểm tra lại chỉ tiêu.', 'Emergency: run all paddlewheels and blowers; cut feed by 50% or stop; apply yucca at the "high toxic gas" label dose to bind NH₃; do not lime when pH is high. After 24 h apply bottom probiotics and re-test.', '应急：开足增氧机、鼓风机；减料50%或停喂；按标签“高毒气”剂量泼洒丝兰以吸附氨；pH偏高时不施生石灰。24小时后用益生菌处理池底并复测指标。'),
  },
};

const ADDED = [
  {
    slug: 'dau-vang-yhv', species: 'shrimp', severity: 'high', products: ['vh-dio-99', 'aqua-squick', 'vita-c-tat-new'],
    name: L('Bệnh đầu vàng (YHV)', 'Yellow Head Disease (YHV)', '黄头病（YHV）'),
    pathogen: L('Virus đầu vàng (Yellow head virus – YHV genotype 1), virus RNA thuộc họ Roniviridae', 'Yellow head virus (YHV genotype 1), an RNA virus of the family Roniviridae', '黄头病毒（YHV 1型），杆套病毒科RNA病毒'),
    symptoms: L('Tôm (thường 50–70 ngày tuổi) ăn nhiều bất thường rồi bỏ ăn đột ngột, dạt bờ; phần đầu ngực và gan tụy chuyển vàng nhạt, mang vàng hoặc nâu; thân bạc màu. Tỷ lệ chết có thể tới 100% trong 3–5 ngày.', 'Shrimp (often 50–70 days old) feed heavily then stop suddenly and gather at the edge; cephalothorax and hepatopancreas turn pale yellow, gills yellow or brown; body bleached. Mortality can reach 100% within 3–5 days.', '虾（多在50–70日龄）先异常大量摄食后突然停食、靠边；头胸部及肝胰腺变淡黄，鳃发黄或发褐；体色发白。3–5天内死亡率可达100%。'),
    causes: L('Lây qua tôm giống mang virus, giáp xác hoang dã trong nguồn nước; bùng phát khi tôm sốc do thay đổi môi trường (pH, nhiệt độ, độ mặn).', 'Spread by carrier seed and wild crustaceans in intake water; outbreaks follow stress from environmental change (pH, temperature, salinity).', '通过带毒苗种及水源中的野生甲壳类传播；环境（pH、温度、盐度）变化引起应激时暴发。'),
    prevention: L('Giống xét nghiệm RT-PCR âm tính YHV; lọc và sát trùng nước cấp, rào chắn giáp xác; giữ môi trường ổn định, tránh sốc.', 'RT-PCR-negative seed; filter and disinfect intake water, fence out crustaceans; keep conditions stable.', '苗种RT-PCR检测YHV阴性；过滤并消毒进水，阻隔甲壳类；保持环境稳定，避免应激。'),
    treatment: L('Chưa có thuốc đặc trị. Bệnh thuộc nhóm phải báo cơ quan thú y: cách ly ao, xét nghiệm, sát trùng nước trước khi thải, thu hoạch hoặc tiêu hủy theo hướng dẫn của cơ quan thú y địa phương.', 'No cure. Report to the veterinary authority: isolate the pond, test, disinfect water before discharge, and harvest or destroy as instructed by local officers.', '尚无特效药。须向兽医部门报告：隔离池塘、检测、排放前消毒池水，并按当地兽医部门指导收获或销毁。'),
  },
  {
    slug: 'hoai-tu-co-imnv', species: 'shrimp', severity: 'medium', products: ['vita-c-tat-new', 'mix-79', 'vh-canci-milk'],
    name: L('Bệnh hoại tử cơ (IMNV)', 'Infectious Myonecrosis (IMNV)', '传染性肌肉坏死病（IMNV）'),
    pathogen: L('Virus gây hoại tử cơ (Infectious myonecrosis virus – IMNV), virus RNA', 'Infectious myonecrosis virus (IMNV), an RNA virus', '传染性肌肉坏死病毒（IMNV），RNA病毒'),
    symptoms: L('Cơ ở các đốt bụng cuối và đuôi trắng đục rồi chuyển đỏ (như tôm luộc); tôm yếu, chết rải rác kéo dài, tăng sau khi bị sốc (kéo lưới, thay đổi nhiệt độ, độ mặn). Dễ nhầm với đục cơ do sốc môi trường — cần xét nghiệm RT-PCR.', 'Opaque white muscle in the distal abdominal segments and tail that later turns red (cooked appearance); weak shrimp with prolonged, scattered mortality that rises after stress (netting, temperature or salinity change). Easily confused with stress-related opaque muscle — confirm by RT-PCR.', '腹部末端几节及尾部肌肉先呈乳白色，后转红（似煮熟）；虾体虚弱，零星死亡持续，应激（拉网、温度或盐度变化）后加剧。易与环境应激导致的肌肉白浊混淆，需RT-PCR确诊。'),
    causes: L('Tôm giống mang virus; sốc nhiệt độ, độ mặn, thiếu oxy làm bệnh bộc phát.', 'Carrier seed; temperature/salinity shock and low oxygen trigger outbreaks.', '苗种带毒；温度、盐度骤变及缺氧诱发。'),
    prevention: L('Giống xét nghiệm RT-PCR âm tính IMNV; hạn chế thao tác gây sốc; giữ nhiệt độ, độ mặn, oxy ổn định; bổ sung khoáng, vitamin C theo nhãn.', 'RT-PCR-negative seed; minimise stressful handling; keep temperature, salinity and oxygen stable; minerals and vitamin C per label.', '苗种RT-PCR检测IMNV阴性；减少引起应激的操作；保持温度、盐度、溶解氧稳定；按标签补充矿物质与维生素C。'),
    treatment: L('Chưa có thuốc đặc trị. Giảm sốc (tăng oxy, ổn định môi trường, giảm cho ăn), vớt tôm yếu, chết; báo cán bộ thú y khi nghi ngờ.', 'No cure. Reduce stress (more oxygen, stable conditions, less feed), remove weak and dead shrimp; inform the veterinary officer when suspected.', '尚无特效药。减少应激（加强增氧、稳定环境、减料），捞出弱虾、死虾；疑似时通报兽医人员。'),
  },
  {
    slug: 'lien-cau-khuan-ca-ro-phi', species: 'fish', severity: 'high', products: ['ben-bkc', 'vh-dio-99', 'amin-care'],
    name: L('Bệnh liên cầu khuẩn trên cá rô phi', 'Streptococcosis in Tilapia', '罗非鱼链球菌病'),
    pathogen: L('Vi khuẩn Streptococcus agalactiae và Streptococcus iniae', 'Streptococcus agalactiae and Streptococcus iniae', '无乳链球菌（Streptococcus agalactiae）与海豚链球菌（Streptococcus iniae）'),
    symptoms: L('Cá bơi xoắn vặn, mất phương hướng, nổi lờ đờ; mắt lồi, đục, xuất huyết; bụng chướng, xuất huyết gốc vây, nắp mang; chết rải rác kéo dài, nhiều ở cá trên 100 g.', 'Erratic spiralling swimming, loss of balance, lethargy; exophthalmia, cloudy or bloody eyes; distended belly, haemorrhages at fin bases and opercula; prolonged mortality, mostly in fish above 100 g.', '鱼打转狂游、失去平衡、浮游迟缓；眼球突出、混浊或出血；腹部膨胀，鳍基、鳃盖出血；死亡持续，多见于100 g以上的鱼。'),
    causes: L('Nhiệt độ nước cao (trên khoảng 30 °C) kéo dài, mật độ cao, oxy thấp, nước ô nhiễm hữu cơ, cho ăn dư.', 'Prolonged high water temperature (above about 30 °C), high density, low oxygen, organic pollution and overfeeding.', '水温长期偏高（约30 °C以上）、密度高、缺氧、有机污染、投喂过量。'),
    prevention: L('Giảm mật độ và lượng ăn trong mùa nóng; giữ oxy ≥ 4 mg/L, tăng mực nước, thay nước; sát trùng nước định kỳ theo nhãn; vớt cá bệnh, cá chết; có thể dùng vắc-xin phòng liên cầu đã được cấp phép.', 'Lower density and feed in the hot season; keep oxygen ≥ 4 mg/L, deepen and exchange water; disinfect water routinely per label; remove sick and dead fish; licensed streptococcal vaccines can be used.', '高温季节降低密度与投喂量；保持溶解氧 ≥ 4 mg/L，加深水位并换水；按标签定期消毒水体；捞出病鱼、死鱼；可使用已获准的链球菌疫苗。'),
    treatment: L('Giảm 30–50% thức ăn, cải thiện môi trường. Dùng kháng sinh chỉ khi có chẩn đoán, kháng sinh đồ và kê đơn của bác sĩ thú y; tuân thủ thời gian ngưng thuốc trước thu hoạch.', 'Cut feed by 30–50% and improve water quality. Antibiotics only with diagnosis, antibiogram and veterinary prescription; respect withdrawal times before harvest.', '减料30–50%，改善水质。抗生素仅在诊断、药敏试验并有兽医处方后使用；收获前遵守休药期。'),
  },
  {
    slug: 'tilv-ca-ro-phi', species: 'fish', severity: 'high', products: ['vh-dio-99', 'ben-bkc'],
    name: L('Bệnh do virus TiLV trên cá rô phi', 'Tilapia Lake Virus Disease (TiLV)', '罗非鱼湖病毒病（TiLV）'),
    pathogen: L('Virus hồ cá rô phi (Tilapia lake virus – TiLV), virus RNA', 'Tilapia lake virus (TiLV), an RNA virus', '罗非鱼湖病毒（TiLV），RNA病毒'),
    symptoms: L('Cá bỏ ăn, lờ đờ, sẫm hoặc bạc màu; tróc vảy, loét da, xuất huyết; mắt lồi, đục; bụng chướng. Thường gặp ở cá giống và cá mới thả trong 1 tháng đầu; tỷ lệ chết từ 20% đến 90% (WOAH).', 'Inappetence, lethargy, darkened or pale skin; scale loss, skin erosions, haemorrhages; exophthalmia and cloudy eyes; distended belly. Mostly in fingerlings and in the first month after stocking; mortality 20–90% (WOAH).', '停食、迟缓，体色变暗或发白；鳞片脱落、皮肤溃烂、出血；眼球突出、混浊；腹部膨胀。多见于鱼种及放养后第一个月；死亡率20%–90%（WOAH）。'),
    causes: L('Lây qua cá giống mang virus và nước; bùng phát khi cá bị sốc vận chuyển, nhiệt độ cao, chất lượng nước kém.', 'Spread by carrier fingerlings and water; outbreaks after transport stress, high temperature and poor water quality.', '通过带毒鱼种及水体传播；运输应激、高温、水质差时暴发。'),
    prevention: L('Mua giống rõ nguồn gốc, có xét nghiệm RT-PCR; cách ly và theo dõi cá mới; không dùng chung dụng cụ giữa các ao; giữ nước tốt, giảm sốc khi vận chuyển.', 'Buy traceable, RT-PCR-tested fingerlings; quarantine new fish; do not share equipment between ponds; keep water quality good and reduce transport stress.', '购买来源可追溯、经RT-PCR检测的鱼种；新鱼隔离观察；各池不共用工具；保持良好水质，减少运输应激。'),
    treatment: L('Chưa có thuốc đặc trị. Báo cán bộ thú y, cách ly ao, ngưng chuyển cá đi nơi khác, tiêu hủy cá chết đúng cách và sát trùng ao trước vụ sau.', 'No cure. Inform the veterinary officer, isolate the pond, stop moving fish, dispose of dead fish properly and disinfect before the next crop.', '尚无特效药。通报兽医人员，隔离池塘，停止转运鱼只，妥善处理死鱼，下一茬前彻底消毒。'),
  },
  {
    slug: 'trung-banh-xe-ca', species: 'fish', severity: 'medium', products: ['ben-bkc', 'vh-dio-99'],
    name: L('Bệnh trùng bánh xe trên cá', 'Trichodiniasis in Fish', '鱼类车轮虫病'),
    pathogen: L('Nguyên sinh động vật Trichodina spp. (trùng bánh xe) ký sinh ở da, mang', 'Trichodina spp. protozoa parasitising skin and gills', '寄生于皮肤、鳃的车轮虫（Trichodina spp.）原生动物'),
    symptoms: L('Da, mang tiết nhiều nhớt, có lớp mờ trắng đục; cá cọ mình vào thành ao, nổi đầu, bơi lờ đờ; mang nhợt, thối mang khi nặng. Gây chết nhiều ở cá giống.', 'Excess mucus and a greyish film on skin and gills; fish flash against pond walls, gasp at the surface and swim sluggishly; pale gills, gill rot in heavy cases. Heavy losses in fingerlings.', '皮肤、鳃黏液增多，表面有灰白膜；鱼体在池壁擦身，浮头，游动迟缓；鳃发白，严重时烂鳃。鱼种死亡多。'),
    causes: L('Mật độ cao, nước bẩn, nhiều chất hữu cơ; thời tiết chuyển mùa, nhiệt độ thấp; cá giống yếu.', 'High density, dirty water rich in organic matter; seasonal change and low temperature; weak fingerlings.', '密度高、水质脏、有机物多；换季、低温；鱼种体弱。'),
    prevention: L('Cải tạo ao, bón vôi trước khi thả; tắm cá giống bằng nước muối 2–3% trong 5–15 phút trước khi thả; giữ nước sạch, mật độ hợp lý.', 'Prepare and lime the pond before stocking; bathe fingerlings in 2–3% salt water for 5–15 minutes before stocking; keep water clean and density reasonable.', '放养前清塘施石灰；鱼种放养前用2–3%盐水浸浴5–15分钟；保持水质清洁、密度合理。'),
    treatment: L('Soi nhớt da, mang dưới kính hiển vi để xác định. Thay nước, giảm cho ăn; sát trùng nước bằng sản phẩm có công dụng giảm nguyên sinh động vật theo đúng nhãn; theo dõi cá sau 2–3 ngày.', 'Confirm by microscopy of skin and gill mucus. Exchange water and reduce feeding; disinfect the water with a product labelled against protozoa, at the label dose; check the fish again after 2–3 days.', '镜检皮肤、鳃黏液确诊。换水、减料；使用标签注明可减少原生动物的产品按标签剂量消毒水体；2–3天后复查。'),
  },
];

module.exports = { FIXES, ADDED };
