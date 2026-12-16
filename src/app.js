'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);
const helmet = require('helmet');
const compression = require('compression');

const config = require('./config');
const { one, query } = require('./config/db');
const M = require('./models');
const H = require('./utils/helpers');
const { localeMiddleware, commonLocals, csrfProtect, detectLocale, makeT, dict } = require('./middleware');
const { packshotSvg } = require('./services/packshot');
const { coverSvg } = require('./services/cover');

function createApp() {
  const app = express();
  if (config.trustProxy) app.set('trust proxy', 1);
  app.set('view engine', 'ejs');
  app.set('views', path.join(__dirname, '../views'));
  app.disable('x-powered-by');

  /* ---------- Một tên miền chuẩn: www → không www (301), tránh trùng trang trên Google ---------- */
  const canonHost = new URL(config.baseUrl).host;
  app.use((req, res, next) => {
    const host = String(req.headers.host || '');
    if (host.startsWith('www.') && host.slice(4) === canonHost) return res.redirect(301, config.baseUrl + req.originalUrl);
    next();
  });

  /* ---------- Security headers ---------- */
  app.use((req, res, next) => {
    res.locals.nonce = crypto.randomBytes(16).toString('base64');
    next();
  });
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", (req, res) => `'nonce-${res.locals.nonce}'`],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
          frameSrc: ['https://www.google.com', 'https://maps.google.com', 'https://www.youtube.com'],
          connectSrc: ["'self'"],
          formAction: ["'self'", 'https://sandbox.vnpayment.vn', 'https://pay.vnpay.vn', 'https://*.momo.vn'],
          upgradeInsecureRequests: config.isProd ? [] : null,
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use((req, res, next) => {
    res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(self), usb=(), interest-cohort=()');
    next();
  });
  app.use(compression());

  // Địa chỉ tài nguyên tĩnh kèm ?v=<băm nội dung> → đổi file là trình duyệt tự tải bản mới (cache 1 năm an toàn)
  const assetHash = new Map();
  app.locals.asset = (p) => {
    const file = path.join(__dirname, '../public', p);
    let st;
    try { st = fs.statSync(file); } catch { return p; }
    const hit = assetHash.get(p);
    if (hit && hit.m === st.mtimeMs) return `${p}?v=${hit.h}`;
    const h = crypto.createHash('md5').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
    assetHash.set(p, { m: st.mtimeMs, h });
    return `${p}?v=${h}`;
  };

  /* ---------- Static & generated assets ---------- */
  // Versioned (?v=…) and version-named vendor files never change → cache for a year; the rest 7 days
  const YEAR = 'public, max-age=31536000, immutable';
  app.use(
    express.static(path.join(__dirname, '../public'), {
      maxAge: config.isProd ? '7d' : 0,
      etag: true,
      setHeaders(res, file) {
        if (!config.isProd) return;
        if (res.req.query.v || file.includes(`${path.sep}vendor${path.sep}`) || file.includes(`${path.sep}fonts${path.sep}`)) res.set('Cache-Control', YEAR);
        else if (/\.(webp|png|jpe?g|svg|mp4|ico)$/i.test(file)) res.set('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=604800');
      },
    })
  );
  const svgCache = (req, fallback) => (req.query.v ? YEAR : fallback);
  // Lenis smooth scrolling, served from the installed package (no CDN needed)
  app.use('/vendor/lenis', express.static(path.join(__dirname, '../node_modules/lenis/dist'), { maxAge: config.isProd ? '30d' : 0, etag: true }));

  app.get('/media/:id', async (req, res, next) => {
    const id = parseInt(req.params.id, 10);
    if (!id) return next();
    const row = await one('SELECT mime, data FROM media WHERE id = ?', [id]);
    if (!row) return next();
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    if (row.mime === 'image/svg+xml') res.set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'");
    res.type(row.mime).send(row.data);
  });

  app.get('/pack/:file', async (req, res, next) => {
    const slug = String(req.params.file).replace(/\.svg$/, '');
    const row = await one('SELECT id, slug, sku, name, variants, color FROM products WHERE slug = ? AND is_active = 1', [slug]);
    if (!row) return next();
    res.set('Cache-Control', svgCache(req, 'public, max-age=86400, stale-while-revalidate=604800'));
    res.type('image/svg+xml').send(packshotSvg(row, { transparent: req.query.bg === '0' }));
  });

  app.get('/cover/:file', async (req, res, next) => {
    const slug = String(req.params.file).replace(/\.svg$/, '');
    const row = await one('SELECT slug, topic FROM posts WHERE slug = ?', [slug]);
    if (!row) return next();
    res.set('Cache-Control', svgCache(req, 'public, max-age=604800, stale-while-revalidate=604800'));
    res.type('image/svg+xml').send(coverSvg(row.slug, row.topic));
  });

  app.get('/health', async (req, res) => {
    try {
      await one('SELECT 1 AS ok');
      res.json({ ok: true, db: true, uptime: Math.round(process.uptime()) });
    } catch {
      res.status(503).json({ ok: false, db: false });
    }
  });

  // Trình duyệt/bot tự hỏi /favicon.ico → trả biểu tượng thay vì 404
  app.get('/favicon.ico', (req, res) => {
    res.set('Cache-Control', 'public, max-age=2592000');
    res.type('png').sendFile(path.join(__dirname, '../public/img/apple-touch-icon.png'));
  });

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /payment/\nDisallow: /*/cart\nDisallow: /*/checkout\nDisallow: /*/order/\nDisallow: /*/order-lookup\nDisallow: /*/search/\nDisallow: /*?*sort=\nDisallow: /*?*q=\n\nSitemap: ${config.baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', async (req, res) => {
    const [products, posts, diseases, cats] = await Promise.all([
      query('SELECT slug, image, updated_at FROM products WHERE is_active = 1'),
      query('SELECT slug, cover, topic, body, updated_at FROM posts WHERE is_published = 1 AND published_at <= NOW()'),
      query('SELECT slug FROM diseases'),
      query('SELECT c.slug, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.is_active = 1) AS product_count FROM categories c'),
    ]);
    const newest = (rows) => rows.reduce((m, r) => (r.updated_at && new Date(r.updated_at) > m ? new Date(r.updated_at) : m), new Date(0));
    const abs = (src) => (/^https?:/.test(src) ? src : config.baseUrl + src);
    const img = (src) => (src ? `<image:image><image:loc>${H.escapeHtml(abs(src))}</image:loc></image:image>` : '');
    const entries = [
      { p: '', m: newest([...products, ...posts]), pr: '1.0', f: 'daily' },
      { p: '/products', m: newest(products), pr: '0.9', f: 'weekly' },
      { p: '/blog', m: newest(posts), pr: '0.9', f: 'daily' },
      { p: '/diseases', m: newest(diseases), pr: '0.8', f: 'weekly' },
      { p: '/contact', pr: '0.5', f: 'monthly' },
      { p: '/quote', pr: '0.6', f: 'monthly' },
      { p: '/policies', pr: '0.4', f: 'yearly' },
    ]
      .concat(require('./content/policies').slugs.map((s) => ({ p: `/policies/${s}`, pr: '0.4', f: 'yearly' })))
      .concat(cats.filter((c) => c.product_count > 0).map((c) => ({ p: `/products?category=${c.slug}`, pr: '0.7', f: 'weekly' })))
      .concat(['technique', 'disease', 'news'].map((t) => ({ p: `/blog?topic=${t}`, pr: '0.7', f: 'weekly' })))
      .concat(products.map((r) => ({ p: `/products/${r.slug}`, m: r.updated_at, pr: '0.8', f: 'weekly', i: r.image ? (r.image.startsWith('/') || /^https?:/.test(r.image) ? r.image : `/media/${r.image}`) : `/pack/${r.slug}.svg` })))
      .concat(posts.map((r) => ({ p: `/blog/${r.slug}`, ls: postLocales(r), m: r.updated_at, pr: '0.8', f: 'monthly', i: r.cover ? (r.cover.startsWith('/') || /^https?:/.test(r.cover) ? r.cover : `/media/${r.cover}`) : `/cover/${r.slug}.svg` })))
      .concat(diseases.map((r) => ({ p: `/diseases/${r.slug}`, m: r.updated_at, pr: '0.7', f: 'monthly' })));
    // Bài blog chỉ đưa vào sitemap ở ngôn ngữ đã có bản dịch thật
    function postLocales(r) {
      let b = null;
      try { b = typeof r.body === 'string' ? JSON.parse(r.body) : r.body; } catch (e) { b = null; }
      return H.LOCALES.filter((l) => l === 'vi' || (b && typeof b === 'object' && b[l]));
    }
    const loc = (l, p) => H.escapeHtml(`${config.baseUrl}/${l}${p}`);
    const urls = entries
      .map(({ p, m, pr, f, i, ls = H.LOCALES }) =>
        ls.map(
          (l) => `<url><loc>${loc(l, p)}</loc>${m && +new Date(m) > 0 ? `<lastmod>${new Date(m).toISOString().slice(0, 10)}</lastmod>` : ''}<changefreq>${f}</changefreq><priority>${pr}</priority>${ls.map((a) => `<xhtml:link rel="alternate" hreflang="${dict[a].lang.html}" href="${loc(a, p)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${loc('vi', p)}"/>${img(i)}</url>`
        ).join('')
      )
      .join('')
      // Ad landing pages exist in Vietnamese only
      + require('./content/landings').slugs().map((s) => `<url><loc>${loc('vi', `/lp/${s}`)}</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>`).join('');
    res.set('Cache-Control', 'public, max-age=3600');
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`);
  });

  /* ---------- Sessions & body ---------- */
  const store = new MySQLStore({
    ...config.db,
    createDatabaseTable: true,
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000,
    expiration: 30 * 24 * 3600 * 1000,
    schema: { tableName: 'sessions' },
  });
  app.locals.sessionStore = store;
  app.use(
    session({
      name: 'tst.sid',
      secret: config.sessionSecret,
      store,
      resave: false,
      saveUninitialized: false,
      rolling: true,
      cookie: { httpOnly: true, sameSite: 'lax', secure: config.isProd, maxAge: 30 * 24 * 3600 * 1000 },
    })
  );
  // express-session gửi header 302 trước khi lưu xong session: trình duyệt đi theo chuyển hướng
  // và đọc session cũ (mất giỏ hàng, thông báo, quyền xem đơn). Lưu session xong mới chuyển hướng.
  app.use((req, res, next) => {
    const redirect = res.redirect.bind(res);
    res.redirect = (...args) => {
      const s = req.session;
      if (!s || !Object.keys(s).some((k) => k !== 'cookie')) return redirect(...args);
      s.save((err) => (err ? next(err) : redirect(...args)));
    };
    next();
  });
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(express.json({ limit: '1mb' }));

  /* ---------- Payment callbacks (signature-verified, no CSRF) ---------- */
  app.use('/payment', require('./routes/payment'));

  /* ---------- CSRF for everything else (multipart handled after multer in admin) ---------- */
  app.use((req, res, next) => {
    if (req.is('multipart/form-data')) return next();
    if (req.path === '/admin/login') return next(); // checked in route after rate-limit
    return csrfProtect(req, res, next);
  });

  /* ---------- Admin ---------- */
  app.use('/admin', async (req, res, next) => {
    if (!req.session.csrf) req.session.csrf = crypto.randomBytes(24).toString('hex');
    res.locals.csrfToken = req.session.csrf;
    res.locals.flash = req.session.flash || null;
    delete req.session.flash;
    res.locals.user = req.session.user || null;
    if (req.session.user) {
      const r = await one("SELECT (SELECT COUNT(*) FROM orders WHERE status = 'new') AS o, (SELECT COUNT(*) FROM inquiries WHERE is_read = 0) AS i, (SELECT COUNT(*) FROM customers WHERE next_call IS NOT NULL AND next_call <= DATE(CONVERT_TZ(UTC_TIMESTAMP(), '+00:00', '+07:00'))) AS c");
      res.locals.badges = r;
    }
    next();
  });
  app.use('/admin', require('./routes/admin'));

  /* ---------- Localised public site ---------- */
  app.get('/', (req, res) => res.redirect(302, `/${detectLocale(req)}`));

  const localized = express.Router({ mergeParams: true });
  // HTML carries the session's CSRF token & cart → never let a shared cache/CDN store it
  localized.use((req, res, next) => {
    res.set('Cache-Control', 'private, no-cache');
    next();
  });
  localized.use(localeMiddleware, commonLocals);
  localized.use(require('./routes/public'));
  localized.use(require('./routes/shop'));
  app.use('/:lang', (req, res, next) => (H.LOCALES.includes(req.params.lang) ? localized(req, res, next) : next()));

  /* ---------- 404 ---------- */
  app.use(async (req, res) => {
    const locale = H.LOCALES.find((l) => req.path.startsWith(`/${l}/`) || req.path === `/${l}`) || detectLocale(req);
    if (req.path.startsWith('/admin')) return res.status(404).send('Không tìm thấy trang.');
    await renderError(req, res, 404, locale);
  });

  /* ---------- Errors ---------- */
  // eslint-disable-next-line no-unused-vars
  app.use(async (err, req, res, next) => {
    const status = err.status || err.statusCode || 500;
    if (status >= 500) console.error('[error]', req.method, req.originalUrl, err);
    if (res.headersSent) return;
    if (err.code === 'EBADCSRFTOKEN' || err.code === 'LIMIT_FILE_SIZE') {
      const msg = err.code === 'LIMIT_FILE_SIZE' ? 'Ảnh quá lớn (tối đa 4 MB).' : makeT(req.session && req.session.locale)('form.errors.csrf');
      if (req.session) req.session.flash = { type: 'error', message: msg };
      if (req.xhr || (req.get('accept') || '').includes('json')) return res.status(status).json({ ok: false, error: msg });
      return res.redirect(303, req.get('referer') && new URL(req.get('referer'), config.baseUrl).host === new URL(config.baseUrl).host ? req.get('referer') : '/');
    }
    if (req.path.startsWith('/admin')) return res.status(status).send(`<h1>Lỗi ${status}</h1><p>${config.isProd ? 'Đã có lỗi xảy ra.' : H.escapeHtml(err.message)}</p><a href="/admin">Quay lại</a>`);
    const locale = (req.session && req.session.locale) || 'vi';
    await renderError(req, res, status >= 500 ? 500 : status, locale);
  });

  async function renderError(req, res, status, locale) {
    res.status(status);
    const t = makeT(locale);
    Object.assign(res.locals, {
      locale,
      t,
      L: dict[locale],
      tr: (f) => H.tr(f, locale),
      money: (n) => H.money(n, locale),
      date: (d) => H.formatDate(d, locale),
      url: (p = '') => `/${locale}${p}`,
      pathRest: '',
      H,
      icon: require('./utils/icons').icon,
      LOCALES: H.LOCALES,
      dicts: dict,
      md: (s) => s,
      nl2p: (s) => s,
      cartCount: ((req.session && req.session.cart) || []).reduce((s, i) => s + i.qty, 0),
      flash: null,
      csrfToken: (req.session && req.session.csrf) || '',
      config: { baseUrl: config.baseUrl },
      seo: { title: `${status === 404 ? t('common.notFound') : t('common.error')} — Thủy Sản Tím`, description: '', noindex: true },
    });
    try {
      const { mail, ...pub } = await M.getSettings(); // never hand the mail password to page templates
      res.locals.settings = pub;
    } catch {
      res.locals.settings = { company: { name: 'THỦY SẢN TÍM' } };
    }
    res.locals.legalInfo = require('./content/policies').companyInfo(res.locals.settings, config.baseUrl);
    res.locals.policyLinks = require('./content/policies').list(locale);
    res.render('pages/error', { page: 'error', status });
  }

  return app;
}

module.exports = { createApp };
