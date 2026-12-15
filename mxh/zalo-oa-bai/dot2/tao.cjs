const fs=require('fs'); const {execFileSync}=require('child_process');
const d=require('E:/apps-data/temp/claude/s/671176524030/scratchpad/zalo-sp.json');
const S='E:/CLAUDE CODE/Thuysantim/shopee/xuat/shopee/5-anh-san-pham/sp-', T='E:/CLAUDE CODE/Thuysantim/BANNER-TIM/5-Anh-si-mua-thung/';
const cam=/thuốc|\btrị\b|kháng sinh|diệt|phòng bệnh|cắt tảo|tảo độc|phục hồi/i;
const CTA=['📞 Nhắn OA hoặc gọi 1900 252 667 để kỹ thuật viên tư vấn theo ao.','🎁 Mã TIM15 giảm 15% đơn từ 100.000đ.'];
const tach=(x)=>{let t=x.desc.replace(/Cấp cứu khi/,'Hỗ trợ xử lý nhanh khi').replace(/\n\d\. Xem thêm hướng dẫn[^\n]*/,'');
 return {ten:x.desc.split('\n')[0], quy:t.match(/Quy cách: ([^\n]+)/)[1], cd:t.match(/✅ CÔNG DỤNG\n([\s\S]*?)\n\n/)[1].split('\n').map(s=>s.replace(/^- /,'✔️ ')),
  cach:t.match(/✅ CÁCH DÙNG\n([\s\S]*?)\n\n/)[1].split('\n').map(s=>s.replace(/^\d+\. /,'• '))};};
const sp=s=>d.find(y=>y.slug===s); const ngan=s=>s.split(' - ')[0];
const intro=['rovazyme','prozym','biotic-99','liver-max','davi-cid-liquid'].map(s=>{const a=tach(sp(s));
 const tt={rovazyme:'Phân hủy mùn bã, hỗ trợ quản lý tảo với ROVAZYME',prozym:'Tôm cá hấp thu thức ăn tốt hơn với PROZYM','biotic-99':'Lợi khuẩn dạng nước BIOTIC 99 cho đường ruột khỏe','liver-max':'LIVER-MAX hỗ trợ chức năng gan tụy tôm cá','davi-cid-liquid':'DAVI CID LIQUID ổn định pH đường ruột tôm'}[s];
 return {tieuDe:tt,anh:S+s+'-1-anh-bia.jpg',doan:[`${a.ten}. Quy cách: ${a.quy}.`,'CÔNG DỤNG',...a.cd,'CÁCH DÙNG',...a.cach,'Chỉ dùng trong nuôi trồng thủy sản.',...CTA]};});
const hd=['clear-12h','mix-79','vita-c-tat-new','nb-biobest','vh-yucca-c','amin-care','vh-liver-pro','edta-99','vh-canci-milk','rovazyme','prozym','biotic-99','liver-max','davi-cid-liquid'].map(s=>{const a=tach(sp(s)),n=ngan(a.ten);
 return {tieuDe:`Hướng dẫn dùng ${n} đúng liều`,anh:S+s+'-2-cong-dung.jpg',doan:[`Nhiều bà con hỏi cách dùng ${n} (${a.quy}). Kỹ thuật viên Thủy Sản Tím tóm tắt như sau:`,...a.cach,'Lưu ý: bảo quản nơi khô ráo, thoáng mát, đậy kín sau khi dùng. Liều có thể điều chỉnh theo mật độ và tuổi tôm.',...CTA]};});
const th=['clear-12h','nb-biobest','vh-yucca-c','amin-care','vh-liver-pro','edta-99','vh-canci-milk','prozym','biotic-99','liver-max','davi-cid-liquid'].map(s=>{const a=tach(sp(s)),n=ngan(a.ten);
 return {tieuDe:`Mua thùng ${n} giá sỉ, đủ dùng cả vụ`,anh:T+s+'-thung-1200.jpg',doan:[`${a.ten}. Quy cách lẻ: ${a.quy}.`,...a.cd.slice(0,2),`📦 Ao nuôi dùng đều đặn thì mua thùng ${n} để có giá sỉ riêng và không lo thiếu hàng giữa vụ.`,'🚚 Giao tận ao.','Nhắn OA "Mua thùng giá sỉ" để được báo giá trong ngày.',CTA[0]]};});
const meo=require('./meo.cjs');
// xen kẽ: mỗi ngày 1 bài mẹo (11:30) + 1 bài sản phẩm (19:30)
const spList=[]; for(let i=0;i<14;i++){ if(intro[i]) spList.push(intro[i]); spList.push(hd[i]); if(th[i]) spList.push(th[i]); }
const out=[]; const ngay0=new Date(2026,11,19); let k=0;
for(let day=0; day<30; day++){ const dt=new Date(ngay0); dt.setDate(dt.getDate()+day);
  const a=meo[day%meo.length]===undefined?null:meo[day]; const b=spList[day];
  const bai1=a||spList[30+(day-meo.length)]; const bai2=b;
  for(const [bai,gio] of [[bai1,'11:30'],[bai2,'19:30']]){ if(!bai) continue; k++;
    out.push({so:100+k,...bai,ngay:dt.getDate(),thang:dt.getMonth()+1,gio}); } }
for(const b of out){ const bad=[b.tieuDe,...b.doan].filter(s=>cam.test(s)); if(bad.length) throw new Error(b.tieuDe+': '+bad); if(!fs.existsSync(b.anh)) throw new Error('thiếu ảnh '+b.anh); if(b.tieuDe.length>150) throw new Error('dài '+b.tieuDe);}
const ten=new Set(out.map(b=>b.tieuDe)); if(ten.size!==out.length) throw new Error('trùng tiêu đề');
for(const b of out){ const f=`bai${b.so}.jpg`; execFileSync('python',['-c',`from PIL import Image,ImageFilter
im=Image.open(r'''${b.anh}''').convert('RGB'); W,H=1920,1080; w,h=im.size
bg=im.resize((W,int(W*h/w))); bg=bg.crop((0,(bg.size[1]-H)//2,W,(bg.size[1]-H)//2+H)) if bg.size[1]>=H else im.resize((W,H)); bg=bg.filter(ImageFilter.GaussianBlur(48))
r=min(W/w,H/h); fg=im.resize((int(w*r),int(h*r)),Image.LANCZOS); bg.paste(fg,((W-fg.size[0])//2,(H-fg.size[1])//2)); bg.save(r'''${f}''',quality=92)`]); b.anh='E:/CLAUDE CODE/Thuysantim/mxh/zalo-oa-bai/dot2/'+f; }
fs.writeFileSync('bai.json',JSON.stringify(out,null,1));
console.log(out.length, 'sp', spList.length, 'meo', meo.length); console.log(out.map(b=>`${b.ngay}/${b.thang} ${b.gio} ${b.tieuDe}`).join('\n'));
