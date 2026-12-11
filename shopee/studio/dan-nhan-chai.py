# Dán nhãn quấn concept E thật lên thân chai mẫu (shopee/spt/biotic-99.png) -> chai mới tách nền.
# python shopee/studio/dan-nhan-chai.py <slug> <ra.png>  (mặt trước nhãn = 0.239–0.62 bề ngang nhãn phẳng)
import sys, numpy as np
from PIL import Image
slug, ra = sys.argv[1], sys.argv[2]
mau = Image.open('shopee/spt/biotic-99.png').convert('RGBA')
B = np.asarray(mau).astype(float)
nh = np.asarray(Image.open(f'nhan/out/{slug}-concept-e.png').convert('RGB')).astype(float)
X0, X1, Y0, Y1 = 118, 440, 243, 806           # vùng nhãn trên chai mẫu
F0, F1, P0, P1 = 140, 442, 0.239, 0.62         # mốc ghép: vạch chia mặt trước
lum = B[..., :3].mean(2)
cols = []
for x in range(X0, X1):                         # độ sáng theo cột (mặt cong) từ vùng trắng của chai
    c = lum[Y0:Y1, x]; c = c[c > np.percentile(c, 70)]
    cols.append(np.median(c) if len(c) else 200)
shade = np.array(cols) / np.percentile(cols, 90)
h, w = nh.shape[:2]
ys = np.clip(((np.arange(Y0, Y1) - Y0) / (Y1 - Y0) * h).astype(int), 0, h - 1)
for i, x in enumerate(range(X0, X1)):
    fx = int(np.clip((P0 + (x - F0) / (F1 - F0) * (P1 - P0)) * w, 0, w - 1))
    B[Y0:Y1, x, :3] = nh[ys, fx] * min(shade[i], 1.03)
Image.fromarray(B.clip(0, 255).astype('uint8'), 'RGBA').save(ra)
print('ok', ra)
