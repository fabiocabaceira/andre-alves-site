"""Versao vetorial/ilustrada de um recorte PNG, 100% local (OpenCV + vtracer).
Uso: python3 -I vetorizar.py <recorte.png> <saida.svg> [cores=12] [altura=1100]
"""
import sys, os, tempfile
import numpy as np, cv2, vtracer

src, out = sys.argv[1], sys.argv[2]
K = int(sys.argv[3]) if len(sys.argv) > 3 else 12
H = int(sys.argv[4]) if len(sys.argv) > 4 else 1100

im = cv2.imread(src, cv2.IMREAD_UNCHANGED)            # BGRA
h, w = im.shape[:2]
s = H / h
im = cv2.resize(im, (int(w * s), H), interpolation=cv2.INTER_AREA)
bgr, a = im[:, :, :3].copy(), im[:, :, 3]
for _ in range(2):                                     # alisa pele e tecido, guarda as arestas
    bgr = cv2.bilateralFilter(bgr, 9, 55, 55)
mask = a > 140
pix = bgr[mask].reshape(-1, 3).astype(np.float32)
crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5)
_, lab, cen = cv2.kmeans(pix, K, None, crit, 4, cv2.KMEANS_PP_CENTERS)
q = np.zeros_like(bgr)
q[mask] = cen[lab.flatten()].astype(np.uint8)
q = cv2.medianBlur(q, 5)
alpha = np.where(mask, 255, 0).astype(np.uint8)
alpha = cv2.morphologyEx(alpha, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
q[alpha == 0] = 0
rgba = np.dstack([q, alpha])
tmp = os.path.join(tempfile.mkdtemp(), "q.png")
cv2.imwrite(tmp, rgba)
cv2.imwrite(out.replace(".svg", "-plano.png"), rgba) if os.environ.get("GUARDAR_PLANO") else None
# nota: este vtracer (0.6.15) rebenta com argumentos por nome no Python 3.14; vao por posicao
# (colormode, hierarchical, mode, filter_speckle, color_precision, layer_difference,
#  corner_threshold, length_threshold, max_iterations, splice_threshold, path_precision)
vtracer.convert_image_to_svg_py(tmp, out, "color", "stacked", "spline", 8, 7, 12, 60, 4.0, 10, 45, 2)
svg = open(out).read()
print(os.path.basename(out), f"{len(svg)//1024} KB", svg.count("<path"), "paths")
