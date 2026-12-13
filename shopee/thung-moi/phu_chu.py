# Phủ chữ lên ảnh Flow (3 SP thật + nền concept): logo, MUA THÙNG N, tên, huy hiệu.
import sys, os
from PIL import Image, ImageDraw, ImageFilter
from ghep_thung import SP, F, LOGO, D
MAU = {'visinh': (0, 150, 140), 'nuoc': (20, 110, 210), 'khoang': (196, 140, 20), 'gan': (226, 110, 20), 'men': (214, 60, 140)}
TEN_NHOM = {'visinh': 'VI SINH XỬ LÝ AO', 'nuoc': 'XỬ LÝ NƯỚC', 'khoang': 'KHOÁNG - VITAMIN', 'gan': 'BỔ GAN', 'men': 'MEN - ĐƯỜNG RUỘT'}
TIM = (70, 16, 120)
def lam(ma, anh):
    ten, qc, sl, dv, nhom = SP[ma][:5]
    W = 1200; src = Image.open(anh).convert('RGBA'); S = src.width; k = {'vh-liver-pro': 0.97, 'liver-max': 0.97, 'prozym': 0.95, 'nb-biobest': 0.95, 'davi-cid-liquid': 0.95}.get(ma, 0.88); cw = int(S * k)
    x0 = (S - cw) // 2; y0 = S - cw
    c = src.crop((x0, y0, x0 + cw, y0 + cw)).resize((W, W), Image.LANCZOS)
    # màn sáng mờ phía trên để chữ dễ đọc
    g = Image.new('L', (1, W)); [g.putpixel((0, y), int(150 * max(0, 1 - y / 380))) for y in range(W)]
    c.alpha_composite(Image.merge('RGBA', [Image.new('L', (W, W), 255)] * 3 + [g.resize((W, W))]))
    d = ImageDraw.Draw(c); mau = MAU[nhom]
    ls = 68; m0 = 42; lg = Image.open(LOGO).convert('RGBA').resize((ls, ls), Image.LANCZOS)
    d.ellipse([m0 - 3, m0 - 3, m0 + ls + 3, m0 + ls + 3], fill=(255, 255, 255)); c.alpha_composite(lg, (m0, m0))
    d.text((m0 + ls + 16, m0 + 6), 'THỦY SẢN TÍM', font=F(26), fill=TIM)
    d.text((m0 + ls + 16, m0 + 38), TEN_NHOM[nhom], font=F(20), fill=mau)
    y = 96; t1 = 'MUA THÙNG '; t2 = f'{sl} {dv}'; f1 = F(60)
    w1 = d.textlength(t1, font=f1); w2 = d.textlength(t2, font=f1); x = (W - w1 - w2) / 2
    d.text((x, y), t1, font=f1, fill=TIM); d.text((x + w1, y), t2, font=f1, fill=mau)
    s2 = f'{ten} · {qc}'; f2 = F(28); d.text(((W - d.textlength(s2, font=f2)) / 2, y + 74), s2, font=f2, fill=TIM)
    r = 74; cx, cy = W - 120, 110
    d.ellipse([cx - r - 6, cy - r - 6, cx + r + 6, cy + r + 6], fill=(255, 255, 255)); d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=TIM)
    fn = F(60); tw = d.textlength(str(sl), font=fn); d.text((cx - tw / 2, cy - 48), str(sl), font=fn, fill=(255, 255, 255))
    fs = F(18); s3 = f'{dv.lower()} / thùng'; d.text((cx - d.textlength(s3, font=fs) / 2, cy + 18), s3, font=fs, fill=(255, 220, 240))
    os.makedirs(os.path.join(D, 'xuat-flow'), exist_ok=True)
    p = os.path.join(D, 'xuat-flow', f'{ma}-thung-1200.jpg'); c.convert('RGB').save(p, quality=93); return p
if __name__ == '__main__': print(lam(sys.argv[1], sys.argv[2]))
