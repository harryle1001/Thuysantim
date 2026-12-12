// Ghép clip VH-YUCCA C: base.mp4 + lớp chữ PNG (fade φ) + giọng + nhạc thư giãn + tiếng thiên nhiên. GPU h264_nvenc.
// 3 bước (hình riêng -> tiếng riêng -> ghép) vì một lệnh gộp bị treo. Chạy trong tim-clip-yucca/: node build-final.mjs
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const TOTAL = 42.0, FIN = 0.262, FOUT = 0.162; // thời lượng φ
const OFF = { h1: 0.3, p1: 8.16, p2: 16.0, u1: 21.5, u2: 26.88, u3: 31.7, c1: 35.88 }; // khớp overlay/render.mjs
const OUT = 'out/ThuySanTim_VH-YUCCA-C_42s.mp4';
const layers = JSON.parse(readFileSync('overlay/layers.json', 'utf8'));
mkdirSync('out', { recursive: true });
const run = (a) => execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-stats', '-y', ...a], { stdio: 'inherit' });

// 1 · Hình
const vArgs = ['-i', 'base.mp4'];
layers.forEach((l) => vArgs.push('-loop', '1', '-t', String(TOTAL), '-framerate', '30', '-i', l.file));
let vf = '', last = '0:v';
layers.forEach((l, k) => {
  vf += `[${k + 1}:v]format=rgba,fade=in:st=${l.start}:d=${FIN}:alpha=1,fade=out:st=${(l.end - FOUT).toFixed(3)}:d=${FOUT}:alpha=1[l${k}];`;
  vf += `[${last}][l${k}]overlay=enable='between(t,${l.start},${l.end})'[o${k}];`;
  last = `o${k}`;
});
vf += `[${last}]fade=out:st=${TOTAL - 0.424}:d=0.424[vout]`;
if (!process.env.AUDIO_ONLY) run([...vArgs, '-filter_complex', vf, '-map', '[vout]', '-t', String(TOTAL),
  '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '18', '-b:v', '0', '-pix_fmt', 'yuv420p', '-r', '30', 'out/_v.mp4']);

// 2 · Tiếng: giọng + nhạc + thiên nhiên, nền tự hạ khi có giọng
const vo = Object.keys(OFF);
const aArgs = [];
vo.forEach((id) => aArgs.push('-i', `vo/final/${id}.wav`));
aArgs.push('-i', 'nhac/thu-gian.mp3', '-i', 'nhac/thien-nhien.mp3');
let af = '';
vo.forEach((id, k) => { af += `[${k}:a]aresample=48000,adelay=${Math.round(OFF[id] * 1000)}:all=1[v${k}];`; });
af += `${vo.map((_, k) => `[v${k}]`).join('')}amix=inputs=${vo.length}:normalize=0,volume=0.9,apad=whole_dur=${TOTAL}[voice];`;
const m = vo.length;
af += `[${m}:a]aresample=48000,atrim=0:${TOTAL},volume=0.2,afade=in:st=0:d=0.686,afade=out:st=${TOTAL - 2.6}:d=2.6[mus];`;
af += `[${m + 1}:a]aresample=48000,atrim=0:${TOTAL},volume=0.12,afade=in:st=0:d=0.424,afade=out:st=${TOTAL - 1.6}:d=1.6[amb];`;
af += `[mus][amb]amix=inputs=2:normalize=0[bed];`;
af += `[voice]asplit[vx][sc];[bed][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[duck];`;
af += `[vx][duck]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:${TOTAL}[aout]`;
run([...aArgs, '-filter_complex', af, '-map', '[aout]', '-t', String(TOTAL), '-ar', '48000', 'out/_a.wav']);

// 3 · Ghép
run(['-i', 'out/_v.mp4', '-i', 'out/_a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT]);
console.log('ok', OUT);
