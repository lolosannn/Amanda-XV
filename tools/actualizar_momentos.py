"""Prepara las fotos de images/momentos/ y regenera js/momentos.js.

- Saca las franjas negras de WhatsApp y lleva cada foto a uno de tres
  formatos (vertical 3:4, horizontal 4:3 o cuadrada), todas con la misma
  altura, para que en las tiras queden parejas sin cortar a nadie.
- La achica a 600 px de alto y la guarda como JPG liviano.
- Escribe la lista en js/momentos.js (en orden alfabético).

Uso (desde la raíz del repo):  python3 tools/actualizar_momentos.py
"""
import json
import os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "images", "momentos")
EXTS = (".jpg", ".jpeg", ".png", ".webp", ".heic")
H = 600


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
    out = os.path.join(DIR, base + ".jpg")
    im = Image.open(path)
    # Las que ya están procesadas no se vuelven a comprimir.
    ready = path == out and im.height == H and im.width in (int(H * 4 / 3), int(H * 3 / 4), H)
    if not ready:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im = trim_bars(im)
        r = im.width / im.height
        w = int(H * 4 / 3) if r > 1.15 else (int(H * 3 / 4) if r < 0.87 else H)
        im = ImageOps.fit(im, (w, H), Image.LANCZOS, centering=(0.5, 0.4))
        im.save(out, quality=80, optimize=True)
        if out != path:
            os.remove(path)
    # Se guarda el tamaño para que la página reserve el lugar antes de que cargue.
    files.append({"src": "images/momentos/" + base + ".jpg", "w": im.width, "h": im.height})

with open(os.path.join(ROOT, "js", "momentos.js"), "w") as f:
    f.write("// Lista generada por tools/actualizar_momentos.py — no editar a mano.\n")
    f.write("const MOMENTOS = " + "[\n" + ",\n".join("  " + json.dumps(f) for f in files) + "\n]" + ";\n")
print(len(files), "fotos")
