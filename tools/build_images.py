"""Build web images from source-photos (originals are never modified).
Usage: python3 -I tools/build_images.py
Outputs site/assets/img/pNN.webp (<=2000px) and pNN-t.webp (<=900px)."""
from pathlib import Path
from PIL import Image, ImageFilter, ImageDraw, ImageOps
ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT/"source-photos", ROOT/"site/assets/img"
SKIP = {2, 4}  # smoothed duplicates of 01
# privacy blur of background strangers: {photo: [(l,t,r,b) in native px]}
BLUR = {8: [(935, 495, 1045, 650)], 25: [(380, 1800, 620, 2330)]}
def blur(im, box):
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).ellipse(box, fill=255)
    m = m.filter(ImageFilter.GaussianBlur(10))
    b = im.crop((box[0]-40, box[1]-40, box[2]+40, box[3]+40)).filter(ImageFilter.GaussianBlur(22))
    layer = im.copy(); layer.paste(b, (box[0]-40, box[1]-40))
    return Image.composite(layer, im, m)
OUT.mkdir(parents=True, exist_ok=True)
for n in range(1, 26):
    if n in SKIP: continue
    im = ImageOps.exif_transpose(Image.open(SRC/f"{n:02d}.jpg")).convert("RGB")
    for b in BLUR.get(n, []): im = blur(im, b)
    for suf, mx, q in (("", 2000, 82), ("-t", 900, 78)):
        c = im.copy(); c.thumbnail((mx, mx), Image.LANCZOS)
        c.save(OUT/f"p{n:02d}{suf}.webp", "WEBP", quality=q, method=6)
    print(n, im.size)
