// Writes the default scene.json (every on-screen block + voice timing) for the v3 Thủy Sản Tím film.
// Run from tim-ad-60s/: node v3/make-scene.mjs   (the editor artifact saves edited versions of the same shape)
import { readFileSync, writeFileSync } from 'node:fs';

const TOTAL = 60;
const VO = { a1: 1.8, a2: 8.2, b1: 13.3, p0: 21.0, p1: 23.4, p2: 27.2, p3: 31.3, b3: 35.8, b4: 40.0, b5: 43.6, c1: 47.0, c2: 52.0 };
const T = JSON.parse(readFileSync('vo3/timing.json', 'utf8'));
const S = Object.fromEntries(T.segments.map((s) => [s.id, s]));
const at = (id, w) => +(VO[id] + S[id].words.find((x) => x.w.toLowerCase().startsWith(w)).s).toFixed(2);
const end = (id) => +(VO[id] + S[id].dur + 0.15).toFixed(2);

const B = [];
const add = (b) => B.push(b);
const fx = (id, kind, t0, t1) => add({ id, kind, t0, t1, label: 'Nền mờ' });

// Opening
fx('fx-open', 'scrim', 0.4, 8.0);
add({ id: 'open', label: 'Tiêu đề mở đầu', kind: 'title', text: 'Đồng hành\ncùng người nuôi', x: 540, y: 760, size: 96, t0: 0.4, t1: 8.0 });
// Brand
add({ id: 'brand', label: 'Thẻ thương hiệu', kind: 'brand', text: 'THỦY SẢN TÍM', slogan: 'Tinh hoa sinh học · Vững vàng mùa vụ', x: 540, y: 800, size: 260, t0: 8.1, t1: 13.1 });
// 01
fx('fx-01', 'top', 13.2, 20.1);
add({ id: 'n01', label: 'Số 01', kind: 'num', text: '01', x: 540, y: 355, size: 110, t0: 13.2, t1: 20.1 });
add({ id: 'h01', label: 'Tiêu đề 01', kind: 'title', text: 'Sinh học chọn lọc', x: 540, y: 470, size: 68, t0: 13.2, t1: 20.1 });
add({ id: 'p01a', label: 'Ý 01-a', kind: 'pill', text: 'Nhà máy đạt chuẩn', x: 540, y: 760, size: 42, t0: at('b1', 'nhà'), t1: 20.1 });
add({ id: 'p01b', label: 'Ý 01-b', kind: 'pill', text: 'Tôm cá khỏe từ gốc', x: 540, y: 880, size: 42, t0: at('b1', 'giúp'), t1: 20.1 });
// 02 products on a clean stage
fx('fx-stage', 'stage', 20.2, 35.0);
add({ id: 'p-logo', label: 'Logo nhỏ', kind: 'logo', x: 540, y: 255, size: 110, t0: 20.2, t1: 35.0 });
add({ id: 'p-chip', label: 'Nhãn bộ ba', kind: 'chip', text: 'BỘ BA SẢN PHẨM', x: 540, y: 365, size: 26, t0: 20.2, t1: 35.0 });
add({ id: 'p-title', label: 'Tiêu đề sản phẩm', kind: 'plum', text: 'Ba người bạn\ncủa ao nuôi', x: 540, y: 495, size: 68, t0: 20.2, t1: 35.0 });
add({ id: 'p-row', label: '3 sản phẩm', kind: 'prods', x: 540, y: 905, size: 100, t0: 20.2, t1: 35.0,
  items: [{ img: 'clear', name: 'CLEAR 12H', w: 268 }, { img: 'mix', name: 'MIX 79', w: 268 }, { img: 'hepa', name: 'HEPALIVER-FS', w: 196 }],
  hl: [{ t: 20.2, i: -1 }, { t: VO.p1, i: 0 }, { t: VO.p2, i: 1 }, { t: VO.p3, i: 2 }] });
add({ id: 'p-cap1', label: 'Công dụng CLEAR 12H', kind: 'caption', text: 'Làm sạch đáy ao, sạch nhớt bạt', x: 540, y: 1330, size: 52, t0: VO.p1, t1: VO.p2 });
add({ id: 'p-cap2', label: 'Công dụng MIX 79', kind: 'caption', text: 'Giúp tôm lột xác, cứng vỏ', x: 540, y: 1330, size: 52, t0: VO.p2, t1: VO.p3 });
add({ id: 'p-cap3', label: 'Công dụng HEPALIVER-FS', kind: 'caption', text: 'Bồi bổ gan cho tôm', x: 540, y: 1330, size: 52, t0: VO.p3, t1: 35.0 });
// 03
fx('fx-03', 'top', 35.0, 39.6);
add({ id: 'n03', label: 'Số 03', kind: 'num', text: '03', x: 540, y: 355, size: 110, t0: 35.0, t1: 39.6 });
add({ id: 'h03', label: 'Tiêu đề 03', kind: 'title', text: 'Kỹ thuật viên tư vấn\nmiễn phí', x: 540, y: 515, size: 68, t0: 35.0, t1: 39.6 });
add({ id: 'bub1', label: 'Tin nhắn bà con', kind: 'bubme', text: 'Ảnh tôm + chỉ số nước ao', x: 640, y: 790, size: 34, t0: 35.2, t1: 39.6 });
add({ id: 'bub2', label: 'Tin nhắn kỹ thuật viên', kind: 'bubtim', text: 'Hướng dẫn xử lý đúng theo ao', x: 440, y: 945, size: 34, t0: 36.8, t1: 39.6 });
// 04
fx('fx-04', 'top', 39.6, 43.0);
add({ id: 'n04', label: 'Số 04', kind: 'num', text: '04', x: 540, y: 355, size: 110, t0: 39.6, t1: 43.0 });
add({ id: 'h04', label: 'Tiêu đề 04', kind: 'title', text: 'Tính liều vừa đủ', x: 540, y: 470, size: 68, t0: 39.6, t1: 43.0 });
add({ id: 'p04', label: 'Ý 04', kind: 'pill', text: 'Không lãng phí', x: 540, y: 760, size: 42, t0: 40.2, t1: 43.0 });
// 05
fx('fx-05', 'top', 43.0, 46.6);
add({ id: 'n05', label: 'Số 05', kind: 'num', text: '05', x: 540, y: 355, size: 110, t0: 43.0, t1: 46.6 });
add({ id: 'h05', label: 'Tiêu đề 05', kind: 'title', text: 'Giao tận ao', x: 540, y: 470, size: 68, t0: 43.0, t1: 46.6 });
add({ id: 'p05', label: 'Ý 05', kind: 'pill', text: 'Thu tiền khi nhận', x: 540, y: 760, size: 42, t0: 44.4, t1: 46.6 });
// Outcome
fx('fx-out', 'scrim', 46.6, 51.3);
add({ id: 'out', label: 'Kết quả', kind: 'title', text: 'Ao ổn định\nTôm lớn đều', x: 540, y: 800, size: 96, t0: 46.6, t1: 51.3 });
// End card (no phone number, no Zalo)
fx('fx-end', 'dim', 51.4, 60);
add({ id: 'end-brand', label: 'Thẻ kết', kind: 'brand', text: 'THỦY SẢN TÍM', slogan: 'Tinh hoa sinh học · Vững vàng mùa vụ', x: 540, y: 800, size: 250, t0: 51.4, t1: 60 });
add({ id: 'end-pill', label: 'Cam kết', kind: 'pillp', text: 'Tư vấn miễn phí · Giao tận ao', x: 540, y: 1150, size: 38, t0: 52.2, t1: 60 });
add({ id: 'end-web', label: 'Website', kind: 'small', text: 'thuysantim.com', x: 540, y: 1250, size: 34, t0: 52.2, t1: 60 });

// Subtitles — one fixed band
const SUBS = {
  a1: ['Mỗi vụ tôm, là mồ hôi, là công sức,', 'và cả vốn liếng của bà con.'],
  a2: ['*Thủy Sản Tím* ra đời,', 'để cùng bà con đi trọn mùa vụ.'],
  b1: ['Sản phẩm sinh học chọn lọc,', 'sản xuất tại nhà máy đạt chuẩn,', 'giúp tôm cá khỏe từ gốc.'],
  b3: ['Kỹ thuật viên tư vấn miễn phí,', 'cho từng ao.'],
  b4: ['Tính liều vừa đủ, không lãng phí.'],
  b5: ['Giao tận ao, thu tiền khi nhận.'],
  c1: ['Ao ổn định, tôm lớn đều,', 'bà con yên tâm.'],
};
for (const [id, chunks] of Object.entries(SUBS)) {
  const len = chunks.map((c) => c.length), tot = len.reduce((a, b) => a + b, 0);
  let t = VO[id];
  chunks.forEach((c, k) => {
    const d = ((S[id].dur - 0.2) * len[k]) / tot, e = k === chunks.length - 1 ? end(id) : t + d;
    add({ id: `sub-${id}-${k}`, label: `Phụ đề ${id}.${k + 1}`, kind: 'sub', text: c, x: 540, y: 1340, size: 42, t0: +t.toFixed(2), t1: +e.toFixed(2) });
    t += d;
  });
}

writeFileSync('v3/scene.json', JSON.stringify({ version: 1, total: TOTAL, vo: VO, blocks: B }, null, 1));
console.log('blocks', B.length);
