# Cảnh combo: bao MIX 79 (nền) + túi CLEAR 12H tách từ cảnh túi + 2 chai (shopee/spt) đứng trên bục.
# python shopee/studio/combo.py <ra.png>
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw

D = 'shopee/studio'
base = Image.open(f'{D}/canh/mix-79.png').convert('RGBA')
W = base.width  # 2048

def tach_tui(path, box):
    """Tách túi bạc khỏi nền tím nhạt: điểm trung tính (bạc/trắng/nhãn) trong khung thân túi."""
    im = Image.open(path).convert('RGB')
    x0, y0, x1, y1 = box
    a = np.asarray(im).astype(int)[y0:y1, x0:x1]
    sat = a.max(2) - a.min(2)
    lav = (sat >= 11) & (sat <= 30) & (a[..., 2] > a[..., 1] + 8) & (a.mean(2) > 175)
    m = Image.fromarray((~lav * 255).astype('uint8'))
    m = m.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.crop(box).convert('RGBA'); out.putalpha(m)
    return out

def bong(img, cx, by, w, h, a=110):
    s = Image.new('L', img.size, 0); d = ImageDraw.Draw(s)
    d.ellipse((cx - w / 2, by - h / 2, cx + w / 2, by + h / 2), fill=a)
    s = s.filter(ImageFilter.GaussianBlur(h * 0.6))
    dark = Image.new('RGBA', img.size, (70, 50, 90, 0)); dark.putalpha(s)
    return Image.alpha_composite(img, dark)

def dat(img, obj, cx, by, h):
    k = h / obj.height
    o = obj.resize((round(obj.width * k), round(h)), Image.LANCZOS)
    img = bong(img, cx, by - 6, o.width * 0.92, o.width * 0.12)
    img.alpha_composite(o, (round(cx - o.width / 2), round(by - o.height)))
    return img

# túi CLEAR 12H: khung thân túi (2048) ở cảnh túi zip, đáy túi y≈1600
tui = tach_tui(f'{D}/canh/clear-12h.png', (330, 530, 1012, 1598))
yuc = Image.open(f'{D}/../spt/vh-yucca-c.png').convert('RGBA')
liv = Image.open(f'{D}/../spt/vh-liver-pro.png').convert('RGBA')
yuc = yuc.crop(yuc.getbbox()); liv = liv.crop(liv.getbbox())

img = base
img = dat(img, yuc, 330, 1740, 680)   # chai trái, chừa tên MIX 79 trên bao
img = dat(img, liv, 1075, 1750, 680)  # chai phải
img = dat(img, tui, 700, 1772, 520)   # túi giữa, thấp hơn tên bao
img.convert('RGB').save(sys.argv[1])
print('ok', sys.argv[1])
