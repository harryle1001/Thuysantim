'use strict';
const fs = require('fs');
const path = require('path');
const { query, one } = require('../config/db');
const data = require('./seed-data');

const J = (o) => JSON.stringify(o);

async function seedSettings() {
  for (const [key, value] of Object.entries(data.settings)) {
    await query('INSERT IGNORE INTO settings (`key`, `value`) VALUES (?, ?)', [key, J(value)]);
  }
}

/** Reading time from the Vietnamese body (≈200 words/minute). */
function readMinutes(post) {
  const words = String(post.body.vi || '').replace(/[#*>|`_\[\]()-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return post.read || Math.max(2, Math.round(words / 200));
}

/** 4K cover made by scripts/covers/build.js, if it has been built and shipped (public/img/blog/<slug>.webp). */
const BLOG_IMG = path.join(__dirname, '..', '..', 'public', 'img', 'blog');
const hasCover = (slug) => fs.existsSync(path.join(BLOG_IMG, `${slug}.webp`));

/**
 * Articles are added by slug, never overwritten: new guides shipped in a release
 * reach existing databases, and posts edited in the admin are left alone.
 * A post with a fixed `date` keeps that publication date; older posts use `daysAgo` (relative to the insert).
 * A post whose cover file is not built yet gets no cover (the SVG fallback is shown) until syncNewCovers runs.
 */
async function seedPosts() {
  let added = 0;
  for (const p of data.posts) {
    const published = p.date ? new Date(p.date) : new Date(Date.now() - p.daysAgo * 86400000);
    const r = await query(
      `INSERT IGNORE INTO posts (slug, title, excerpt, body, topic, cover, read_minutes, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.slug, J(p.title), J(p.excerpt), J(p.body), p.topic, hasCover(p.slug) ? `/img/blog/${p.slug}.webp` : '', readMinutes(p), published]
    );
    added += r.affectedRows || 0;
  }
  if (added) console.log(`[db] Đã thêm ${added} bài viết mới.`);
}

/** Every start: dated seed posts (batch E on) still without a cover get theirs once the file ships. Covers set in the admin are never touched. */
async function syncNewCovers() {
  const slugs = data.posts.filter((p) => p.date).map((p) => p.slug).filter(hasCover); // batches from E on (older ones: covers_v1)
  if (!slugs.length) return;
  const r = await query("UPDATE posts SET cover = CONCAT('/img/blog/', slug, '.webp') WHERE slug IN (?) AND (cover IS NULL OR cover = '')", [slugs]);
  if (r.affectedRows) console.log(`[db] Đã gán ảnh bìa cho ${r.affectedRows} bài viết.`);
}

/**
 * One-time switch from the sample catalogue to the real 15 products (catalog-v2):
 * add the real products, hide the samples, point disease pages at the replacements.
 * Runs once per database (settings key `catalog_v2`), so later admin edits are kept.
 */
async function syncCatalogV2() {
  const done = await one("SELECT `value` FROM settings WHERE `key` = 'catalog_v2'");
  if (done) return;
  const { products, REPLACES } = require('./catalog-v2');
  const cats = {};
  for (const [i, c] of data.categories.entries()) {
    const r = await query(
      'INSERT INTO categories (slug, name, description, icon, sort_order) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)',
      [c.slug, J(c.name), J(c.description), c.icon, i]
    );
    cats[c.slug] = r.insertId;
  }
  const ids = {};
  for (const p of products) {
    const r = await query(
      `INSERT INTO products (slug, sku, category_id, species, name, summary, description, composition, usage_text, dosage, variants, image, color, badge, is_featured, is_active, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
      [p.slug, p.sku, cats[p.cat], p.species, J(p.name), J(p.summary), J(p.description), J(p.composition), J(p.usage), J(p.dosage), J(p.variants), p.image, p.color, p.badge, p.featured, p.sort]
    );
    ids[p.slug] = r.insertId;
  }
  const old = Object.keys(REPLACES);
  const oldRows = await query('SELECT id, slug FROM products WHERE slug IN (?)', [old]);
  const map = {};
  for (const r of oldRows) map[r.id] = ids[REPLACES[r.slug]];
  await query('UPDATE products SET is_active = 0, is_featured = 0 WHERE slug IN (?)', [old]);
  const diseases = await query('SELECT id, product_ids FROM diseases');
  for (const d of diseases) {
    const next = [...new Set(String(d.product_ids || '').split(',').filter(Boolean).map((id) => map[id] || id))].join(',');
    if (next !== d.product_ids) await query('UPDATE diseases SET product_ids = ? WHERE id = ?', [next, d.id]);
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('catalog_v2', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Đã chuyển sang danh mục thật: ${products.length} sản phẩm, ẩn ${oldRows.length} sản phẩm mẫu.`);
}

/**
 * One-time contact update (settings key `contact_v2`): real hotline/Zalo and address replace the sample ones,
 * and product images get a cache-busting version because the packshots were re-rendered with the hotline.
 */
async function syncContactV2() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'contact_v2'")) return;
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  const fresh = data.settings.company;
  for (const k of ['address', 'hotline', 'phone', 'zalo', 'mapEmbed']) company[k] = fresh[k];
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("UPDATE products SET image = CONCAT(SUBSTRING_INDEX(image, '?', 1), '?v=2') WHERE image LIKE '/img/products/%'");
  await query("INSERT INTO settings (`key`, `value`) VALUES ('contact_v2', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã cập nhật hotline, Zalo, địa chỉ công ty.');
}

/**
 * One-time clean-up (settings key `contact_v3`): the company is newly founded, so the sample scale/history claims go.
 * Updates the contact email, drops the homepage stats, unpublishes the sample "new lab" news post and
 * rewrites the "2,000 ponds" sentence in stored articles.
 */
async function syncContactV3() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'contact_v3'")) return;
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  company.email = data.settings.company.email;
  if (company.taxCode === '1801234567') { company.taxCode = ''; company.licenseDate = ''; company.licenseIssuer = ''; } // mã số thuế mẫu
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("DELETE FROM settings WHERE `key` = 'stats'");
  await query("UPDATE posts SET is_published = 0 WHERE slug = 'thuy-san-tim-khanh-thanh-phong-lab-vi-sinh'");
  const swaps = [
    ['áp dụng tại hơn 2.000 ao nuôi', 'áp dụng trong quá trình tư vấn ao nuôi'],
    ['our engineers use across 2,000+ ponds', 'our engineers use'],
    ['applies across 2,000+ ponds', 'applies'],
  ];
  for (const [a, b] of swaps) await query('UPDATE posts SET excerpt = REPLACE(excerpt, ?, ?), body = REPLACE(body, ?, ?)', [a, b, a, b]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('contact_v3', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã cập nhật email, gỡ số liệu và bài viết mẫu không đúng thực tế.');
}

/** One-time sync (key `covers_v1`): every seeded post gets its own 4K cover (public/img/blog/<slug>.webp). */
async function syncCovers() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'covers_v1'")) return;
  for (const p of data.posts) {
    await query("UPDATE posts SET cover = ? WHERE slug = ? AND (cover IS NULL OR cover = '')", [`/img/blog/${p.slug}.webp`, p.slug]);
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('covers_v1', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã gán ảnh bìa 4K cho các bài viết.');
}

/** One-time sync (key `label_v3`): new packaging images (new address/hotline on the labels) + no representative shown. */
async function syncLabelV3() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'label_v3'")) return;
  await query("UPDATE products SET image = CONCAT(SUBSTRING_INDEX(image, '?', 1), '?v=3') WHERE image LIKE '/img/products/%'");
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  company.representative = '';
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('label_v3', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã cập nhật ảnh nhãn sản phẩm và bỏ dòng người đại diện.');
}

/** One-time sync (key `contact_v6`): hotline 1900 252 667 (Zalo stays on the mobile number: 1900 numbers cannot use Zalo). */
/** One-time sync (key `social_v1`): real Facebook, TikTok, Instagram links replace the placeholders. */
async function syncSocialV1() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'social_v1'")) return;
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  const fresh = data.settings.company;
  for (const k of ['facebook', 'youtube', 'tiktok', 'instagram']) {
    if (!company[k] || /^https?:\/\/[^/]+\/?$/.test(company[k])) company[k] = fresh[k];
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('social_v1', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã gắn link Facebook, TikTok, Instagram.');
}

async function syncContactV6() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'contact_v6'")) return;
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  Object.assign(company, { hotline: data.settings.company.hotline, phone: data.settings.company.phone });
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  for (const col of ['excerpt', 'body']) await query(`UPDATE posts SET ${col} = REPLACE(${col}, '0869 739 679', '1900 252 667')`);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('contact_v6', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã đổi hotline sang 1900 252 667.');
}

/** One-time sync (key `contact_v5`): registration-certificate phone number, no bank account shown. */
async function syncContactV5() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'contact_v5'")) return;
  const get = async (k) => { const r = await one('SELECT `value` FROM settings WHERE `key` = ?', [k]); try { return r ? JSON.parse(r.value) : {}; } catch (e) { return {}; } };
  const put = (k, v) => query('INSERT INTO settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)', [k, J(v)]);
  const company = await get('company');
  Object.assign(company, { hotline: data.settings.company.hotline, phone: data.settings.company.phone, zalo: data.settings.company.zalo });
  await put('company', company);
  await put('bank', data.settings.bank);
  const payments = await get('payments');
  payments.vietqr = false;
  await put('payments', payments);
  for (const col of ['excerpt', 'body']) await query(`UPDATE posts SET ${col} = REPLACE(${col}, '0934 246 420', '0869 739 679')`);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('contact_v5', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã đổi số điện thoại theo giấy đăng ký và bỏ tài khoản ngân hàng.');
}

/** One-time company-info sync (key `company_v4`): data from the business registration certificate of 20/11/2026. */
async function syncCompanyV4() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'company_v4'")) return;
  const row = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = row ? JSON.parse(row.value) : {}; } catch (e) { company = {}; }
  const src = data.settings.company;
  for (const k of ['legal', 'address', 'mapEmbed', 'taxCode', 'licenseDate', 'licenseIssuer', 'representative']) company[k] = src[k];
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company_v4', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã cập nhật thông tin pháp lý và địa chỉ công ty.');
}

/**
 * One-time article clean-up (settings key `post_fixes_v3`): delete the retired articles and apply the
 * fact-check corrections (src/db/post-fixes.js) to stored posts. Later admin edits are not touched again.
 */
async function syncPostFixes() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'post_fixes_v3'")) return;
  const fx = require('./post-fixes');
  const del = await query('DELETE FROM posts WHERE slug IN (?)', [fx.RETIRED]);
  let fixed = 0;
  for (const slug of Object.keys(fx.FIXES)) {
    const row = await one('SELECT title, excerpt, body FROM posts WHERE slug = ?', [slug]);
    if (!row) continue;
    const o = fx.applyToRow(slug, row);
    await query('UPDATE posts SET title = ?, excerpt = ?, body = ? WHERE slug = ?', [o.title, o.excerpt, o.body, slug]);
    fixed += 1;
  }
  for (const [from, to] of fx.UPGRADES) {
    if (to.includes(from)) continue; // already contains the new wording (substring pair); handled by the longer pairs above
    await query('UPDATE posts SET excerpt = REPLACE(excerpt, ?, ?), body = REPLACE(body, ?, ?)', [from, to, from, to]);
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('post_fixes_v3', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Kiểm chứng bài viết: xóa ${del.affectedRows || 0} bài bịa, sửa ${fixed} bài.`);
}

/** One-time (settings key `author_v2`): articles are written by the company's technical department. */
async function syncAuthor() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'author_v2'")) return;
  await query("UPDATE posts SET author = 'Phòng Kỹ thuật Thủy Sản Tím' WHERE author = 'Thủy Sản Tím'");
  await query("INSERT INTO settings (`key`, `value`) VALUES ('author_v2', ?)", [J(new Date().toISOString())]);
}

/** One-time sync (key `bank_v1`): HDBank company account (notice of 27/11/2026) → bật chuyển khoản VietQR. */
async function syncBankV1() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'bank_v1'")) return;
  const put = (k, v) => query('INSERT INTO settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)', [k, J(v)]);
  const r = await one("SELECT `value` FROM settings WHERE `key` = 'payments'");
  let payments = {};
  try { payments = r ? JSON.parse(r.value) : {}; } catch (e) { payments = {}; }
  payments.vietqr = true;
  await put('bank', data.settings.bank);
  await put('payments', payments);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('bank_v1', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã gắn tài khoản HDBank và bật chuyển khoản VietQR.');
}

/** One-time sync (key `gsc_v1`): Google Search Console verification token (29/11/2026). */
async function syncGscV1() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'gsc_v1'")) return;
  const r = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = r ? JSON.parse(r.value) : {}; } catch (e) { company = {}; }
  company.gsc = 'cVtDj0vvtu4UeOyoA37LvIHJDbOowNMtnbBu-uJXZwQ';
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('gsc_v1', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã gắn mã xác minh Google Search Console.');
}

/** One-time sync (key `name_v1`): legal name spelled "Thủy" (as on the registration) and lowercase email. */
async function syncNameV1() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'name_v1'")) return;
  const r = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = r ? JSON.parse(r.value) : {}; } catch (e) { company = {}; }
  if (company.legal && typeof company.legal === 'object') for (const k of Object.keys(company.legal)) company.legal[k] = String(company.legal[k] || '').replace(/Thuỷ/g, 'Thủy');
  if (company.email) company.email = String(company.email).trim().toLowerCase();
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('name_v1', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã chuẩn hóa tên pháp lý (Thủy) và email.');
}

/**
 * One-time knowledge audit (settings key `post_fixes_v4`, 02/12/2026): line-level corrections from
 * src/db/post-fixes-v4.json (`db`) on stored posts — discontinued products replaced by the 19 products on sale
 * with label doses, technical errors, outdated names, unlawful cure claims. A line already edited in /admin
 * no longer matches and is left alone.
 */
async function syncPostFixesV4() {
  await applyPostFixFile('post_fixes_v4', './post-fixes-v4.json');
}

/**
 * One-time follow-up (settings key `post_fixes_v5`, src/db/post-fixes-v5.json): the two thin guides
 * (`replace`) get the expanded seed body while the stored body is still the short original (< 1.500 characters,
 * so a version rewritten in /admin is kept); `db` holds line fixes (AHPND name, Penaeus vannamei, cross-links).
 */
async function syncPostFixesV5() {
  await applyPostFixFile('post_fixes_v5', './post-fixes-v5.json');
}

async function applyPostFixFile(key, file) {
  if (await one('SELECT `value` FROM settings WHERE `key` = ?', [key])) return;
  const { db = {}, replace = [] } = require(file);
  const seedBody = Object.fromEntries(data.posts.map((p) => [p.slug, p.body.vi]));
  let fixed = 0;
  for (const slug of new Set([...Object.keys(db), ...replace])) {
    const row = await one('SELECT title, excerpt, body FROM posts WHERE slug = ?', [slug]);
    if (!row) continue;
    const out = {};
    for (const f of ['title', 'excerpt', 'body']) {
      let o; try { o = JSON.parse(row[f]); } catch (e) { o = { vi: String(row[f] || '') }; }
      if (!o || typeof o !== 'object') o = { vi: String(o || '') };
      if (f === 'body' && replace.includes(slug) && String(o.vi || '').length < 1500 && seedBody[slug]) o.vi = seedBody[slug];
      for (const [field, from, to] of db[slug] || []) {
        const cur = String(o.vi || '');
        if (field !== f || (to.includes(from) && cur.includes(to))) continue; // already up to date (pair only appends text)
        o.vi = cur.split(from).join(to);
      }
      out[f] = J(o);
    }
    if (out.title === row.title && out.excerpt === row.excerpt && out.body === row.body) continue;
    await query('UPDATE posts SET title = ?, excerpt = ?, body = ? WHERE slug = ?', [out.title, out.excerpt, out.body, slug]);
    fixed += 1;
  }
  await query('INSERT INTO settings (`key`, `value`) VALUES (?, ?)', [key, J(new Date().toISOString())]);
  console.log(`[db] Kiểm định kiến thức (${key}): sửa ${fixed} bài viết.`);
}

/**
 * One-time disease-guide update (settings key `diseases_v2`, src/db/diseases-v2.js): corrected fields for the
 * original 8 diseases (a field edited in /admin is kept), "related products" pointed at the products on sale,
 * and new diseases (tôm: YHV, IMNV; cá: liên cầu khuẩn, TiLV, trùng bánh xe). Runs after syncCatalog.
 */
async function syncDiseasesV2() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'diseases_v2'")) return;
  const { FIXES, ADDED } = require('./diseases-v2');
  const prods = await query('SELECT id, slug FROM products WHERE is_active = 1');
  const pid = Object.fromEntries(prods.map((p) => [p.slug, p.id]));
  const ids = (slugs) => slugs.map((s) => pid[s]).filter(Boolean).join(',');
  const original = Object.fromEntries(data.diseases.map((d) => [d.slug, d]));
  const FIELDS = ['name', 'pathogen', 'symptoms', 'causes', 'prevention', 'treatment'];
  let fixed = 0;
  for (const [slug, fx] of Object.entries(FIXES)) {
    const row = await one(`SELECT ${FIELDS.join(', ')} FROM diseases WHERE slug = ?`, [slug]);
    if (!row) continue;
    const sets = ['product_ids = ?'];
    const vals = [ids(fx.products)];
    for (const f of FIELDS) {
      if (!fx[f]) continue;
      let cur; try { cur = JSON.parse(row[f]); } catch (e) { cur = null; }
      const orig = original[slug] && original[slug][f];
      if (cur && orig && cur.vi !== orig.vi) continue; // edited in the admin
      sets.push(`${f} = ?`);
      vals.push(J(fx[f]));
    }
    await query(`UPDATE diseases SET ${sets.join(', ')} WHERE slug = ?`, [...vals, slug]);
    fixed += 1;
  }
  const max = await one('SELECT COALESCE(MAX(sort_order), 0) AS m FROM diseases');
  let added = 0;
  for (const [i, d] of ADDED.entries()) {
    const r = await query(
      `INSERT IGNORE INTO diseases (slug, species, severity, name, pathogen, symptoms, causes, prevention, treatment, product_ids, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [d.slug, d.species, d.severity, J(d.name), J(d.pathogen), J(d.symptoms), J(d.causes), J(d.prevention), J(d.treatment), ids(d.products), max.m + 1 + i]
    );
    added += r.affectedRows || 0;
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('diseases_v2', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Tra cứu bệnh: sửa ${fixed} bệnh, thêm ${added} bệnh mới.`);
}

/** One-time sync (key `diseases_zh_v1`, src/db/diseases-zh.js): fill the Chinese text that diseases-v2 left empty. */
async function syncDiseasesZhV1() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'diseases_zh_v1'")) return;
  const { ZH } = require('./diseases-zh');
  let n = 0;
  for (const [slug, fields] of Object.entries(ZH)) {
    const row = await one(`SELECT ${Object.keys(fields).join(', ')} FROM diseases WHERE slug = ?`, [slug]);
    if (!row) continue;
    const sets = [];
    const vals = [];
    for (const [f, zh] of Object.entries(fields)) {
      let cur; try { cur = JSON.parse(row[f]); } catch (e) { cur = null; }
      if (!cur || typeof cur !== 'object' || cur.zh) continue;
      sets.push(`${f} = ?`);
      vals.push(J({ ...cur, zh }));
    }
    if (!sets.length) continue;
    await query(`UPDATE diseases SET ${sets.join(', ')} WHERE slug = ?`, [...vals, slug]);
    n += 1;
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('diseases_zh_v1', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Tra cứu bệnh: thêm bản tiếng Trung cho ${n} bệnh.`);
}

/** Knowledge syncs that need the real catalogue in place: called after syncCatalog (server.js, cli.js). */
/**
 * One-time (settings key `diseases_v3`): Chinese text for the fields written by diseases-v2.js. Only a field whose
 * Vietnamese still equals that file (not edited in /admin) and has no Chinese yet is filled.
 */
async function syncDiseasesV3() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'diseases_v3'")) return;
  const { FIXES, ADDED } = require('./diseases-v2');
  const all = { ...FIXES, ...Object.fromEntries(ADDED.map((d) => [d.slug, d])) };
  const FIELDS = ['name', 'pathogen', 'symptoms', 'causes', 'prevention', 'treatment'];
  let n = 0;
  for (const [slug, d] of Object.entries(all)) {
    const row = await one(`SELECT ${FIELDS.join(', ')} FROM diseases WHERE slug = ?`, [slug]);
    if (!row) continue;
    const sets = [];
    const vals = [];
    for (const f of FIELDS) {
      if (!d[f] || !d[f].zh) continue;
      let cur; try { cur = JSON.parse(row[f]); } catch (e) { cur = null; }
      if (!cur || cur.vi !== d[f].vi || cur.zh) continue;
      sets.push(`${f} = ?`);
      vals.push(J({ ...cur, zh: d[f].zh }));
    }
    if (!sets.length) continue;
    await query(`UPDATE diseases SET ${sets.join(', ')} WHERE slug = ?`, [...vals, slug]);
    n += 1;
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('diseases_v3', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Tra cứu bệnh: thêm bản tiếng Trung cho ${n} bệnh.`);
}

async function syncKnowledge() {
  await syncPostFixesV4();
  await syncDiseasesV2();
  await syncPostFixesV5();
  await syncDiseasesV3();
  await syncDiseasesZhV1();
  await syncPostI18n();
  await syncPostFixesV6();
  await syncPostI18nZhV2();
}

/** One-time (settings key `post_i18n_zh_v2`): refresh the Chinese text of the first 20 translated posts (bold/italic markers that did not render). */
async function syncPostI18nZhV2() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'post_i18n_zh_v2'")) return;
  const tr = require('./post-i18n.json');
  let fixed = 0;
  for (const [slug, t] of Object.entries(tr)) {
    const row = await one('SELECT title, excerpt, body FROM posts WHERE slug = ?', [slug]);
    if (!row) continue;
    const out = {};
    for (const f of ['title', 'excerpt', 'body']) {
      let o; try { o = JSON.parse(row[f]); } catch (e) { o = { vi: String(row[f] || '') }; }
      if (!o || typeof o !== 'object') o = { vi: String(o || '') };
      if (t[f] && t[f].zh) o.zh = t[f].zh;
      out[f] = J(o);
    }
    if (out.title === row.title && out.excerpt === row.excerpt && out.body === row.body) continue;
    await query('UPDATE posts SET title = ?, excerpt = ?, body = ? WHERE slug = ?', [out.title, out.excerpt, out.body, slug]);
    fixed++;
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('post_i18n_zh_v2', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Làm mới bản tiếng Trung (post_i18n_zh_v2): ${fixed} bài viết.`);
}

/** One-time (settings key `post_fixes_v6`): per-language line fixes and removal of a paragraph repeated twice in a row (src/db/post-fixes-v6.json). */
async function syncPostFixesV6() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'post_fixes_v6'")) return;
  const { db = [], dedupe = [] } = require('./post-fixes-v6.json');
  const slugs = new Set([...db.map((x) => x[0]), ...dedupe.map((x) => x[0])]);
  let fixed = 0;
  for (const slug of slugs) {
    const row = await one('SELECT body FROM posts WHERE slug = ?', [slug]);
    if (!row) continue;
    let o; try { o = JSON.parse(row.body); } catch (e) { o = { vi: String(row.body || '') }; }
    if (!o || typeof o !== 'object') o = { vi: String(o || '') };
    for (const [s, l, from, to] of db) if (s === slug && o[l]) o[l] = o[l].split(from).join(to);
    for (const [s, mark] of dedupe) {
      if (s !== slug) continue;
      for (const l of Object.keys(o)) {
        o[l] = String(o[l]).split('\n\n').filter((p, i, a) => !(i > 0 && p === a[i - 1] && p.includes(mark))).join('\n\n');
      }
    }
    const body = J(o);
    if (body === row.body) continue;
    await query('UPDATE posts SET body = ? WHERE slug = ?', [body, slug]);
    fixed++;
  }
  await query("INSERT INTO settings (`key`, `value`) VALUES ('post_fixes_v6', ?)", [J(new Date().toISOString())]);
  console.log(`[db] Kiểm định kiến thức (post_fixes_v6): sửa ${fixed} bài viết.`);
}

/**
 * Every start: English and Chinese translations of the blog (src/db/post-i18n.json) are added to stored posts
 * that do not have that language yet. The Vietnamese text and translations edited in /admin are never overwritten.
 */
async function syncPostI18n() {
  const tr = require('./post-i18n.json');
  let added = 0;
  for (const [slug, t] of Object.entries(tr)) {
    const row = await one('SELECT title, excerpt, body FROM posts WHERE slug = ?', [slug]);
    if (!row) continue;
    const out = {};
    let changed = false;
    for (const f of ['title', 'excerpt', 'body']) {
      let o; try { o = JSON.parse(row[f]); } catch (e) { o = { vi: String(row[f] || '') }; }
      if (!o || typeof o !== 'object') o = { vi: String(o || '') };
      for (const l of ['en', 'zh']) if (!o[l] && t[f] && t[f][l]) { o[l] = t[f][l]; changed = true; }
      out[f] = o;
    }
    if (!changed) continue;
    await query('UPDATE posts SET title = ?, excerpt = ?, body = ? WHERE slug = ?', [J(out.title), J(out.excerpt), J(out.body), slug]);
    added++;
  }
  if (added) console.log(`[db] Đã thêm bản dịch EN/ZH cho ${added} bài viết.`);
}

/** One-time sync (key `contact_v7`): Zalo 0325527045; English legal name follows the registered name. */
async function syncContactV7() {
  if (await one("SELECT `value` FROM settings WHERE `key` = 'contact_v7'")) return;
  const r = await one("SELECT `value` FROM settings WHERE `key` = 'company'");
  let company = {};
  try { company = r ? JSON.parse(r.value) : {}; } catch (e) { company = {}; }
  company.zalo = data.settings.company.zalo;
  company.legal = Object.assign({}, company.legal, { en: data.settings.company.legal.en });
  await query("INSERT INTO settings (`key`, `value`) VALUES ('company', ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)", [J(company)]);
  await query("INSERT INTO settings (`key`, `value`) VALUES ('contact_v7', ?)", [J(new Date().toISOString())]);
  console.log('[db] Đã đổi Zalo sang 0325527045 và tên tiếng Anh theo tên đăng ký.');
}

async function seed({ force = false } = {}) {
  await seedSettings();
  const existingPosts = await one('SELECT COUNT(*) AS n FROM posts');
  const existing = await one('SELECT COUNT(*) AS n FROM products');
  if (existing.n > 0 && !force) {
    if (existingPosts.n > 0) await seedPosts();
    await syncCatalogV2();
    await syncContactV2();
    await syncContactV3();
    await syncPostFixes();
    await syncAuthor();
    await syncCompanyV4();
    await syncContactV5();
    await syncLabelV3();
    await syncCovers();
    await syncContactV6();
  await syncSocialV1();
    await syncSocialV1();
    await syncNewCovers();
    await syncBankV1();
    await syncGscV1();
    await syncNameV1();
    await syncContactV7();
    return false;
  }

  const catIds = {};
  for (const [i, c] of data.categories.entries()) {
    const r = await query(
      'INSERT INTO categories (slug, name, description, icon, sort_order) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)',
      [c.slug, J(c.name), J(c.description), c.icon, i]
    );
    catIds[c.slug] = r.insertId;
  }

  const productIds = {};
  for (const [i, p] of data.products.entries()) {
    const r = await query(
      `INSERT INTO products (slug, sku, category_id, species, name, summary, description, composition, usage_text, dosage, variants, color, badge, rating, is_featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
      [p.slug, p.sku, catIds[p.cat], p.species, J(p.name), J(p.summary), J(p.description), J(p.composition), J(p.usage), J(p.dosage), J(p.variants), p.color, p.badge, p.rating, p.featured, i]
    );
    productIds[p.slug] = r.insertId;
  }

  for (const [i, d] of data.diseases.entries()) {
    await query(
      `INSERT IGNORE INTO diseases (slug, species, severity, name, pathogen, symptoms, causes, prevention, treatment, product_ids, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [d.slug, d.species, d.severity, J(d.name), J(d.pathogen), J(d.symptoms), J(d.causes), J(d.prevention), J(d.treatment), d.products.map((s) => productIds[s]).filter(Boolean).join(','), i]
    );
  }

  await seedPosts();
  await syncCatalogV2();
  await syncContactV2();
  await syncContactV3();
  await syncPostFixes();
  await syncAuthor();
  await syncCompanyV4();
  await syncContactV5();
  await syncLabelV3();
  await syncCovers();
  await syncContactV6();
  await syncNewCovers();
  await syncNameV1();
  await syncContactV7();
  console.log('[db] Đã nạp dữ liệu mẫu.');
  return true;
}

module.exports = { seed, syncKnowledge };
