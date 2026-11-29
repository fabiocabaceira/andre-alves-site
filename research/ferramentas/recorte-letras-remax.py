"""Recorte do André com as letras RE/MAX (sobre v4, 29/11/2026), sem custo e sem IA paga.
1. swiftc instancias-vision.swift -o inst && ./inst <foto 177> <pasta>  -> mask-1.png (o André, Apple Vision)
2. python3 recorte-letras-remax.py (nessa pasta): as letras são polígonos traçados à mão em coordenadas da foto
   original de 1440x1800 (furos do R e do E tirados), unidos à máscara do André; tira o homem e o X atrás do ombro.
3. refinar-recorte.py <foto> mask177.png saida.png 738  (alfa limpo, sem auréola, corte a direito aos 738 px).
"""
import cv2, numpy as np, sys
src='/Users/tomasferreira/Desktop/Imogrow/andre-alves-site/research/fotos/originais/177_retrato-letras-remax-bracos-cruzados_DI3IL38Co66.jpg'
im=cv2.imread(src); H,W=im.shape[:2]
S=4
R=[(80,290),(152,277),(350,290),(375,298),(400,310),(418,324),(435,345),(447,375),(453,410),(455,445),(452,480),(445,510),(437,535),(422,560),(405,580),(396,597),(487,745),(495,800),(120,800),(112,680),(105,600),(100,525),(90,450)]
Rh1=[(262,392),(300,392),(308,402),(316,418),(320,438),(320,460),(318,480),(310,500),(298,515),(280,528),(262,530)]
Rh2=[(278,632),(318,632),(336,760),(280,760)]
E=[(426,306),(500,298),(697,310),(697,388),(572,387),(572,487),(683,475),(683,550),(572,560),(572,660),(655,650),(655,722),(500,745),(440,748)]
G=[(437,545),(440,669),(398,598),(405,582),(425,562)]
M=[(714,328),(776,322),(845,323),(856,332),(868,323),(1048,323),(1040,400),(1020,450),(1000,465),(930,500),(905,540),(900,652),(877,652),(875,560),(852,560),(852,690),(800,690),(750,682),(735,702),(625,720),(620,719)]
def poly(ps):
  m=np.zeros((H*S,W*S),np.uint8)
  cv2.fillPoly(m,[np.array([(x*S,y*S) for x,y in ps],np.int32)],255)
  return m
L=np.maximum(np.maximum(poly(R),poly(E)),poly(M))
for h in (Rh1,Rh2,G): L[poly(h)>0]=0
L=cv2.resize(L,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
andre=cv2.imread('mask-1.png',0); andre=cv2.resize(andre,(W,H),interpolation=cv2.INTER_LINEAR).astype(np.float32)/255
a=np.maximum(L,andre)
np.save('alpha.npy',a)
ys,xs=np.where(andre>0.5); print('andre bbox',xs.min(),ys.min(),xs.max(),ys.max())
cut=[(1178,280),(1320,280),(1320,505),(1270,505),(1250,490),(1200,468),(1160,446),(1151,434),(1143,425),(1146,412),(1151,400),(1157,385),(1160,368),(1167,340)]
k=poly(cut); k=cv2.resize(k,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)/255
a=a*(1-k); np.save('alpha.npy',a)
