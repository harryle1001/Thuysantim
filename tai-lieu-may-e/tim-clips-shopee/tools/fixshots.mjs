// Thay các cảnh lỗi (tôm chết ở chợ, cảnh lệch nội dung) bằng cảnh chưa dùng cùng nhóm; xóa file cắt cũ để dựng lại.
import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
const BAD = new Set((process.argv[2] || '').split(',').map(Number));
const pool = JSON.parse(readFileSync('pool/pick.json', 'utf8'));
const dur = JSON.parse(readFileSync('pool/dur.json', 'utf8'));
const src = readFileSync('tools/assign.mjs', 'utf8');
const G = Object.fromEntries([...src.matchAll(/^\s+([AWPMFSH]): \[([^\]]+)\]/gm)].map((m) => [m[1], m[2].split(',').map((x) => parseInt(x)).filter((x) => !isNaN(x))]));
const clips = readdirSync('clips');
const used = new Set(clips.flatMap((s) => JSON.parse(readFileSync(`clips/${s}/shots.json`, 'utf8')).map((x) => x.n)));
for (const s of clips) {
  const f = `clips/${s}/shots.json`, sh = JSON.parse(readFileSync(f, 'utf8')); let ch = 0;
  sh.forEach((x, k) => {
    if (!BAD.has(x.n)) return;
    const order = (x.cat.includes('S') || x.cat === 'P' ? 'P|W' : x.cat.startsWith('M') || x.cat.startsWith('F') ? 'M|F' : x.cat + '|W').split('|');
    for (const c of order) for (const i of G[c]) {
      if (used.has(i) || BAD.has(i) || (dur[i] || 0) < x.dur + 0.6) continue;
      used.add(i); console.log(s, k, x.n, '->', i, pool[i].d.slice(0, 60));
      Object.assign(x, { n: i, id: pool[i].id, url: pool[i].best, ss: +Math.min(1.5, Math.max(0, (dur[i] - x.dur) / 2)).toFixed(2), desc: pool[i].d });
      const cf = `clips/${s}/cut/${String(k).padStart(2, '0')}.mp4`; if (existsSync(cf)) rmSync(cf); ch++; return;
    }
    console.log(s, k, 'KHÔNG CÒN CẢNH THAY');
  });
  if (ch) writeFileSync(f, JSON.stringify(sh, null, 1));
}
