// Final mix of the Thủy Sản Tím company film v2: base.mp4 + overlay PNG layers (fades) + slow VO + healing music + pond ambience.
// Run from tim-ad-60s/: node build-final.mjs  ->  out/thuysantim-gioi-thieu-60s.mp4 (GPU h264_nvenc)
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const TOTAL = 62.5, FIN = 0.424, FOUT = 0.262; // φ durations, slower fades for the calm cut
const OFF = { a1: 1.8, a2: 8.2, b1: 13.5, p0: 21.3, p1: 23.9, p2: 27.6, p3: 31.8, b3: 36.4, b4: 41.5, b5: 44.8, c1: 48.3, c2: 52.7 }; // same as overlay/render2.mjs
const MUSIC = 'nhac/healing-a.mp3', AMB = 'nhac/ambience-pond.mp3';
const layers = JSON.parse(readFileSync('overlay/layers.json', 'utf8'));
mkdirSync('out', { recursive: true });

const args = ['-v', 'error', '-y', '-i', 'base.mp4'];
layers.forEach((l) => args.push('-loop', '1', '-t', String(TOTAL), '-framerate', '30', '-i', l.file));
const vo = Object.keys(OFF);
vo.forEach((id) => args.push('-i', `vo2/final/${id}.wav`));
args.push('-i', MUSIC, '-stream_loop', '1', '-i', AMB);

let f = '', last = '0:v';
layers.forEach((l, k) => {
  const i = k + 1;
  f += `[${i}:v]format=rgba,fade=in:st=${l.start}:d=${FIN}:alpha=1,fade=out:st=${(l.end - FOUT).toFixed(3)}:d=${FOUT}:alpha=1[l${k}];`;
  f += `[${last}][l${k}]overlay=enable='between(t,${l.start},${l.end})'[o${k}];`;
  last = `o${k}`;
});
const a0 = layers.length + 1, am = a0 + vo.length;
vo.forEach((id, k) => { f += `[${a0 + k}:a]aresample=48000,adelay=${Math.round(OFF[id] * 1000)}:all=1[v${k}];`; });
f += `${vo.map((_, k) => `[v${k}]`).join('')}amix=inputs=${vo.length}:normalize=0[voice];`;
// music fades in after the ambience opens the film; both sit under the voice (soft ducking)
f += `[${am}:a]aresample=48000,atrim=0:${TOTAL},volume=0.34,afade=in:st=0.6:d=2.6,afade=out:st=${TOTAL - 2.6}:d=2.6[mus];`;
f += `[${am + 1}:a]aresample=48000,atrim=0:${TOTAL},highpass=f=120,volume=0.26,afade=in:st=0:d=0.8,afade=out:st=${TOTAL - 1.6}:d=1.6[amb];`;
f += `[mus][amb]amix=inputs=2:normalize=0[bed];`;
f += `[voice]asplit[vx][sc];[bed][sc]sidechaincompress=threshold=0.04:ratio=3:attack=40:release=700[duck];`;
f += `[vx][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:${TOTAL}[aout]`;

args.push('-filter_complex', f, '-map', `[${last}]`, '-map', '[aout]', '-t', String(TOTAL),
  '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '21', '-b:v', '0', '-pix_fmt', 'yuv420p', '-r', '30',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'out/thuysantim-gioi-thieu-60s.mp4');
execFileSync('ffmpeg', args, { stdio: 'inherit' });
console.log('ok');
