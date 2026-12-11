# Cảnh chai: nền bục trống Flow (2048, nen/q3.png) + chai thật tách nền (shopee/spt/<slug>.png).
# python shopee/studio/chai.py <slug> <ra.png>
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
D = 'shopee/studio'
slug, ra = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(f'{D}/nen/q3.png').convert('RGB')).astype(float)
x, y, r = 1700, 1700, 92  # xoá dấu ✦ Flow: chép mảng nền phía trên, mặt nạ tròn mềm
patch = a[y - 4 * r:y - 2 * r, x - r:x + r].copy()
yy, xx = np.mgrid[-r:r, -r:r]
m = np.clip((1 - np.sqrt(xx ** 2 + yy ** 2) / r) * 2.6, 0, 1)[..., None]
ring = a[y - r:y + r, x - r:x + r][m[..., 0] == 0]
patch += ring.mean(0) - patch.mean((0, 1))
a[y - r:y + r, x - r:x + r] = a[y - r:y + r, x - r:x + r] * (1 - m) + patch * m
img = Image.fromarray(a.clip(0, 255).astype('uint8')).convert('RGBA')
import os
src = f'{D}/../spt/{slug}-moi.png' if os.path.exists(f'{D}/../spt/{slug}-moi.png') else f'{D}/../spt/{slug}.png'  # -moi = chai dán nhãn thật mới
o = Image.open(src).convert('RGBA'); o = o.crop(o.getbbox())
H = 1040 if len(sys.argv) < 4 else int(sys.argv[3])  # chai cao ≈ 0,508 khung, cân với túi bộ trước
o = o.resize((round(o.width * H / o.height), H), Image.LANCZOS)
cx, by = 647, 1652  # chạm mặt bục, hơi trước tâm
s = Image.new('L', img.size, 0)
ImageDraw.Draw(s).ellipse((cx - o.width * 0.5, by - 30, cx + o.width * 0.5, by + 34), fill=120)
s = s.filter(ImageFilter.GaussianBlur(26))
dark = Image.new('RGBA', img.size, (70, 50, 90, 0)); dark.putalpha(s)
img = Image.alpha_composite(img, dark)
img.alpha_composite(o, (round(cx - o.width / 2), by - H))
img.convert('RGB').save(ra); print('ok', ra)
