// Tạo 9 bài OA Tím (bai02..bai10) từ zalo-sp.json: ảnh bìa 16:9 + nội dung
const fs=require('fs'); const {execFileSync}=require('child_process');
const d=require('E:/apps-data/temp/claude/s/671176524030/scratchpad/zalo-sp.json');
const ds=[['clear-12h','Đáy ao sạch, nước ổn định với CLEAR 12H'],['mix-79','Tôm lột xác đều, vỏ cứng với khoáng MIX 79'],['vita-c-tat-new','Thời tiết thất thường? Có VITA C TAT NEW giúp tôm giảm stress'],
['nb-biobest','Đường ruột tôm cá khỏe với lợi khuẩn NB BIOBEST'],['vh-yucca-c','Giảm khí độc NH3 trong ao với VH-YUCCA C'],['amin-care','Tôm cá ham ăn, mau lớn với AMIN CARE'],
['vh-liver-pro','Gan tụy tôm khỏe, màu gan đẹp với VH-LIVER PRO'],['edta-99','Làm mềm nước, giải độc phèn với EDTA 99'],['vh-canci-milk','Bổ sung canxi, kali giúp tôm cứng vỏ với VH-CANCI MILK']];
const cam=/thuốc|\btrị\b|kháng sinh|diệt|phòng bệnh|cắt tảo|tảo độc|phục hồi/i;
const out=[];
ds.forEach(([slug,tieuDe],i)=>{
  const x=d.find(y=>y.slug===slug); const so=String(i+2).padStart(2,'0');
  let t=x.desc.replace(/Cấp cứu khi/,'Hỗ trợ xử lý nhanh khi').replace(/\n4\. Xem thêm hướng dẫn[^\n]*/,'');
  const cd=t.match(/✅ CÔNG DỤNG\n([\s\S]*?)\n\n/)[1].split('\n').map(s=>s.replace(/^- /,'✔️ '));
  const cach=t.match(/✅ CÁCH DÙNG\n([\s\S]*?)\n\n/)[1].split('\n').map(s=>s.replace(/^\d+\. /,'• '));
  const quy=t.match(/Quy cách: ([^\n]+)/)[1];
  const p=[`${x.desc.split('\n')[0]}. Quy cách: ${quy}. Thương hiệu Thủy Sản Tím.`,'CÔNG DỤNG',...cd,'CÁCH DÙNG',...cach,
    'Chỉ dùng trong nuôi trồng thủy sản.','🎁 Nhập mã TIM15 giảm 15% cho đơn từ 100.000đ.','📞 Nhắn OA hoặc gọi 1900 252 667 để kỹ thuật viên tính liều theo ao.','🌐 thuysantim.com'];
  const bad=[tieuDe,...p].filter(s=>cam.test(s)); if(bad.length) throw new Error(slug+' có từ cấm: '+bad.join(' | '));
  const anh=`bai${so}-${slug}.jpg`;
  execFileSync('python',['-c',`from PIL import Image,ImageFilter
im=Image.open(r'''${x.img}''').convert('RGB'); W,H=1920,1080
bg=im.resize((W,W)).crop((0,(W-H)//2,W,(W+H)//2)).filter(ImageFilter.GaussianBlur(48))
fg=im.resize((H,H),Image.LANCZOS); bg.paste(fg,((W-H)//2,0)); bg.save(r'''${anh}''',quality=92)`]);
  out.push({so:i+2,slug,tieuDe,anh:'E:/CLAUDE CODE/Thuysantim/mxh/zalo-oa-bai/'+anh,doan:p});
});
fs.writeFileSync('bai.json',JSON.stringify(out,null,1)); console.log('ok',out.length);
