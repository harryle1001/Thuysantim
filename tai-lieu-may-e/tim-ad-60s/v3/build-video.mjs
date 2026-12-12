// v3 film: base footage (60 s) + layers from v3/layers.json + voice (vo3) + healing music + pond ambience.
// Run from tim-ad-60s/: node v3/build-video.mjs [--base] [--preview]
//   --base     re-cut the footage base (v3/base.mp4)
//   --preview  also write v3/editor/preview.mp4: 540x960, no text, with sound — the editor's background
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, existsSync } from 'node:fs';

const scene = JSON.parse(readFileSync('v3/scene.json', 'utf8'));
const TOTAL = scene.total, VO = scene.vo, FIN = 0.424, FOUT = 0.262;
const run = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
mkdirSync('out', { recursive: true });

// shots: [cut file, seconds]; null = clean product stage (drawn by the overlay)
const SHOTS = [['00', 3.6], ['01', 2.2], ['02', 2.4], ['03', 2.5], ['04', 2.5], ['05', 2.3], ['06', 2.3], ['07', 2.4], [null, 14.8],
  ['10', 2.3], ['11', 2.3], ['12', 1.8], ['13', 1.6], ['14', 3.6], ['15', 2.5], ['16', 2.3], ['17', 4.3], ['18', 4.3]];
if (process.argv.includes('--base') || !existsSync('v3/base.mp4')) {
  const ins = [], fs = [], cat = [];
  let n = 0;
  SHOTS.forEach(([c, d], k) => {
    if (c) { ins.push('-i', `footage/cut/${c}.mp4`); fs.push(`[${n}:v]trim=duration=${d},setpts=PTS-STARTPTS,format=yuv420p,setsar=1[v${k}]`); n++; }
    else fs.push(`color=c=0xf4eff9:s=1080x1920:r=30:d=${d},format=yuv420p,setsar=1[v${k}]`);
    cat.push(`[v${k}]`);
  });
  run([...ins, '-filter_complex', `${fs.join(';')};${cat.join('')}concat=n=${SHOTS.length}:v=1:a=0[o]`, '-map', '[o]', '-c:v', 'h264_nvenc', '-cq', '15', '-b:v', '0', '-preset', 'p6', 'v3/base.mp4']);
}

// audio bed (shared by film and preview)
const audioArgs = [], vo = Object.keys(VO);
vo.forEach((id) => audioArgs.push('-i', `vo3/final/${id}.wav`));
audioArgs.push('-i', 'nhac/healing-a.mp3', '-stream_loop', '1', '-i', 'nhac/ambience-pond.mp3');
const audioGraph = (a0) => {
  let f = '';
  vo.forEach((id, k) => { f += `[${a0 + k}:a]aresample=48000,adelay=${Math.round(VO[id] * 1000)}:all=1[v${k}];`; });
  f += `${vo.map((_, k) => `[v${k}]`).join('')}amix=inputs=${vo.length}:normalize=0[voice];`;
  const am = a0 + vo.length;
  f += `[${am}:a]aresample=48000,atrim=0:${TOTAL},volume=0.34,afade=in:st=0.6:d=2.6,afade=out:st=${TOTAL - 2.6}:d=2.6[mus];`;
  f += `[${am + 1}:a]aresample=48000,atrim=0:${TOTAL},highpass=f=120,volume=0.26,afade=in:st=0:d=0.8,afade=out:st=${TOTAL - 1.6}:d=1.6[amb];`;
  f += `[mus][amb]amix=inputs=2:normalize=0[bed];[voice]asplit[vx][sc];[bed][sc]sidechaincompress=threshold=0.04:ratio=3:attack=40:release=700[duck];`;
  f += `[vx][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:${TOTAL}[aout]`;
  return f;
};

if (process.argv.includes('--preview')) {
  mkdirSync('v3/editor', { recursive: true });
  run(['-i', 'v3/base.mp4', ...audioArgs, '-filter_complex', `[0:v]scale=540:960,fps=24[pv];${audioGraph(1)}`, '-map', '[pv]', '-map', '[aout]', '-t', String(TOTAL),
    '-c:v', 'h264_nvenc', '-preset', 'p6', '-b:v', '1.1M', '-maxrate', '1.4M', '-bufsize', '2.8M', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', 'v3/editor/preview.mp4']);
  console.log('preview ok');
}

const layers = JSON.parse(readFileSync('v3/layers.json', 'utf8'));
const args = ['-i', 'v3/base.mp4'];
layers.forEach((l) => args.push('-loop', '1', '-t', String(TOTAL), '-framerate', '30', '-i', l.file));
args.push(...audioArgs);
let f = '', last = '0:v';
layers.forEach((l, k) => {
  f += `[${k + 1}:v]format=rgba,fade=in:st=${l.start}:d=${FIN}:alpha=1,fade=out:st=${(l.end - FOUT).toFixed(3)}:d=${FOUT}:alpha=1[l${k}];`;
  f += `[${last}][l${k}]overlay=enable='between(t,${l.start},${l.end})'[o${k}];`;
  last = `o${k}`;
});
f += audioGraph(layers.length + 1);
run([...args, '-filter_complex', f, '-map', `[${last}]`, '-map', '[aout]', '-t', String(TOTAL),
  '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '21', '-b:v', '0', '-pix_fmt', 'yuv420p', '-r', '30',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'out/thuysantim-gioi-thieu-60s.mp4']);
run(['-i', 'out/thuysantim-gioi-thieu-60s.mp4', '-c:v', 'h264_nvenc', '-preset', 'p6', '-cq', '27', '-b:v', '0', '-maxrate', '3.6M', '-bufsize', '7M',
  '-c:a', 'copy', '-movflags', '+faststart', 'out/thuysantim-gioi-thieu-60s-nhe.mp4']);
console.log('film ok');
