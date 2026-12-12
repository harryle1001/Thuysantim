// Chọn lần đọc khớp chữ cao nhất cho từng câu (hòa thì lấy bản ngắn hơn), cắt lặng + atempo 1.06 (giọng khóa).
// node tools/pickvo.mjs <slug>  -> clips/<slug>/vo/final/*.wav (+ c1 dùng chung từ clip VH-YUCCA C)
import { readFileSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const slug = process.argv[2], D = `clips/${slug}/vo`;
mkdirSync(`${D}/final`, { recursive: true });
const takes = [1, 2, 3].map((t) => JSON.parse(readFileSync(`${D}/t${t}.json`, 'utf8')));
const pick = {};
for (const s of takes[0].segments) {
  const c = takes.map((tk, i) => ({ t: i + 1, ...tk.segments.find((x) => x.id === s.id) }));
  c.sort((a, b) => (b.match - a.match) || (a.dur - b.dur));
  pick[s.id] = { take: c[0].t, match: c[0].match, asr: c[0].asr };
  execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-i', `${D}/t${c[0].t}/${s.id}.wav`, '-af',
    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.06,aresample=48000',
    `${D}/final/${s.id}.wav`]);
}
copyFileSync('D:/CLAUDE CODE/tim-clip-yucca/vo/final/c1.wav', `${D}/final/c1.wav`);
writeFileSync(`${D}/pick.json`, JSON.stringify(pick, null, 1));
for (const [id, p] of Object.entries(pick)) console.log(slug, id, 't' + p.take, Math.round(p.match * 100) + '%', p.asr);
