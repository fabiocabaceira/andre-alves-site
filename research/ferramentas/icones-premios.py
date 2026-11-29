"""Tira os símbolos dos prémios RE/MAX das artes do Instagram do André (branco sobre foto) e vetoriza com potrace.
Uso: python3 -I icones_premios.py <pasta_originais> <pasta_saida>"""
import sys, os, subprocess, numpy as np, cv2
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
# nome: (ficheiro, caixa x0,y0,x1,y1, branco mínimo, saturação máxima)
P = {
  'executive': ('045_premio-executive-75mil-arte_DZVKlZuiXjg.jpg', (196, 940, 446, 1057), 190, 55),
  'presidente': ('045_premio-executive-75mil-arte_DZVKlZuiXjg.jpg', (272, 1104, 366, 1192), 205, 45),
  'estrela': ('045_premio-executive-75mil-arte_DZVKlZuiXjg.jpg', (236, 1242, 400, 1281), 205, 45),
  'cem': ('036_premio-100mil-comissoes-arte_Da54cYLi3zP.jpg', (440, 1280, 1010, 1486), 200, 45),
  'golden': ('141_premio-golden-club-2025-arte_DMSVKq1CAXG.jpg', (812, 150, 1018, 532), 200, 60),
}
only = sys.argv[3:] or list(P)
for n in only:
    f, (x0, y0, x1, y1), thr, sat = P[n]
    im = np.asarray(Image.open(os.path.join(src, f)).convert('RGB').crop((x0, y0, x1, y1))).astype(np.float32)
    k = 8
    im = cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)
    mn, mx = im.min(2), im.max(2)
    m = ((mn > thr) & ((mx - mn) < sat)).astype(np.uint8) * 255
    m = cv2.GaussianBlur(m, (0, 0), k * 0.6); m = (m > 127).astype(np.uint8)
    # tira pedaços soltos pequenos
    nlab, lab, st, _ = cv2.connectedComponentsWithStats(m)
    keep = np.zeros_like(m)
    for i in range(1, nlab):
        if st[i, cv2.CC_STAT_AREA] > (k * k * 12): keep[lab == i] = 1
    pbm = os.path.join(out, n + '.pbm')
    Image.fromarray(((1 - keep) * 255).astype(np.uint8)).convert('1').save(pbm)
    subprocess.run(['potrace', '-s', '--turdsize', '40', '--alphamax', '1.1', '--opttolerance', '0.3', '--flat', '--tight', '-o', os.path.join(out, n + '.svg'), pbm], check=True)
    os.remove(pbm)
    print(n, keep.sum())
