// Ghép 1 clip: cắt cảnh -> base.mp4 -> lớp chữ (fade φ) -> giọng + nhạc + thiên nhiên -> mp4 (h264_nvenc) + bản nhẹ.
// node tools/build.mjs <slug>   (cần clips/<slug>/shots.json, timeline.json, overlay/layers.json, vo/final, nhac/<slug>-*.mp3)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, existsSync, writeFileSync } from 'node:fs';

const slug = process.argv[2], D = `clips/${slug}`;
const run = (a) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', ...a], { stdio: 'inherit' });
const { OFF, TOTAL } = JSON.parse(readFileSync(`${D}/timeline.json`, 'utf8'));
const shots = JSON.parse(readFileSync(`${D}/shots.json`, 'utf8'));
const S = JSON.parse(readFileSync('scripts.json', 'utf8')).find((x) => x.slug === slug);
const NAME = S.name.replace(/[^A-Z0-9]+/gi, '-').replace(/-+$/, '');
const OUT = `${D}/out/ThuySanTim_${NAME}_${Math.round(TOTAL)}s.mp4`;
mkdirSync(`${D}/cut`, { recursive: true }); mkdirSync(`${D}/out`, { recursive: true });
const FIN = 0.262, FOUT = 0.162;

// 1 · Cắt cảnh 1080×1920
shots.forEach((s, i) => {
  const f = `${D}/cut/${String(i).padStart(2, '0')}.mp4`;
  if (existsSync(f) && !process.env.RECUT) return;
  run(['-ss', String(s.ss), '-i', s.url, '-t', String(s.dur), '-an', '-vf',
    `scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920:(iw-1080)*${s.cx ?? 0.5}:(ih-1920)/2,fps=30,format=yuv420p`,
    '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '16', '-b:v', '0', f]);
});
writeFileSync(`${D}/cut/list.txt`, shots.map((_, i) => `file '${String(i).padStart(2, '0')}.mp4'`).join('\n'));
run(['-f', 'concat', '-safe', '0', '-i', `${D}/cut/list.txt`, '-c', 'copy', `${D}/base.mp4`]);

// 2 · Hình + chữ
const layers = JSON.parse(readFileSync(`${D}/overlay/layers.json`, 'utf8'));
const vArgs = ['-i', `${D}/base.mp4`];
layers.forEach((l) => vArgs.push('-loop', '1', '-t', String(TOTAL), '-framerate', '30', '-i', `${D}/${l.file}`));
let vf = '', last = '0:v';
layers.forEach((l, k) => {
  vf += `[${k + 1}:v]format=rgba,fade=in:st=${l.start}:d=${FIN}:alpha=1,fade=out:st=${(l.end - FOUT).toFixed(3)}:d=${FOUT}:alpha=1[l${k}];`;
  vf += `[${last}][l${k}]overlay=enable='between(t,${l.start},${l.end})'[o${k}];`;
  last = `o${k}`;
});
vf += `[${last}]fade=out:st=${(TOTAL - 0.424).toFixed(3)}:d=0.424[vout]`;
run([...vArgs, '-filter_complex', vf, '-map', '[vout]', '-t', String(TOTAL),
  '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '18', '-b:v', '0', '-pix_fmt', 'yuv420p', '-r', '30', `${D}/_v.mp4`]);

// 3 · Tiếng (mức đã duyệt ở clip VH-YUCCA C: giọng x0.9, nhạc 0.2, thiên nhiên 0.12, nền hạ khi có giọng)
const vo = Object.keys(OFF);
const aArgs = [];
vo.forEach((id) => aArgs.push('-i', `${D}/vo/final/${id}.wav`));
aArgs.push('-i', `nhac/${slug}-nhac.mp3`, '-i', `nhac/${slug}-thien-nhien.mp3`);
let af = '';
vo.forEach((id, k) => { af += `[${k}:a]aresample=48000,adelay=${Math.round(OFF[id] * 1000)}:all=1[v${k}];`; });
af += `${vo.map((_, k) => `[v${k}]`).join('')}amix=inputs=${vo.length}:normalize=0,volume=0.9,apad=whole_dur=${TOTAL}[voice];`;
const m = vo.length;
af += `[${m}:a]aresample=48000,atrim=0:${TOTAL},volume=0.2,afade=in:st=0:d=0.686,afade=out:st=${TOTAL - 2.6}:d=2.6[mus];`;
af += `[${m + 1}:a]aresample=48000,atrim=0:${TOTAL},volume=0.12,afade=in:st=0:d=0.424,afade=out:st=${TOTAL - 1.6}:d=1.6[amb];`;
af += `[mus][amb]amix=inputs=2:normalize=0[bed];`;
af += `[voice]asplit[vx][sc];[bed][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[duck];`;
af += `[vx][duck]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:${TOTAL}[aout]`;
run([...aArgs, '-filter_complex', af, '-map', '[aout]', '-t', String(TOTAL), '-ar', '48000', `${D}/_a.wav`]);

// 4 · Ghép + bản nhẹ cho điện thoại
run(['-i', `${D}/_v.mp4`, '-i', `${D}/_a.wav`, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT]);
run(['-i', OUT, '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '28', '-b:v', '0', '-maxrate', '4.5M', '-bufsize', '9M', '-c:a', 'copy', '-movflags', '+faststart', OUT.replace('.mp4', '_nhe.mp4')]);
console.log('ok', OUT);
