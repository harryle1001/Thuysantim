const fs=require('fs');const S=require('E:/CLAUDE CODE/tim-clips-shopee/scripts.json');
const by=Object.fromEntries((Array.isArray(S)?S:Object.values(S)).map(s=>[s.slug,s]));
const fix=t=>(t||'').replace(/\{([^|}]+)\|[^}]+\}/g,'$1').replace(/<br>/g,' ');
const X='E:/CLAUDE CODE/tim-clips-shopee/XUAT/';
const cam=['ben-bkc','vh-glubenco-pro','vh-dio-99','ben-copper-500','super-cut-alga'];
const slugOf=f=>f.replace('ThuySanTim_','').replace(/_\d+s.*$/,'').toLowerCase();
const L=fs.readdirSync(X).filter(f=>f.endsWith('.mp4')&&!/_san|_shopee/.test(f)).map(f=>({f,slug:slugOf(f)})).filter(c=>!cam.includes(c.slug)&&by[c.slug]);
const tags='#thuysantim #nuoitom #aonuoi #tomthechantrang #nguoinuoitom';
const cap=s=>`${fix(s.seg.h1)}\n\n${fix(s.seg.p1)} ${fix(s.seg.p2)}\n\n📞 Hotline 1900 252 667 · 🌐 thuysantim.vn\n${tags}`;
const out=[];const n=L.length;
for(let d=0;d<Math.ceil(n/2);d++){const day=new Date(2026,11,15+d);const ds=`${day.getDate()}/${day.getMonth()+1}/${day.getFullYear()}`;
 [['11:30',2*d],['19:30',2*d+1]].forEach(([h,i])=>{if(i>=n)i=i%n; const fb=L[i%n], tt=L[(i+7)%n];
  out.push({ngay:ds,gio:h,fb:{file:X+fb.f,ten:by[fb.slug].name,text:cap(by[fb.slug])},tt:{file:X+tt.f,ten:by[tt.slug].name,text:cap(by[tt.slug])}});});}
fs.writeFileSync('lich-thang.json',JSON.stringify(out,null,1));
console.log(n, out.map(o=>`${o.ngay} ${o.gio} FB:${o.fb.ten} | TT:${o.tt.ten}`).join('\n'));
