'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const M = require('../models');
const H = require('../utils/helpers');
const { query } = require('../config/db');
const { notifyInquiry } = require('../services/mailer');
const crm = require('../services/crm');
const { analyzeArticle } = require('../services/article');
const policies = require('../content/policies');
const { insertFigures } = require('../services/illustrations');
const { parseDosage } = require('../utils/dosage');
const SEO = require('../content/seo');
const bundles = require('../content/bundles');

const router = express.Router({ mergeParams: true });

const formLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false });

// Thẻ <title> tối đa ~65 ký tự (Google cắt phần dư): bỏ đuôi thương hiệu, rồi cắt ở dấu ':' '?' '–' gần nhất, cuối cùng cắt theo từ. H1 trên trang giữ nguyên.
const TITLE_MAX = 65;
const shortTitle = (t) => {
  t = String(t || '').trim();
  if (t.length <= TITLE_MAX) return t;
  const brand = ' | Thủy Sản Tím';
  if (t.endsWith(brand)) { t = t.slice(0, -brand.length); if (t.length <= TITLE_MAX) return t; }
  const cut = [...t.slice(0, TITLE_MAX + 1).matchAll(/[:?：]|\s[–—-]\s/g)].map((m) => m.index + (m[0] === '?' ? 1 : 0)).filter((i) => i >= 34).pop();
  if (cut) return t.slice(0, cut).trim();
  const soft = [...t.slice(0, TITLE_MAX + 1).matchAll(/,\s|\s\(/g)].map((m) => m.index).filter((i) => i >= 34).pop();
  if (soft) return t.slice(0, soft).trim();
  return t.slice(0, TITLE_MAX + 1).replace(/\s+\S*$/, '').replace(/[,;(–—-]\s*$/, '').trim();
};
const seo = (res, title, description, extra = {}) => {
  res.locals.seo = { title: shortTitle(title), description, ...extra };
};
// Bản tiếng Việt dùng tiêu đề/mô tả đã tối ưu từ khóa (src/content/seo.js) khi có.
const seoKw = (res, kw, title, description, extra = {}) => (kw ? seo(res, kw.t, kw.d, { keywords: [kw.kw].concat(kw.kw2 || []), ...extra }) : seo(res, title, description, extra));

/* ---------------- Home ---------------- */
router.get('/', async (req, res) => {
  const L = req.locale;
  const [cats, all, posts, diseases] = await Promise.all([
    M.categories.all(),
    M.products.list({ limit: 60 }),
    M.posts.list({ limit: 14 }),
    M.diseases.all(),
  ]);
  seoKw(res, SEO.page('home', L), res.locals.t('meta.title'), res.locals.t('meta.description'));
  res.render('pages/home', {
    page: 'home',
    categories: cats.map((c) => M.localizeCategory(c, L)),
    // Store layout: best sellers first, then every product for the category tabs.
    ...(() => {
      const items = all.map((p) => M.localizeProduct(p, L));
      const featured = items.filter((p) => p.is_featured);
      const newest = items.slice().sort((a, b) => b.id - a.id).slice(0, 10);
      return { featured: featured.length ? featured : items, newest, products: items };
    })(),
    // Handbook: the pillar guide leads, the next newest follow, and the rest become keyword chips.
    ...(() => {
      const all = posts.map((p) => M.localizePost(p, L));
      const lead = all.find((p) => p.slug === 'quy-trinh-nuoi-tom-the-chan-trang-tu-a-den-z') || all[0];
      const rest = all.filter((p) => p !== lead);
      return { guideMain: lead, guideList: rest.slice(0, 4), guideChips: rest.slice(4, 12) };
    })(),
    diseases: diseases.slice(0, 6).map((d) => M.localizeDisease(d, L)),
  });
});

/* ---------------- Products ---------------- */
router.get('/products', async (req, res) => {
  const L = req.locale;
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const species = ['shrimp', 'fish'].includes(req.query.species) ? req.query.species : '';
  const form = ['liquid', 'powder'].includes(req.query.form) ? req.query.form : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 80) : '';
  const sort = ['price-asc', 'price-desc', 'name'].includes(req.query.sort) ? req.query.sort : '';
  const [cats, rows] = await Promise.all([M.categories.all(), M.products.list({ category, species, q })]);
  let items = rows.map((p) => M.localizeProduct(p, L)).filter((p) => !form || p.form === form);
  if (sort === 'price-asc') items.sort((a, b) => a.minPrice - b.minPrice);
  if (sort === 'price-desc') items.sort((a, b) => b.minPrice - a.minPrice);
  if (sort === 'name') items.sort((a, b) => a.title.localeCompare(b.title, L));
  const cat = cats.find((c) => c.slug === category);
  const catLoc = cat ? M.localizeCategory(cat, L) : null;
  const t = res.locals.t;
  const catTitle = catLoc && (L === 'vi' ? `${catLoc.title} cho tôm, cá | Thủy Sản Tím` : `${catLoc.title} | Thủy Sản Tím`);
  const kw = catLoc ? SEO.category(cat.slug, L) : !species ? SEO.page('products', L) : null;
  seoKw(res, kw, catTitle || t('seo.productsTitle'), catLoc ? catLoc.desc : t('seo.productsDesc'), { noindex: Boolean(q || sort || form) });
  const catSeo = catLoc ? SEO.category(cat.slug, L) : null;
  const kits = !category && !species && !form && !q ? await bundles.list(L) : [];
  const catDiseases = catSeo ? (await M.diseases.all()).filter((d) => catSeo.diseases.includes(d.slug)).map((d) => M.localizeDisease(d, L)) : [];
  res.render('pages/products', { page: 'products', bundles: kits, categories: cats.map((c) => M.localizeCategory(c, L)), items, filters: { category, species, form, q, sort }, currentCategory: catLoc, catSeo, catDiseases });
});

// Instant search suggestions (accent-insensitive: "tom" finds "tôm")
const fold = (v) => String(v || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
router.get('/search/suggest', async (req, res) => {
  const L = req.locale;
  const t = res.locals.t;
  const words = fold(typeof req.query.q === 'string' ? req.query.q.slice(0, 80) : '').split(/\s+/).filter(Boolean);
  if (!words.length) return res.json({ items: [] });
  const items = (await M.products.list({ limit: 300 }))
    .map((r) => M.localizeProduct(r, L))
    .filter((p) => {
      const sp = p.species === 'all' ? `${t('product.shrimp')} ${t('product.fish')}` : t(`product.${p.species}`);
      const hay = fold(`${p.title} ${p.sku} ${p.summaryText} ${p.categoryTitle} ${sp}`);
      return words.every((w) => hay.includes(w));
    })
    .slice(0, 6)
    .map((p) => ({ title: p.title, sku: p.sku, url: `/${L}/products/${p.slug}`, img: p.imageSrc, price: p.minPrice ? res.locals.money(p.minPrice) : '' }));
  res.set('Cache-Control', 'private, max-age=60').json({ items });
});

router.get('/products/:slug', async (req, res, next) => {
  const L = req.locale;
  const row = await M.products.bySlug(req.params.slug);
  if (!row) return next();
  const product = M.localizeProduct(row, L);
  const shortName = product.title.split('—')[0].trim();
  const [related, allDiseases, guides] = await Promise.all([
    M.products.related(row, 4),
    M.diseases.all(),
    // Articles that mention this product (internal links both ways)
    query("SELECT * FROM posts WHERE is_published = 1 AND published_at <= NOW() AND body LIKE ? ORDER BY published_at DESC LIMIT 3", [`%${shortName}%`]),
  ]);
  const linked = (SEO.products[row.slug] && SEO.products[row.slug].diseases) || [];
  const diseases = allDiseases.map((d) => M.localizeDisease(d, L)).filter((d) => d.productIdList.includes(row.id) || linked.includes(d.slug));
  // Liên kết nội bộ sản phẩm ↔ bài viết: thiếu bài nhắc tên sản phẩm thì lấy bài theo từ khóa chính.
  const kwSeo = SEO.products[row.slug];
  if (guides.length < 3 && kwSeo) {
    const catKw = SEO.categories[row.category_slug] || {};
    const terms = [kwSeo.kw].concat(kwSeo.kw2 || [], catKw.kw || [], catKw.kw2 || []).slice(0, 10);
    const more = await query(`SELECT * FROM posts WHERE is_published = 1 AND published_at <= NOW() AND (${terms.map(() => 'title LIKE ? OR body LIKE ?').join(' OR ')}) ORDER BY published_at DESC LIMIT 6`, terms.flatMap((w) => [`%${w}%`, `%${w}%`]));
    more.filter((p) => !guides.some((g) => g.id === p.id)).slice(0, 3 - guides.length).forEach((p) => guides.push(p));
  }
  const v0 = product.variantList[0];
  const metaDesc = `${product.title.split('—')[0].trim()} chính hãng: ${product.summaryText.replace(/…$/, '').replace(/\.?$/, '.')}${v0 ? ` ${v0.label}${product.minPrice ? ' – ' + res.locals.money(product.minPrice) : ''}.` : ''} Giao toàn quốc, kỹ thuật tư vấn miễn phí.`;
  const pSeo = SEO.product(row.slug, L);
  seoKw(res, pSeo, `${product.title} | Thủy Sản Tím`, req.locale !== 'vi' ? `${product.title.split('—')[0].trim()}: ${product.summaryText.replace(/…$/, '')}`.slice(0, 165) : metaDesc.length > 165 ? metaDesc.slice(0, 162).replace(/\s+\S*$/, '') + '…' : metaDesc, { image: `${res.locals.config.baseUrl}${product.imageSrc}`, type: 'product' });
  const doseRules = parseDosage(H.tr(row.dosage, 'vi'), product.dosageText);
  const productBundles = await bundles.list(L, row.slug);
  res.render('pages/product', { page: 'products', product, doseRules, pSeo, bundles: productBundles, related: related.map((p) => M.localizeProduct(p, L)), diseases, guides: guides.map((p) => M.localizePost(p, L)) });
});

/* ---------------- Diseases ---------------- */
router.get('/diseases', async (req, res) => {
  const L = req.locale;
  const rows = await M.diseases.all();
  seoKw(res, SEO.page('diseases', L), res.locals.t('seo.diseasesTitle'), res.locals.t('seo.diseasesDesc'));
  res.render('pages/diseases', { page: 'diseases', items: rows.map((d) => M.localizeDisease(d, L)) });
});

router.get('/diseases/:slug', async (req, res, next) => {
  const L = req.locale;
  const row = await M.diseases.bySlug(req.params.slug);
  if (!row) return next();
  const disease = M.localizeDisease(row, L);
  // Bệnh ↔ sản phẩm: thêm sản phẩm hỗ trợ khai báo trong bản đồ từ khóa (src/content/seo.js)
  const extraSlugs = Object.keys(SEO.products).filter((s) => (SEO.products[s].diseases || []).includes(row.slug));
  const [prods0, all, extra] = await Promise.all([M.products.byIds(disease.productIdList), M.diseases.all(), Promise.all(extraSlugs.map((s) => M.products.bySlug(s)))]);
  const prods = prods0.concat(extra.filter((p) => p && !prods0.some((q) => q.id === p.id)));
  const dTitle = [{ vi: `${disease.title}: dấu hiệu, nguyên nhân, cách phòng`, en: `${disease.title}: signs, causes and prevention`, zh: `${disease.title}：症状、病因与防治` }[L], { vi: `${disease.title}: dấu hiệu và cách phòng`, en: `${disease.title}: signs and prevention`, zh: `${disease.title}：症状与防治` }[L]].find((x) => x.length <= TITLE_MAX) || disease.title;
  seoKw(res, SEO.disease(row.slug, L), `${dTitle} | Thủy Sản Tím`, `${disease.pathogenText}. ${disease.symptomsText}`.replace(/\s+/g, ' ').slice(0, 165));
  res.render('pages/disease', {
    page: 'diseases',
    disease,
    products: prods.map((p) => M.localizeProduct(p, L)),
    others: all.filter((d) => d.id !== row.id).slice(0, 4).map((d) => M.localizeDisease(d, L)),
  });
});

/* ---------------- Blog ---------------- */
router.get('/blog', async (req, res) => {
  const L = req.locale;
  const topic = ['technique', 'disease', 'news'].includes(req.query.topic) ? req.query.topic : '';
  const pageNo = H.clampInt(req.query.page, 1, 999, 1);
  const per = 9;
  const [rows, total] = await Promise.all([M.posts.list({ topic, limit: per, offset: (pageNo - 1) * per }), M.posts.count({ topic })]);
  const t = res.locals.t;
  const base = topic ? `${t('seo.topicTitles.' + topic)} | Thủy Sản Tím` : t('seo.blogTitle');
  if (!topic && pageNo === 1) seoKw(res, SEO.page('blog', L), base, t('seo.blogDesc'));
  else {
    const desc = topic ? t('seo.topicDescs.' + topic) : t('seo.blogDesc');
    seo(res, pageNo > 1 ? base.replace(' | ', ` – ${t('seo.page')} ${pageNo} | `) : base, pageNo > 1 ? `${t('seo.page')} ${pageNo}: ${desc}` : desc);
  }
  res.render('pages/blog', { page: 'blog', items: rows.map((p) => M.localizePost(p, L)), topic, pageNo, pages: Math.max(1, Math.ceil(total / per)) });
});

router.get('/blog/:slug', async (req, res, next) => {
  const L = req.locale;
  const row = await M.posts.bySlug(req.params.slug);
  if (!row) return next();
  const post = M.localizePost(row, L);
  const [sameTopic, latest, allProducts] = await Promise.all([
    M.posts.list({ topic: row.topic, limit: 5 }),
    M.posts.list({ limit: 6 }),
    M.products.list({ limit: 100 }),
  ]);
  const products = allProducts.map((p) => M.localizeProduct(p, L));
  const article = analyzeArticle(post.bodyText, {
    render: res.locals.md,
    products: products.map((p) => ({ slug: p.slug, shortName: p.title.split('—')[0].trim() })),
    productUrl: (slug) => res.locals.url(`/products/${slug}`),
  });
  article.html = insertFigures(article.html, post.slug, require('../../scripts/covers/map').pick(post.slug, 0).id);
  // Related reading: same topic first, then the newest, never the article itself.
  const seen = new Set([row.id]);
  const others = [...sameTopic, ...latest].filter((p) => !seen.has(p.id) && seen.add(p.id)).slice(0, 3);
  // Products the article talks about, or best-sellers as a fallback.
  let picks = article.mentioned.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  if (!picks.length) picks = products.filter((p) => p.is_featured);
  seo(res, `${post.titleText} | Thủy Sản Tím`, post.excerptText, {
    type: 'article',
    image: /^\/img\/blog\//.test(post.coverHero || '') ? `${res.locals.config.baseUrl}${post.coverHero}` : `${res.locals.config.baseUrl}/img/og-cover.jpg?v=2`,
    published: row.published_at,
    modified: row.updated_at,
    onlyLocale: post.viOnly ? 'vi' : null,
  });
  res.render('pages/post', { page: 'blog', post, article, picks: picks.slice(0, 3), others: others.map((p) => M.localizePost(p, L)) });
});

/* ---------------- Static pages ---------------- */
// Trang "Về chúng tôi" đã gỡ: link cũ chuyển về trang chủ.
router.get('/about', (req, res) => res.redirect(301, res.locals.url ? res.locals.url('') : '/'));

/* ---------------- Policies (Ministry of Industry and Trade set) ---------------- */
router.get('/policies', (req, res) => {
  const t = res.locals.t;
  seo(res, `${t('policy.title')} | Thủy Sản Tím`, t('policy.lead'));
  res.render('pages/policies', { page: 'policies', policies: policies.list(req.locale) });
});

router.get('/policies/:slug', (req, res, next) => {
  const meta = policies.find(req.params.slug);
  if (!meta) return next();
  const L = req.locale;
  const all = policies.list(L);
  const current = all.find((p) => p.slug === meta.slug);
  const pay = require('../services/payments');
  const md = policies.body(meta.slug, {
    settings: res.locals.settings,
    baseUrl: res.locals.config.baseUrl,
    gateways: { vnpay: pay.vnpayEnabled(), momo: pay.momoEnabled() },
    link: (p) => res.locals.url(p),
  });
  const article = analyzeArticle(md, { render: res.locals.md });
  const tail = { vi: ' Thủy Sản Tím, hotline 1900 252 667.', en: ' Thuy San Tim, hotline 1900 252 667.', zh: ' Thuy San Tim，热线 1900 252 667。' }[L] || '';
  seo(res, `${current.title} | Thủy Sản Tím`, (current.lead + tail).slice(0, 160));
  res.render('pages/policy', { page: 'policies', policy: current, policies: all, article, effective: policies.EFFECTIVE });
});

router.get('/contact', (req, res) => {
  seoKw(res, SEO.page('contact', req.locale), res.locals.t('seo.contactTitle'), res.locals.t('seo.contactDesc'));
  res.render('pages/contact', { page: 'contact', form: {}, sent: req.query.sent === '1', kind: req.query.kind === 'dealer' ? 'dealer' : 'contact' });
});

router.get('/quote', async (req, res) => {
  const L = req.locale;
  const rows = await M.products.list({});
  seo(res, `${res.locals.t('quote.title')} — Thủy Sản Tím`, res.locals.t('quote.lead'));
  res.render('pages/quote', { page: 'quote', products: rows.map((p) => M.localizeProduct(p, L)), form: { product: typeof req.query.product === 'string' ? req.query.product.slice(0, 200) : '' }, sent: req.query.sent === '1' });
});

/* ---------------- Ad landing pages (minimal header, own CSS/JS) ---------------- */
router.get('/lp/:slug', async (req, res, next) => {
  const landings = require('../content/landings');
  const lp = landings.get(req.params.slug, req.locale);
  if (!lp) return next();
  const rows = await Promise.all(lp.products.slugs.map((s) => M.products.bySlug(s)));
  const products = rows.filter(Boolean).map((p) => M.localizeProduct(p, req.locale));
  seo(res, lp.title, lp.description);
  res.render('pages/landing', { page: 'landing', lp, slug: req.params.slug, products, leadTag: landings.leadTag(req.params.slug, req.query) });
});

/* ---------------- Inquiry submit (contact / quote / dealer / callback) ---------------- */
router.post('/inquiry', formLimiter, async (req, res) => {
  const t = res.locals.t;
  const b = req.body || {};
  const kind = ['contact', 'quote', 'dealer', 'callback', 'newsletter'].includes(b.kind) ? b.kind : 'contact';
  const clean = (v, n = 255) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
  const inq = {
    kind,
    name: clean(b.name, 160) || (kind === 'newsletter' ? 'Newsletter' : ''),
    phone: clean(b.phone, 30) || (kind === 'newsletter' ? '-' : ''),
    email: clean(b.email, 190),
    company: clean(b.company, 190),
    province: clean(b.province, 120),
    product: clean(b.product, 255),
    quantity: clean(b.quantity, 120),
    message: clean(b.message, 4000),
  };
  const back = clean(b.back, 200).startsWith(`/${req.locale}`) ? clean(b.back, 200) : `/${req.locale}/contact`;
  const wantsJson = req.xhr || (req.get('accept') || '').includes('application/json');

  let error = null;
  if (b.website) error = t('form.errors.required'); // honeypot
  else if (kind === 'newsletter' ? !H.isEmail(inq.email) : !inq.name || !inq.phone) error = t('form.errors.required');
  else if (kind !== 'newsletter' && !H.isPhone(inq.phone)) error = t('form.errors.phone');
  else if (inq.email && !H.isEmail(inq.email)) error = t('form.errors.email');

  if (error) {
    if (wantsJson) return res.status(422).json({ ok: false, error });
    req.session.flash = { type: 'error', message: error };
    return res.redirect(back);
  }

  await query('INSERT INTO inquiries (kind, name, phone, email, company, province, product, quantity, message, locale) VALUES (?,?,?,?,?,?,?,?,?,?)', [
    inq.kind, inq.name, inq.phone, inq.email || null, inq.company || null, inq.province || null, inq.product || null, inq.quantity || null, inq.message || null, req.locale,
  ]);
  notifyInquiry(inq);
  if (inq.kind !== 'newsletter') crm.touch({ phone: inq.phone, name: inq.name, email: inq.email, province: inq.province, company: inq.company, source: `form-${inq.kind}`, dealer: inq.kind === 'dealer' }).catch((e) => console.error('[crm]', e.message));
  if (wantsJson) return res.json({ ok: true, message: t('form.success') });
  req.session.flash = { type: 'success', message: t('form.success') };
  res.redirect(back);
});

module.exports = router;
