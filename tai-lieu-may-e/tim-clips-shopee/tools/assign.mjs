// Chia cảnh Pexels cho cả 13 clip: mỗi clip 18 cảnh theo đoạn lời, không cảnh nào dùng 2 lần (kể cả các clip trước, theo sổ footage-used.md).
// node tools/assign.mjs  (cần clips/<slug>/timeline.json)  -> clips/<slug>/shots.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const pool = JSON.parse(readFileSync('pool/pick.json', 'utf8'));
const S = JSON.parse(readFileSync('scripts.json', 'utf8'));
const TRON = new Set(['amin-care', 'biotic-99', 'davi-cid-liquid', 'nb-biobest', 'prozym', 'vh-canci-milk', 'liver-max']);
// nhóm cảnh (số thứ tự trong pool/pick.json, đã xem bằng mắt trên tờ ảnh mẫu)
const G = {
  A: [82, 83, 286, 646, 277, 19, 46, 244, 491, 524, 351, 386, 387, 388, 408, 409, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 442, 443, 448, 449, 450, 451, 452, 453, 467, 468, 530, 531, 532, 533, 534, 535, 536, 550, 588, 613, 614],
  W: [18, 44, 45, 54, 40, 58, 61, 74, 78, 80, 81, 199, 200, 201, 209, 210, 241, 245, 247, 250, 252, 253, 258, 276, 293, 294, 295, 296, 249, 268, 323, 324, 325, 326, 329, 333, 336, 340, 345, 346, 353, 356, 358, 361, 362, 366, 370, 375, 383, 389, 390, 391, 406, 416, 432, 436, 444, 460, 466, 470, 474, 475, 476, 477, 478, 485, 505, 514, 517, 538, 562, 570, 545, 609, 615, 616, 617, 639, 640, 649, 650, 654],
  P: [4, 6, 7, 17, 25, 132, 133, 215, 216, 217, 279, 288, 285, 334, 404, 463, 471, 501, 489, 564, 580, 581, 618],
  M: [492, 198, 218, 365, 560, 446, 33, 35, 9, 85, 504, 147, 97, 482, 481, 60, 119, 155, 235, 236, 59, 172, 170, 121, 122, 26, 52, 84, 251, 587, 589, 579, 1, 29, 41, 239, 511, 510, 103, 105, 630, 645],
  F: [483, 484, 447, 565, 502, 75, 87, 309, 354, 355, 49, 55, 573, 259],
  S: [162, 161, 224, 159, 225, 50, 160],
  H: [526, 433, 597, 583, 605, 629, 327, 372, 373, 455, 641, 537, 465, 473, 543, 430, 445, 528, 548, 549, 569, 523, 518, 503, 529, 602, 604, 622, 623, 624, 625, 626, 632, 643, 647, 648, 651, 653, 655, 656, 5, 108, 264, 270, 271, 281, 297, 299, 283, 302, 303, 308, 312, 316, 319, 322, 338, 339, 341, 342, 352, 357, 374, 413, 418, 435, 527, 595],
};
const vert = (i) => { const [w, h] = pool[i].wh.split('x').map(Number); return h > w; };
for (const k in G) G[k].sort((a, b) => vert(b) - vert(a)); // cảnh dọc trước: cắt 9:16 không mất hình
const used = new Set();
const durCache = existsSync('pool/dur.json') ? JSON.parse(readFileSync('pool/dur.json', 'utf8')) : {};
const srcDur = (i) => {
  if (durCache[i] === undefined) {
    try { durCache[i] = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', pool[i].best]).toString().trim(); } catch { durCache[i] = 0; }
    writeFileSync('pool/dur.json', JSON.stringify(durCache));
  }
  return durCache[i];
};
const take = (cats, need) => {
  for (const c of (cats + '|H|W').split('|')) for (const i of G[c]) {
    if (used.has(i)) continue;
    const d = srcDur(i); if (d < need + 0.6) continue;
    used.add(i); return { i, d };
  }
  throw new Error('hết cảnh nhóm ' + cats);
};

for (const s of S) {
  const { OFF, TOTAL, prodEnd } = JSON.parse(readFileSync(`clips/${s.slug}/timeline.json`, 'utf8'));
  const tron = TRON.has(s.slug), b0 = OFF.p1 - 0.06;
  const win = [ // [đầu, cuối, nhóm cho từng cảnh]
    [0, b0, ['P', 'S|P', 'W', 'H']],
    [b0, prodEnd, ['W']],
    [prodEnd, OFF.p2, ['A', tron ? 'F|M' : 'A']],
    [OFF.p2, OFF.u1, ['H', 'S|A', 'W']],
    [OFF.u1, OFF.u2, tron ? ['M', 'F|M', 'M|F'] : ['M', 'M', 'H']],
    [OFF.u2, OFF.u3, ['A', tron ? 'M|F' : 'A']],
    [OFF.u3, OFF.c1 - 0.2, ['A', 'W']],
    [OFF.c1 - 0.2, TOTAL, ['W']],
  ];
  const shots = [];
  for (const [a, b, cats] of win) {
    const n = cats.length, d = (b - a) / n;
    cats.forEach((c, k) => {
      const len = +(k === n - 1 ? b - (a + d * k) : d).toFixed(3);
      const { i, d: sd } = take(c, len);
      shots.push({ n: i, id: pool[i].id, cat: c, url: pool[i].best, ss: +Math.min(1.5, Math.max(0, (sd - len) / 2)).toFixed(2), dur: len, cx: 0.5, desc: pool[i].d });
    });
  }
  writeFileSync(`clips/${s.slug}/shots.json`, JSON.stringify(shots, null, 1));
  console.log(s.slug, shots.length, shots.reduce((x, y) => x + y.dur, 0).toFixed(2), '/', TOTAL);
}
console.log('used', used.size);
