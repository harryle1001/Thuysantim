# Ghép decal/nhãn thật lên cảnh studio Flow (1024) -> cảnh 2048 không chữ.
# python ghep.py <nen.png> <decal.png> <x0> <y0> <x1> <y1> <ra.png> [wm_x wm_y wm_r] [tx0 ty0 tx1 ty1]
# tx..: khung thân túi (1024) để làm phẳng nếp nhăn, cho túi trông phồng đầy.
# (x0..y1) = khung dán decal theo toạ độ ảnh nền 1024.
import sys, numpy as np
from PIL import Image, ImageFilter

nen, decal, x0, y0, x1, y1, ra = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7]), sys.argv[7]
wm = list(map(int, sys.argv[8:11])) if len(sys.argv) > 10 else None
tui = [int(v) * 2 for v in sys.argv[11:15]] if len(sys.argv) > 14 else None
S = 2
bg = Image.open(nen).convert('RGB')
if wm:  # xoá dấu ✦ của Flow: chép mảng nền phía trên đè lên, mặt nạ mờ
    x, y, r = wm
    a = np.asarray(bg).astype(float)
    patch = a[y - 4 * r:y - 2 * r, x - r:x + r].copy()  # mảng nền phía trên
    yy, xx = np.mgrid[-r:r, -r:r]
    m = np.clip((1 - np.sqrt(xx ** 2 + yy ** 2) / r) * 2.6, 0, 1)[..., None]
    ring = a[y - r:y + r, x - r:x + r][m[..., 0] == 0]
    patch += ring.mean(0) - patch.mean((0, 1))  # cân độ sáng với nền quanh
    a[y - r:y + r, x - r:x + r] = a[y - r:y + r, x - r:x + r] * (1 - m) + patch * m
    bg = Image.fromarray(a.clip(0, 255).astype('uint8'))
bg = bg.resize((bg.width * S, bg.height * S), Image.LANCZOS)
x0, y0, x1, y1 = x0 * S, y0 * S, x1 * S, y1 * S
w, h = x1 - x0, y1 - y0
d = Image.open(decal).convert('RGB').resize((w, h), Image.LANCZOS)
B = np.asarray(bg).astype(float)
if tui:  # làm phồng: bớt 78% nếp nhăn tần số cao trên giấy bạc, thêm khối sáng giữa thân
    tx0, ty0, tx1, ty1 = tui
    R = B[ty0:ty1, tx0:tx1]
    sat = R.max(2) - R.min(2)
    m = ((sat < 11) & (R.mean(2) > 60)).astype('uint8') * 255
    m = Image.fromarray(m).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(6))
    m = np.asarray(m).astype(float)[..., None] / 255
    lo = np.asarray(Image.fromarray(R.astype('uint8')).filter(ImageFilter.GaussianBlur(26))).astype(float)
    sm = lo + (R - lo) * 0.22
    hh, ww = R.shape[:2]
    xx = np.linspace(-1, 1, ww)[None, :, None]
    sm = sm * (0.93 + 0.1 * np.cos(xx * 1.4 + 0.25))  # mặt cong như túi căng
    B[ty0:ty1, tx0:tx1] = R * (1 - m) + sm * m
reg = B[y0:y1, x0:x1]
lum = reg.mean(2)
white = (reg.min(2) > 205) & ((reg.max(2) - reg.min(2)) < 20)
ref = np.percentile(lum[white], 92) if white.any() else 245
shade = np.where(white, lum / ref, 0.96)
shade = np.asarray(Image.fromarray((shade.clip(0, 1.2) * 200).astype('uint8')).filter(ImageFilter.GaussianBlur(48))).astype(float) / 200
shade = shade.clip(0.9, 1.02)[..., None]  # nhãn phẳng: chỉ giữ ánh sáng rộng
D = np.asarray(d).astype(float) * shade
# viền mềm 1.5 px + bóng nhẹ mép
alpha = np.ones((h, w))
for k in range(2):
    alpha[k, :] = alpha[-1 - k, :] = alpha[:, k] = alpha[:, -1 - k] = 0.5 + 0.25 * k
B[y0:y1, x0:x1] = reg * (1 - alpha[..., None]) + D * alpha[..., None]
Image.fromarray(B.clip(0, 255).astype('uint8')).save(ra)
print('ok', ra)
