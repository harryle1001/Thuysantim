'use strict';
/**
 * Bộ giải pháp (combo): mỗi bộ gồm các sản phẩm đang bán, thêm vào giỏ = thêm từng sản phẩm
 * (quy cách lẻ đầu tiên, 1 đơn vị). Giá bộ = tổng giá bán hiện hành, tính từ DB — không có giá riêng.
 * Thêm bộ mới: thêm 1 khối vào mảng dưới đây (items là slug sản phẩm).
 */
const M = require('../models');

const BUNDLES = [
  {
    slug: 'bo-gan-ruot',
    items: ['nb-biobest', 'liver-max'],
    name: { vi: 'Bộ gan – ruột', en: 'Liver & gut kit', zh: '肝肠护理套装' },
    lead: {
      vi: 'Lợi khuẩn trộn ăn + bổ gan: hỗ trợ tiêu hóa, giúp tôm bắt mồi khỏe và bồi bổ gan tụy.',
      en: 'Feed probiotic + liver tonic: supports digestion, appetite and the hepatopancreas.',
      zh: '拌料益生菌 + 护肝：助消化、促摄食、养护肝胰脏。',
    },
  },
  {
    slug: 'bo-moi-truong',
    items: ['clear-12h', 'rovazyme'],
    name: { vi: 'Bộ môi trường', en: 'Pond water kit', zh: '水质底质套装' },
    lead: {
      vi: 'Hai dòng vi sinh xử lý đáy: phân hủy mùn bã, thức ăn thừa, xác tảo và phân tôm tích tụ.',
      en: 'Two bottom-cleaning microbial products: break down sludge, leftover feed, dead algae and waste.',
      zh: '两款底质微生物：分解有机残渣、残饵、死藻和虾粪。',
    },
  },
  {
    slug: 'bo-lot-xac',
    items: ['mix-79', 'vita-c-tat-new'],
    name: { vi: 'Bộ lột xác', en: 'Moulting kit', zh: '蜕壳套装' },
    lead: {
      vi: 'Khoáng tạt ao + Vitamin C: hỗ trợ lột xác, tạo vỏ, giảm sốc khi thời tiết thay đổi.',
      en: 'Pond minerals + vitamin C: supports moulting and shell hardening, reduces stress.',
      zh: '水体矿物质 + 维生素C：助蜕壳硬壳，减少应激。',
    },
  },
];

const tr = (o, L) => (o && (o[L] || o.vi)) || '';

/** Bộ giải pháp đã ghép sản phẩm thật (bỏ bộ nào có sản phẩm ngừng bán / chưa có giá). */
async function list(locale, onlyWithSlug) {
  const slugs = [...new Set(BUNDLES.flatMap((b) => b.items))];
  const rows = await Promise.all(slugs.map((s) => M.products.bySlug(s)));
  const bySlug = new Map(rows.filter(Boolean).map((r) => [r.slug, M.localizeProduct(r, locale)]));
  return BUNDLES
    .filter((b) => !onlyWithSlug || b.items.includes(onlyWithSlug))
    .map((b) => {
      const products = b.items.map((s) => bySlug.get(s));
      if (products.some((p) => !p || !p.variantList[0] || !(Number(p.variantList[0].price) > 0))) return null;
      const total = products.reduce((s, p) => s + Number(p.variantList[0].price), 0);
      return { slug: b.slug, name: tr(b.name, locale), lead: tr(b.lead, locale), products, total };
    })
    .filter(Boolean);
}

const bySlug = (slug) => BUNDLES.find((b) => b.slug === slug) || null;

module.exports = { BUNDLES, list, bySlug };
