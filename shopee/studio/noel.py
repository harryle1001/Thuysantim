"""Ảnh nền Giáng sinh cho sàn: dán ảnh SP thật (spt/<slug>.png, mặt trước) lên bục tuyết của nền Flow N1-a.
Chạy: python -I noel.py <slug> <ra.jpg> [nen.jpg]
Số đo theo φ: SP cao 0.618 khung, đáy SP đặt trên mặt bục."""
import sys
from PIL import Image, ImageFilter, ImageDraw

PHI = 1.61803
S = 1200
slug, out = sys.argv[1], sys.argv[2]
nen = sys.argv[3] if len(sys.argv) > 3 else r'E:\CLAUDE CODE\flow-ref\le-noel-tet\sach\N1-a.png'
bg = Image.open(nen).convert('RGB')
w, h = bg.size
# khung vuông lấy bục làm tâm (bục ở ~28% chiều ngang ảnh 16:9)
cx = int(w * 0.2815)
x0 = max(0, min(w - h, cx - h // 2))
bg = bg.crop((x0, 0, x0 + h, h)).resize((S, S), Image.LANCZOS)
k = S / h
top_y = int(475 * h / 756 * k)          # mặt bục
pod_cx = int((cx - x0) * k)

sp = Image.open(rf'E:\CLAUDE CODE\Thuysantim\shopee\spt\{slug}.png').convert('RGBA')
sp = sp.crop(sp.getbbox())
ph = int(S / PHI * 0.95)
pw = int(sp.width * ph / sp.height)
if pw > S * 0.6:
    pw = int(S * 0.6); ph = int(sp.height * pw / sp.width)
sp = sp.resize((pw, ph), Image.LANCZOS)
px, py = pod_cx - pw // 2, top_y - ph + int(ph * 0.03)

# bóng đổ mềm trên mặt bục
sh = Image.new('L', (S, S), 0)
d = ImageDraw.Draw(sh)
d.ellipse((pod_cx - pw * 0.55, top_y - 16, pod_cx + pw * 0.55, top_y + 26), fill=150)
sh = sh.filter(ImageFilter.GaussianBlur(16))
bg.paste(Image.new('RGB', (S, S), (60, 45, 40)), (0, 0), sh)
bg.paste(sp, (px, py), sp)
bg.save(out, quality=92)
print(out, bg.size, (px, py, pw, ph))
