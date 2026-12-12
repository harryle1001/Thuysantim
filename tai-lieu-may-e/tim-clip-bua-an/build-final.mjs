// Final mix of the Thủy Sản Tím dry-season ad: base.mp4 + overlay PNG layers (fades) + VO + music.
// Run from tim-ad-mua-kho/: node build-final.mjs  ->  out/thuysantim-clear12h-mua-kho-v2.mp4 (GPU h264_nvenc)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const TOTAL = 60.6, FIN = 0.262, FOUT = 0.162; // φ durations
const OFF = { a1: 0.25, a2: 5.6, b1: 13.2, p1: 17.5, p2: 25.2, p3: 33.6, m1: 42.5, r1: 48.4, c1: 53.5 }; // same as overlay/render.mjs
const MUSIC = 'D:/CLAUDE CODE/tim-ad-60s/nhac/healing-b.mp3';
const layers = JSON.parse(readFileSync('overlay/layers.json', 'utf8'));
mkdirSync('out', { recursive: true });

const args = ['-v', 'error', '-y', '-i', 'base.mp4'];
layers.forEach((l) => args.push('-loop', '1', '-t', String(TOTAL), '-framerate', '30', '-i', l.file));
const vo = Object.keys(OFF);
vo.forEach((id) => args.push('-i', `vo/final/${id}.wav`));
args.push('-i', MUSIC);

let f = '', last = '0:v';
layers.forEach((l, k) => {
  const i = k + 1;
  f += `[${i}:v]format=rgba,fade=in:st=${l.start}:d=${FIN}:alpha=1,fade=out:st=${(l.end - FOUT).toFixed(3)}:d=${FOUT}:alpha=1[l${k}];`;
  f += `[${last}][l${k}]overlay=enable='between(t,${l.start},${l.end})'[o${k}];`;
  last = `o${k}`;
});
const a0 = layers.length + 1;
vo.forEach((id, k) => { f += `[${a0 + k}:a]aresample=48000,adelay=${Math.round(OFF[id] * 1000)}:all=1[v${k}];`; });
f += `${vo.map((_, k) => `[v${k}]`).join('')}amix=inputs=${vo.length}:normalize=0[voice];`;
f += `[${a0 + vo.length}:a]aresample=48000,atrim=0:${TOTAL},volume=0.16,afade=in:st=0:d=0.424,afade=out:st=${TOTAL - 1.6}:d=1.6[mus];`;
f += `[voice]asplit[vx][sc];[mus][sc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[duck];`;
f += `[vx][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9,atrim=0:${TOTAL}[aout]`;

args.push('-filter_complex', f, '-map', `[${last}]`, '-map', '[aout]', '-t', String(TOTAL),
  '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '18', '-b:v', '0', '-pix_fmt', 'yuv420p', '-r', '30',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', 'out/ThuySanTim_BuaAnCuaTom_60s.mp4');
execFileSync('ffmpeg', args, { stdio: 'inherit' });
console.log('ok');
