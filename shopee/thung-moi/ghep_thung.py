# Ảnh chính hàng sỉ (MUA THÙNG): 3 sản phẩm thật giống nhau đứng chung trên bục, nền Flow theo nhóm. φ.
# python ghep_thung.py [ma ...]  → xuat/<ma>-thung-1200.jpg
import os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
PHI = 1.61803
D = os.path.dirname(os.path.abspath(__file__))
SPT = os.path.join(D, '..', 'spt')
LOGO = 'E:/CLAUDE CODE/Thuysantim/public/brand/logo-tim-4k/png/logo-tim-1024px-nen-trong.png'
FB = 'E:/CLAUDE CODE/gta6/fonts/BeVietnamPro-Bold.ttf'
W = 1200
# ma: (ten hiển thị, quy cách, số lượng, đơn vị, nhóm)
SP = {
  'clear-12h':       ('CLEAR 12H', '227 g / gói', 30, 'GÓI', 'visinh'),
  'vh-yucca-c':      ('VH-YUCCA C', '1 lít / chai', 16, 'CHAI', 'visinh'),
  'ben-copper-500':  ('BEN COPPER 500', '1 lít / chai', 16, 'CHAI', 'nuoc'),
  'edta-99':         ('EDTA 99', '3 kg / gói', 10, 'GÓI', 'nuoc'),
  'vh-canci-milk':   ('VH-CANCI MILK', '1 lít / chai', 16, 'CHAI', 'khoang'),
  'amin-care':       ('AMIN CARE', '1 lít / chai', 16, 'CHAI', 'khoang'),
  'vh-liver-pro':    ('VH-LIVER PRO', '1 lít / chai', 16, 'CHAI', 'gan'),
  'liver-max':       ('LIVER-MAX', '1 lít / chai', 16, 'CHAI', 'gan'),
  'prozym':          ('PROZYM', '500 g / gói', 30, 'GÓI', 'men'),
  'nb-biobest':      ('NB BIOBEST', '500 g / gói', 30, 'GÓI', 'men'),
  'biotic-99':       ('BIOTIC 99', '1 lít / chai', 16, 'CHAI', 'men'),
  'davi-cid-liquid': ('DAVI CID LIQUID', '500 ml / chai', 16, 'CHAI', 'men'),
}
NHOM = {  # màu nhấn + tên nhóm
  'visinh': ((52, 200, 170), 'Vi sinh đáy ao – khí độc'),
  'nuoc':   ((70, 190, 245), 'Xử lý nước – cắt tảo'),
  'khoang': ((255, 205, 90), 'Khoáng – vitamin'),
  'gan':    ((255, 170, 70), 'Gan khỏe'),
  'men':    ((255, 140, 190), 'Men – lợi khuẩn tiêu hóa'),
}
def F(px): return ImageFont.truetype(FB, int(px))

def bong(im, blur, alpha):
    pad = blur * 3
    m = Image.new('L', (im.width + 2 * pad, im.height + 2 * pad), 0)
    m.paste(im.split()[3].point(lambda v: v * alpha // 255), (pad, pad))
    m = m.filter(ImageFilter.GaussianBlur(blur))
    s = Image.new('RGBA', m.size, (15, 0, 30, 255)); s.putalpha(m); return s, pad

def lam(ma):
    ten, qc, sl, dv, nhom = SP[ma]; mau, ten_nhom = NHOM[nhom]
    c = Image.open(os.path.join(D, 'nen', nhom + '.png')).convert('RGBA').resize((W, W), Image.LANCZOS)
    # lớp tối nhẹ phía trên cho chữ
    g = Image.new('L', (1, W))
    for y in range(W): g.putpixel((0, y), int(170 * max(0, 1 - y / (W * 0.382)) ** 1.4))
    top = Image.new('RGBA', (W, W), (30, 5, 55, 255)); top.putalpha(g.resize((W, W))); c.alpha_composite(top)
    im = Image.open(os.path.join(SPT, ma + '.png')).convert('RGBA'); im = im.crop(im.getbbox())
    goi = im.width / im.height > 0.9          # gói (bao) hay chai
    # cụm 3 SP: giữa to & đứng trước, hai bên nhỏ hơn φ^-0.5 và lùi sau
    hc = int(W * (0.43 if goi else 0.47))
    if not goi: hc = min(hc, int(W * 0.20 * im.height / im.width))   # chai bè ngang thì thu nhỏ
    hs = int(hc * 0.86)
    day_c = int(W * 0.835); day_s = int(W * 0.80)
    def rs(h): return im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
    mid, side = rs(hc), rs(hs)
    lech = int(mid.width * (0.62 if goi else 0.78))
    for x, s, day in ((W // 2 - lech, side, day_s), (W // 2 + lech, side, day_s), (W // 2, mid, day_c)):
        sh, pd = bong(s, 14, 150); c.alpha_composite(sh, (x - s.width // 2 + 8 - pd, day - s.height + 12 - pd))
        c.alpha_composite(s, (x - s.width // 2, day - s.height))
    d = ImageDraw.Draw(c)
    # đầu ảnh: logo + tên nhóm
    ls = 68; lg = Image.open(LOGO).convert('RGBA').resize((ls, ls), Image.LANCZOS)
    m0 = 42
    d.ellipse([m0 - 3, m0 - 3, m0 + ls + 3, m0 + ls + 3], fill=(255, 255, 255)); c.alpha_composite(lg, (m0, m0))
    d.text((m0 + ls + 16, m0 + 6), 'THỦY SẢN TÍM', font=F(26), fill=(255, 255, 255))
    d.text((m0 + ls + 16, m0 + 38), ten_nhom, font=F(20), fill=mau)
    # tiêu đề: MUA THÙNG <sl> <dv>
    y = 150; t1 = 'MUA THÙNG '; t2 = f'{sl} {dv}'
    hp = 68; f1 = F(hp)
    w1 = d.textlength(t1, font=f1); w2 = d.textlength(t2, font=f1); x = (W - w1 - w2) / 2
    for dx, t, col in ((0, t1, (255, 255, 255)), (w1, t2, mau)):
        d.text((x + dx + 3, y + 4), t, font=f1, fill=(20, 0, 40)); d.text((x + dx, y), t, font=f1, fill=col)
    y += int(hp * 1.3)
    s2 = f'{ten} · {qc}'; f2 = F(30); d.text(((W - d.textlength(s2, font=f2)) / 2, y), s2, font=f2, fill=(245, 236, 255))
    # huy hiệu tròn số lượng (góc phải trên cụm)
    r = 82; cx, cy = W - 140, 330
    d.ellipse([cx - r - 6, cy - r - 6, cx + r + 6, cy + r + 6], fill=(255, 255, 255))
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(92, 30, 150))
    fn = F(66); tw = d.textlength(str(sl), font=fn); d.text((cx - tw / 2, cy - 52), str(sl), font=fn, fill=(255, 255, 255))
    fs = F(20); s3 = f'{dv.lower()} / thùng'; d.text((cx - d.textlength(s3, font=fs) / 2, cy + 22), s3, font=fs, fill=mau)
    # dải dưới: 2 ý ngắn
    bh = 68; y0 = W - bh - 34
    chips = ['Giá tốt theo thùng', 'Đủ dùng cả vụ']; fc = F(28)
    ws = [d.textlength(t, font=fc) + 68 for t in chips]; gap = 26; x = (W - sum(ws) - gap) / 2
    for t, w in zip(chips, ws):
        d.rounded_rectangle([x, y0, x + w, y0 + bh], radius=bh // 2, fill=(255, 255, 255))
        d.text((x + 34, y0 + (bh - 36) / 2), t, font=fc, fill=(80, 20, 130)); x += w + gap
    os.makedirs(os.path.join(D, 'xuat'), exist_ok=True)
    p = os.path.join(D, 'xuat', f'{ma}-thung-1200.jpg'); c.convert('RGB').save(p, quality=93); return p

if __name__ == '__main__':
    for ma in (sys.argv[1:] or SP): print(lam(ma))
