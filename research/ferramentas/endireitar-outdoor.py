#!/usr/bin/env python3
"""
Endireita o painel do outdoor de Turquel (IG DSpaNFXgpII) a partir dos 4 cantos, sem IA (30/11/2026).

    python3 research/ferramentas/endireitar-outdoor.py

Os cantos foram medidos à mão na foto de 1440 px (ampliada 4x com grelha). O warpPerspective do OpenCV
devolve um retângulo 4:3; depois apara-se a borda para dentro (ilhós, cordas e as luzinhas de Natal da moldura)
e cortam-se os cantos ligeiramente arredondados no site, por CSS. Saída: research/fotos/editadas/outdoor-turquel-painel.jpg
"""
import cv2
import numpy as np
from pathlib import Path

R = Path(__file__).resolve().parents[1]
SRC = R / 'dados/imagens-texto/093_outdoor-1_DSpaNFXgpII.jpg'
OUT = R / 'fotos/editadas/outdoor-turquel-painel.jpg'

# cantos do painel (x, y) em px da foto original: sup. esq., sup. dir., inf. dir., inf. esq.
CANTOS = np.float32([[151, 305], [1161, 301], [1182, 1055], [163, 1091]])
W, H = 1040, 780  # 4:3, a resolução nativa do painel na foto (sem ampliar)
APARA = 0.016  # fração aparada em cada lado: tira cordas, ilhós e luzes da borda

im = cv2.imread(str(SRC))
M = cv2.getPerspectiveTransform(CANTOS, np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
painel = cv2.warpPerspective(im, M, (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REPLICATE)
dx, dy = round(W * APARA), round(H * APARA)
painel = painel[dy + 6:H - dy, dx:W - dx]  # +6 px em cima: as pontas dos ilhós
# a foto foi tirada ao fim da tarde e o painel ficou baço: estica-se cada canal entre os percentis 0,5 e 99,5
# (níveis automáticos, sem IA) para o azul, o vermelho e o branco voltarem a ser os do outdoor
f = painel.astype(np.float32)
for c in range(3):
    lo, hi = np.percentile(f[..., c], (0.5, 99.5))
    f[..., c] = (f[..., c] - lo) * (255.0 / max(hi - lo, 1))
painel = np.clip(f, 0, 255).astype(np.uint8)
OUT.parent.mkdir(parents=True, exist_ok=True)
cv2.imwrite(str(OUT), painel, [cv2.IMWRITE_JPEG_QUALITY, 95])
print(OUT, painel.shape[1], 'x', painel.shape[0])
