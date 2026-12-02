// Bộ hồ sơ đăng sản phẩm TikTok Shop cho Thủy Sản Tím.
// Chạy: node tiktok-shop/build-kit.mjs  (từ thư mục Thuysantim)
// Ra: tiktok-shop/san-pham-tiktok.csv, tiktok-shop/mo-ta/<slug>.txt, tiktok-shop/anh/<slug>.jpg (1080×1080 nền trắng)
//
// KHÓA (người dùng 2026-12-02), xem CONG-TY-NOBEN/TAI-LIEU-KINH-DOANH/CHINH-SACH-NEN-TANG/HUONG-DAN-AP-DUNG.md:
//  - Không ghi mã số tiếp nhận, TCCS, nhà phân phối, nhà sản xuất (No Ben).
//  - Không hotline/Zalo/web trong mô tả (sàn phạt dẫn khách ra ngoài) → "Nhắn tin cho shop".
//  - Không chữ thuốc/trị/bệnh/kháng sinh/diệt/bổ gan; sản phẩm là "xử lý môi trường" / "thức ăn bổ sung".
//  - 5 hóa chất KHÔNG đăng sàn: BEN BKC, VH-GLUBENCO PRO, VH-DIO 99, BEN COPPER 500, SUPER CUT ALGA.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const out = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(out, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "nhan", "san-pham.json"), "utf8"));

// Giá TikTok = giá NET (Noben giao) × 3,3 — người dùng chốt 2026-12-02.
// Giá NET nội bộ: nhan/gia-noi-bo.json (không commit).
const GNB = JSON.parse(fs.readFileSync(path.join(root, "nhan", "gia-noi-bo.json"), "utf8"));
const HE_SO_TIKTOK = GNB.he_so_tiktok || 3.3;
const giaTikTok = (slug) => (GNB.gia_net[slug] ? Math.round(GNB.gia_net[slug] * HE_SO_TIKTOK) : "");

const KHONG_DANG =new Set(["ben-bkc", "vh-glubenco-pro", "vh-dio-99", "ben-copper-500", "super-cut-alga"]);

// Viết lại câu chữ cho hợp chính sách sàn (không đổi liều, chỉ đổi cách gọi).
const SUA = [
  [/^Hỗ trợ bồi bổ gan, trộn ăn hoặc tạt ao$/, "Bổ sung sorbitol, methionine, betaine – hỗ trợ chức năng gan tụy"],
  [/Hỗ trợ bồi bổ gan, giải độc gan, tái tạo chức năng gan cho tôm/, "Hỗ trợ chức năng gan tụy của tôm"],
  [/Giúp tôm cá bồi bổ gan, /, "Hỗ trợ chức năng gan tụy, giúp tôm cá "],
  [/Trường hợp gan yếu, có dấu hiệu dịch bệnh:/, "Trường hợp gan tụy yếu:"],
  [/^Trong điều trị bệnh:/, "Khi môi trường ao xấu:"],
  [/Khi có dấu hiệu bệnh phân trắng, phân lỏng, phân đứt khúc:/, "Khi tôm có dấu hiệu phân lỏng, phân đứt khúc:"],
  [/Khi có dấu hiệu bệnh đường ruột:/, "Khi đường ruột tôm yếu:"],
  [/Khi tôm bệnh, bắt mồi kém, chậm lớn:/, "Khi tôm bắt mồi kém, chậm lớn:"],
  [/Hỗ trợ ngăn ngừa bệnh đường ruột, phân trắng, trống đường ruột/, "Hỗ trợ đường ruột tôm khỏe, hạn chế phân lỏng, trống ruột"],
  [/ và Kháng sinh\./, "."],
  [/Giải độc phèn, giải độc kim loại nặng, thuốc trừ sâu tồn dư ở đáy ao/, "Hỗ trợ khử phèn, kết tủa kim loại nặng tồn dư ở đáy ao"],
  [/Hỗ trợ điều trị bệnh phân trắng, gan tụy, trống đường ruột trên tôm\./, "Hỗ trợ đường ruột và gan tụy của tôm."],
  [/, tăng hiệu quả sử dụng sản phẩm để điều trị bệnh\./, ", tăng hiệu quả hấp thu dinh dưỡng."],
  [/^Hỗ trợ điều trị bệnh: (.*) và liên tục đến khi hết bệnh\./, "Khi đường ruột tôm yếu: $1 và dùng liên tục đến khi tôm ổn định."],
];
const CAM = /thuốc|đặc trị|chữa|điều trị|\btrị\b|phòng bệnh|bệnh|kháng sinh|diệt|bổ gan|giải độc gan|tốt nhất|số 1|zalo|hotline|1900|\.com/i;
const boLoi = [];
const sach = (slug) => (s) => {
  let t = s;
  for (const [a, b] of SUA) t = t.replace(a, b);
  if (CAM.test(t)) { boLoi.push(`${slug}: ${t}`); return null; } // còn chữ cấm → bỏ câu, báo lại
  return t;
};

fs.rmSync(path.join(out, "mo-ta"), { recursive: true, force: true });
fs.rmSync(path.join(out, "anh"), { recursive: true, force: true });
fs.mkdirSync(path.join(out, "mo-ta"), { recursive: true });
fs.mkdirSync(path.join(out, "anh"), { recursive: true });

const NHOM = { "moi-truong": "Xử lý môi trường ao nuôi", "thuc-an": "Thức ăn bổ sung thủy sản" };
const thieu = (s) => !s || s.includes("[ĐIỀN") || s === "In trên bao bì";
const csv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const rows = [["slug", "ten_san_pham_tiktok", "nhom", "quy_cach", "so_moi_thung", "gia_ban_vnd", "can_nang_g", "anh", "mo_ta_file", "can_bo_sung"]];

for (const p of data.san_pham) {
  if (KHONG_DANG.has(p.slug)) continue;
  const s = sach(p.slug);
  const quy = p.quy_cach_gia || p.quy_cach || "";
  const phuDe = s(p.phu_de) || "";
  const title = `${p.ten}${phuDe ? " – " + phuDe : ""}${quy && !thieu(quy) ? " – " + quy : ""} | Thủy Sản Tím`.slice(0, 255);

  const congDung = p.cong_dung.map(s).filter(Boolean);
  const huongDan = p.huong_dan.filter((h) => !h.includes("[ĐIỀN")).map(s).filter(Boolean);
  const moTa = [
    `${p.ten}${phuDe ? " – " + phuDe : ""}`,
    "",
    "✅ CÔNG DỤNG",
    ...congDung.map((c) => `• ${c}`),
    "",
    "🧪 THÀNH PHẦN",
    ...p.thanh_phan.map((c) => `• ${c}`),
    "",
    "📋 HƯỚNG DẪN SỬ DỤNG",
    ...(huongDan.length ? huongDan.map((c) => `• ${c}`) : ["• Xem hướng dẫn chi tiết trên bao bì."]),
    "",
    "📦 QUY CÁCH: " + (thieu(quy) ? "Xem trên bao bì" : quy),
    "🗄 BẢO QUẢN: " + p.bao_quan,
    "",
    "💬 Cần tư vấn liều dùng theo ao? Nhắn tin cho shop, kỹ thuật viên hỗ trợ miễn phí.",
    "Chỉ dùng trong nuôi trồng thủy sản.",
  ].join("\n");
  fs.writeFileSync(path.join(out, "mo-ta", `${p.slug}.txt`), moTa, "utf8");

  const src = path.join(root, "public", "img", "products", `${p.slug}.webp`);
  const dst = path.join(out, "anh", `${p.slug}.jpg`);
  let anh = "";
  if (fs.existsSync(src)) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-vf",
      "scale=1000:1000:force_original_aspect_ratio=decrease,pad=1080:1080:(ow-iw)/2:(oh-ih)/2:white", "-q:v", "2", dst]);
    anh = `anh/${p.slug}.jpg`;
  }

  const can = [];
  if (p.huong_dan.some((h) => h.includes("[ĐIỀN"))) can.push("liều dùng");
  if (thieu(quy)) can.push("quy cách");
  if (!anh) can.push("ảnh");
  const gia = giaTikTok(p.slug);
  if (!gia) can.push("giá NET");
  can.push("cân nặng đóng gói");

  rows.push([p.slug, title, NHOM[p.nhom] || p.nhom, thieu(quy) ? "" : quy, p.so_moi_thung || "", gia, "", anh, `mo-ta/${p.slug}.txt`, can.join(", ")]);
}

fs.writeFileSync(path.join(out, "san-pham-tiktok.csv"), "\uFEFF" + rows.map((r) => r.map(csv).join(",")).join("\r\n"), "utf8");
console.log(`OK: ${rows.length - 1} sản phẩm (bỏ ${KHONG_DANG.size} hóa chất không đăng sàn) → ${out}`);
if (boLoi.length) console.log("Đã bỏ các câu còn chữ cấm:\n  " + boLoi.join("\n  "));
