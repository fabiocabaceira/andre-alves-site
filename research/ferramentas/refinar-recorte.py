"""refinar.py orig.jpg mascara.png saida.png y_max
Recorte limpo: alfa apertado (erosão 1 px a 45 % + smoothstep 0,12..0,88), feather fino,
descontaminação F=(C-(1-a)B)/a com B = fundo estimado à volta, e cor do interior nas franjas finas."""
import sys, numpy as np, cv2
from PIL import Image
o, m, out, ymax = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
C = np.asarray(Image.open(o).convert('RGB')).astype(np.float32) / 255
A = np.asarray(Image.open(m).convert('RGBA'))[..., 3].astype(np.float32) / 255
C, A = C[:ymax], A[:ymax]
# fundo estimado: convolução normalizada só com pixels de fundo
bg = (A < 0.02).astype(np.float32)
k = (0, 0); s = 22
num = cv2.GaussianBlur(C * bg[..., None], k, s); den = cv2.GaussianBlur(bg, k, s)[..., None]
B = num / np.maximum(den, 1e-4)
for _ in range(4):  # alarga para dentro da pessoa
    s *= 2; num = cv2.GaussianBlur(C * bg[..., None], k, s); den2 = cv2.GaussianBlur(bg, k, s)[..., None]
    B = np.where(den < 1e-3, num / np.maximum(den2, 1e-5), B); den = np.maximum(den, den2)
# aperto do alfa
er = cv2.erode(A, np.ones((3, 3), np.uint8))
import os
EM = float(os.environ.get("EM", "0.45")); L0 = float(os.environ.get("L0", "0.12")); L1 = float(os.environ.get("L1", "0.88"))
a = (1 - EM) * A + EM * er
t = np.clip((a - L0) / (L1 - L0), 0, 1); a = t * t * (3 - 2 * t)
a = cv2.GaussianBlur(a, (0, 0), 0.6)
a[a < 0.01] = 0
# descontaminação
Ae = np.maximum(A, 0.08)[..., None]
F = np.clip((C - (1 - Ae) * B) / Ae, 0, 1)
# cor do interior (alfa ~1) arrastada para a franja
inn = (A > 0.97).astype(np.float32)
ni = cv2.GaussianBlur(C * inn[..., None], (0, 0), 3); di = cv2.GaussianBlur(inn, (0, 0), 3)[..., None]
I = ni / np.maximum(di, 1e-4)
w = np.clip((A - 0.45) / 0.5, 0, 1)[..., None]  # alfa baixo: confia mais no interior
Fe = np.where(di > 0.02, w * F + (1 - w) * I, F)
edge = ((A > 0.005) & (A < 0.985))[..., None]
F = np.where(edge, Fe, C)
rgba = np.dstack([F, a])
ys, xs = np.where(a > 0.02)
x0, x1, y0 = max(0, xs.min() - 4), min(a.shape[1], xs.max() + 5), max(0, ys.min() - 4)
rgba = rgba[y0:, x0:x1]
Image.fromarray((rgba * 255 + 0.5).astype(np.uint8), 'RGBA').save(out)
semi = ((a > 0.02) & (a < 0.98)).sum()
print('ok', rgba.shape, 'semi', int(semi))
