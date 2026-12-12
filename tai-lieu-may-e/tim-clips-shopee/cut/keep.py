# Keep only the largest connected opaque region (removes slivers of the back bottle).
import sys, numpy as np
from PIL import Image
from scipy import ndimage
for f in sys.argv[1:]:
    im = Image.open(f).convert("RGBA"); a = np.array(im)
    lab, n = ndimage.label(a[..., 3] > 24)
    if n > 1:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); keep = 1 + int(np.argmax(sizes))
        a[..., 3][(lab != keep) & (lab > 0)] = 0
        a[..., 3] = (a[..., 3] * ndimage.binary_dilation(lab == keep, iterations=3)).astype(np.uint8)
    Image.fromarray(a).save(f); print(f, n)
