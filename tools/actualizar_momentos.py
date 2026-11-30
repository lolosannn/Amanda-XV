"""Prepara las fotos de images/momentos/ y regenera js/momentos.js.

- Recorta cada foto a 3:4 (vertical) para que todas queden del mismo
  tamaño en las tiras, sacando antes las franjas negras de WhatsApp.
- La achica a 900 px de alto y la guarda como JPG liviano.
- Escribe la lista en js/momentos.js (en orden alfabético).

Uso (desde la raíz del repo):  python3 tools/actualizar_momentos.py
"""
import json
import os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "images", "momentos")
EXTS = (".jpg", ".jpeg", ".png", ".webp", ".heic")
W, H = 675, 900


def trim_bars(im):
    g = im.convert("L")
    w, h = g.size
    px = g.load()

    def dark(y):
        return max(px[x, y] for x in range(0, w, 3)) <= 24

    t, b = 0, h - 1
    while t < h - 1 and dark(t):
        t += 1
    while b > t and dark(b):
        b -= 1
    return im.crop((0, t, w, b + 1)) if b - t > h * 0.3 else im


files = []
for name in sorted(os.listdir(DIR)):
    path = os.path.join(DIR, name)
    base, ext = os.path.splitext(name)
    if ext.lower() not in EXTS:
        continue
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    im = trim_bars(im)
    im = ImageOps.fit(im, (W, H), Image.LANCZOS, centering=(0.5, 0.35))
    out = os.path.join(DIR, base + ".jpg")
    im.save(out, quality=84, optimize=True)
    if out != path:
        os.remove(path)
    files.append("images/momentos/" + base + ".jpg")

with open(os.path.join(ROOT, "js", "momentos.js"), "w") as f:
    f.write("// Lista generada por tools/actualizar_momentos.py — no editar a mano.\n")
    f.write("const MOMENTOS = " + json.dumps(files, indent=2, ensure_ascii=False) + ";\n")
print(len(files), "fotos")
