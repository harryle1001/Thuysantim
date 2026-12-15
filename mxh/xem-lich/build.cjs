const fs=require('fs'),cp=require('child_process');
const S='E:/apps-data/temp/claude/s/671176524030/scratchpad/';
const L=require('../lich-thang.json');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const thumb=(src,out,ss)=>{cp.execFileSync('ffmpeg',['-y','-loglevel','error',...(ss?['-ss',ss]:[]),'-i',src,'-frames:v','1','-vf','scale=420:-2','-q:v','5',out]);return 'data:image/jpeg;base64,'+fs.readFileSync(out).toString('base64')};
const thu=d=>['CN','T2','T3','T4','T5','T6','T7'][new Date(d.split('/').reverse().join('-')).getDay()];
let rows='';
L.forEach((e,i)=>{
  const fb=JSON.parse(fs.readFileSync(S+'fba'+i+'.json','utf8'));
  const fi=thumb(S+fb.photo,'f'+i+'.jpg');
  const ti=thumb(e.tt.file,'t'+i+'.jpg','3');
  rows+=`<section><h2>${thu(e.ngay)} ${esc(e.ngay.slice(0,5))} · ${esc(e.gio)}</h2><div class=g>
<article><img src="${fi}" alt=""><div><p class=k>Facebook TIM AQUA · ảnh · ${esc(fb.message.split('\n')[0].length?L[i].fb.ten:'')}</p><pre>${esc(fb.message)}</pre></div></article>
<article><img class=v src="${ti}" alt=""><div><p class=k>TikTok @thuysantim · clip · ${esc(e.tt.ten)}</p><pre>${esc(e.tt.text)}</pre></div></article></div></section>`;
});
const html=`<!DOCTYPE html><html lang=vi><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Lịch đăng Tím 15–21/12</title>
<meta name="claude:search" content="Lịch đăng bài mạng xã hội 7 ngày cho một thương hiệu thủy sản: mỗi khung giờ có ảnh bài Facebook và khung hình clip TikTok, kèm nguyên văn nội dung đăng. Dạng danh sách theo ngày giờ, nền tím đậm.">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;700;800&display=swap" rel=stylesheet>
<style>:root{color-scheme:light dark;--bg:light-dark(#fff,#160f22);--ink:light-dark(#1d1527,#f1ecf8);--p:#5b2a86;--a:#f2b134;--m:light-dark(#efe8f6,#241834)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 'Be Vietnam Pro',system-ui,sans-serif;overflow-x:clip}
header{background:var(--p);color:#fff;padding:42px 16px}header>*,main{max-width:1240px;margin-inline:auto}
h1{font-size:clamp(32px,5vw,52px);line-height:1.05;margin:0 0 10px;font-weight:800}header p{margin:0;max-width:70ch}b{color:var(--a)}
main{padding:26px 16px 68px}h2{font-size:26px;margin:42px 0 16px;border-bottom:3px solid var(--a);padding-bottom:6px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:16px}
article{display:grid;grid-template-columns:minmax(0,160px) minmax(0,1fr);gap:16px;background:var(--m);border-radius:10px;padding:16px}
img{width:100%;border-radius:6px;aspect-ratio:1;object-fit:cover}img.v{aspect-ratio:9/16}
.k{margin:0 0 6px;font-weight:700;font-size:14px;color:light-dark(var(--p),var(--a))}pre{white-space:pre-wrap;font:inherit;font-size:15px;margin:0}
@media(max-width:480px){article{grid-template-columns:1fr}img{max-width:260px}}</style></head><body>
<header><h1>Lịch đăng Thủy Sản Tím, 15–21/12</h1><p>28 bài đã hẹn giờ sẵn: <b>14 bài ảnh</b> trên Facebook TIM AQUA và <b>14 clip</b> trên TikTok @thuysantim, mỗi ngày 2 khung <b>11:30</b> và <b>19:30</b>. Mỗi khung có nguyên văn nội dung sẽ đăng. Bài tự lên theo lịch của Facebook và TikTok.</p></header>
<main>${rows}</main></body></html>`;
fs.writeFileSync('index.html',html);console.log(html.length);
