'use strict';
/**
 * CRM — khách hàng được gom tự động từ đơn hàng và form liên hệ (khóa = số điện thoại chuẩn hóa),
 * rồi chăm sóc trong /admin/customers (loại khách, giai đoạn, ghi chú, lịch gọi lại).
 */
const { query, one } = require('../config/db');

const TYPES = { 'ho-nuoi': 'Hộ nuôi', 'trang-trai': 'Trang trại / Công ty nuôi', 'dai-ly': 'Đại lý', 'ky-thuat': 'Kỹ thuật / Tư vấn', khac: 'Khác' };
const STAGES = { moi: 'Mới', 'tu-van': 'Đang tư vấn', 'bao-gia': 'Đã báo giá', 'da-mua': 'Đã mua', 'than-thiet': 'Khách quen', 'tam-dung': 'Tạm dừng' };
const NOTE_KINDS = { note: 'Ghi chú', call: 'Gọi điện', zalo: 'Zalo', visit: 'Thăm ao', order: 'Đơn hàng' };

/** "+84 912-345-678" → "0912345678" */
function normPhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('84') && d.length >= 11) d = `0${d.slice(2)}`;
  return d.slice(0, 15);
}

/** Create or enrich a customer from an order / inquiry (never overwrites what staff typed). */
async function touch({ phone, name, email, province, address, company, source, dealer }) {
  const ph = normPhone(phone);
  if (ph.length < 8) return null;
  await query(
    `INSERT INTO customers (phone, name, email, province, address, company, source, type)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE
       name = IF(name = '', VALUES(name), name), email = COALESCE(email, VALUES(email)),
       province = COALESCE(province, VALUES(province)), address = COALESCE(address, VALUES(address)),
       company = COALESCE(company, VALUES(company))`,
    [ph, String(name || '').slice(0, 160), email || null, province || null, address || null, company || null, source || null, dealer ? 'dai-ly' : 'ho-nuoi']
  );
  return one('SELECT * FROM customers WHERE phone = ?', [ph]);
}

/** Back-fill customers from existing orders and inquiries (idempotent). */
async function sync() {
  const orders = await query('SELECT customer_name, phone, email, province, address FROM orders ORDER BY id');
  for (const o of orders) await touch({ phone: o.phone, name: o.customer_name, email: o.email, province: o.province, address: o.address, source: 'don-hang' });
  const inq = await query("SELECT kind, name, phone, email, company, province FROM inquiries WHERE kind <> 'newsletter' ORDER BY id");
  for (const i of inq) await touch({ phone: i.phone, name: i.name, email: i.email, province: i.province, company: i.company, source: `form-${i.kind}`, dealer: i.kind === 'dealer' });
  // Customers with a completed order move from "Mới/Tư vấn/Báo giá" to "Đã mua"
  await query(`UPDATE customers c SET stage = 'da-mua' WHERE stage IN ('moi','tu-van','bao-gia') AND EXISTS
    (SELECT 1 FROM orders o WHERE o.status = 'completed' AND REPLACE(REPLACE(REPLACE(o.phone,' ',''),'.',''),'-','') IN (c.phone, CONCAT('+84', SUBSTRING(c.phone, 2)), CONCAT('84', SUBSTRING(c.phone, 2))))`);
}

/** Order stats per normalised phone. */
async function orderStats() {
  const rows = await query('SELECT phone, status, total, created_at FROM orders');
  const m = {};
  for (const r of rows) {
    const k = normPhone(r.phone);
    const s = (m[k] = m[k] || { n: 0, spent: 0, last: null });
    if (r.status === 'cancelled') continue;
    s.n += 1;
    s.spent += Number(r.total) || 0;
    if (!s.last || r.created_at > s.last) s.last = r.created_at;
  }
  return m;
}

module.exports = { TYPES, STAGES, NOTE_KINDS, normPhone, touch, sync, orderStats };
