"""Versao vetorial em tons de azul RE/MAX (estilo cartaz), 100% local.
Uso: python3 -I vetorizar_duotone.py <recorte.png> <saida.svg> [altura=1100]
"""
import sys, os, tempfile
import numpy as np, cv2, vtracer
src, out = sys.argv[1], sys.argv[2]
H = int(sys.argv[3]) if len(sys.argv) > 3 else 1100
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
h, w = im.shape[:2]; im = cv2.resize(im, (int(w * H / h), H), interpolation=cv2.INTER_AREA)
bgr, a = im[:, :, :3], im[:, :, 3]
g = cv2.cvtColor(cv2.bilateralFilter(bgr, 9, 60, 60), cv2.COLOR_BGR2GRAY)
g = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply(g)
# 5 tons: azul-noite, azul RE/MAX, azul medio, azul claro, branco (BGR)
pal = np.array([[58, 26, 10], [165, 61, 0], [214, 128, 58], [240, 205, 160], [255, 255, 255]], np.uint8)
edges = [0, 55, 100, 150, 205, 256]
idx = np.digitize(g, edges[1:-1])
q = pal[idx]
q = cv2.medianBlur(q, 5)
mask = (a > 140).astype(np.uint8) * 255
mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
q[mask == 0] = 0
tmp = os.path.join(tempfile.mkdtemp(), "d.png"); cv2.imwrite(tmp, np.dstack([q, mask]))
# argumentos por posicao (bug do vtracer 0.6.15 com Python 3.14)
vtracer.convert_image_to_svg_py(tmp, out, "color", "stacked", "spline", 10, 6, 16, 60, 4.0, 10, 45, 2)
s = open(out).read(); print(os.path.basename(out), f"{len(s)//1024} KB", s.count("<path"), "paths")
