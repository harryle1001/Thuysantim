# Copy product cutouts and write their alpha bounding box; make a check sheet on dark green.
import json, sys, shutil
from PIL import Image
slugs = sys.argv[1:]
tiles = []
for s in slugs:
    src = f"cut/{s}-cut.png"
    im = Image.open(src).convert("RGBA")
    a = im.split()[3].point(lambda v: 255 if v > 24 else 0)
    x0, y0, x1, y1 = a.getbbox()
    im.save(f"clips/{s}/sp-cut.png")
    json.dump({"w": im.width, "h": im.height, "x0": x0, "y0": y0, "x1": x1, "y1": y1}, open(f"clips/{s}/sp-box.json", "w"))
    bg = Image.new("RGBA", im.size, (29, 77, 58, 255)); bg.alpha_composite(im)
    t = bg.crop((x0, y0, x1, y1)).convert("RGB"); t.thumbnail((300, 420)); tiles.append(t)
    print(s, im.size, (x0, y0, x1, y1))
W = Image.new("RGB", (300 * 7, 420 * 2), (20, 20, 20))
for i, t in enumerate(tiles): W.paste(t, ((i % 7) * 300, (i // 7) * 420))
W.save("check-sp.jpg")
# zoom sheet: bottom 22% of each product at larger size
Z = Image.new("RGB", (330 * 7, 200 * 2), (20, 20, 20))
for i, s in enumerate(slugs):
    im = Image.open(f"clips/{s}/sp-cut.png").convert("RGBA")
    x0, y0, x1, y1 = im.split()[3].point(lambda v: 255 if v > 24 else 0).getbbox()
    bg = Image.new("RGBA", im.size, (29, 77, 58, 255)); bg.alpha_composite(im)
    h = y1 - y0; c = bg.crop((x0 - 10, y1 - int(h * 0.22), x1 + 10, min(im.height, y1 + 15))).convert("RGB"); c.thumbnail((330, 200))
    Z.paste(c, ((i % 7) * 330, (i // 7) * 200))
Z.save("check-sp-day.jpg")
