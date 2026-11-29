/**
 * Hero v2 (29/11/2026): post Dcn2JcmiAQ5 (estúdio, fato escuro, sofá branco). Tira a frase da arte que
 * está por cima da cabeça pintando a parede com a cor da própria parede logo abaixo (coluna a coluna,
 * com gradiente suave), e alarga a parede para a esquerda para o enquadramento largo do computador.
 * Local, sem IA, sem créditos. Uso: node research/ferramentas/limpar-hero.ts
 */
import sharp from 'sharp';
const SRC = 'research/fotos/originais/025_estudio-sofa-branco_Dcn2JcmiAQ5.jpg';
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, C = 3;
const px = (x: number, y: number): number => (y * W + x) * C;
const CORTE = +(process.env.CORTE || 500); // linha abaixo da frase, ainda parede
// média de 9 linhas por coluna, suavizada na horizontal
const base: number[][] = [];
for (let x = 0; x < W; x++) {
  const s = [0, 0, 0];
  for (let y = CORTE; y < CORTE + 9; y++) for (let c = 0; c < 3; c++) s[c] += data[px(x, y) + c];
  base.push(s.map((v) => v / 9));
}
const suave = base.map((_, x) => {
  const s = [0, 0, 0]; let n = 0;
  for (let k = -40; k <= 40; k++) { const b = base[Math.min(W - 1, Math.max(0, x + k))]; for (let c = 0; c < 3; c++) s[c] += b[c]; n++; }
  return s.map((v) => v / n);
});
// a parede fica um pouco mais clara para cima (luz do estúdio): ganho medido entre CORTE e CORTE+120
const FUND = 40;
for (let y = 0; y < CORTE + FUND; y++) {
  const t = y < CORTE ? 1 : 1 - (y - CORTE) / FUND;
  const subir = Math.max(0, (CORTE - y) / CORTE) * 6;
  for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) {
    const i = px(x, y) + c;
    data[i] = Math.round(data[i] * (1 - t) + Math.min(255, suave[x][c] + subir) * t);
  }
}
// grão leve para não parecer pintado
for (let y = 0; y < CORTE; y++) for (let x = 0; x < W; x++) { const n = (Math.random() - 0.5) * 3; for (let c = 0; c < 3; c++) { const i = px(x, y) + c; data[i] = Math.max(0, Math.min(255, data[i] + n)); } }
const limpa = sharp(data, { raw: { width: W, height: H, channels: 3 } });
await limpa.clone().jpeg({ quality: 92 }).toFile('research/fotos/editadas/hero-estudio-quadrada.jpg');
// largo: parede alargada à esquerda com a coluna 0..20 (média por linha)
const EXTRA = Math.round(H * 16 / 9) - W;
const larga = Buffer.alloc((W + EXTRA) * H * C);
for (let y = 0; y < H; y++) {
  const m = [0, 0, 0]; for (let x = 0; x < 24; x++) for (let c = 0; c < 3; c++) m[c] += data[px(x, y) + c] / 24;
  for (let x = 0; x < EXTRA; x++) {
    const t = x / EXTRA; // junta-se suavemente à foto
    for (let c = 0; c < 3; c++) larga[(y * (W + EXTRA) + x) * C + c] = Math.round(m[c] + (Math.random() - 0.5) * 2.5 + (1 - t) * 3);
  }
  data.copy(larga, (y * (W + EXTRA) + EXTRA) * C, y * W * C, (y + 1) * W * C);
}
await sharp(larga, { raw: { width: W + EXTRA, height: H, channels: 3 } }).jpeg({ quality: 92 }).toFile('research/fotos/editadas/hero-estudio-larga.jpg');
console.log('ok', W, H, EXTRA);
