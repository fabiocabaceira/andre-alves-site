#!/usr/bin/env node
/**
 * Gera src/content/mapa-portugal.ts a partir do Natural Earth (domínio público) via o pacote world-atlas@2.0.2.
 *   node research/ferramentas/gerar-mapa-portugal.ts <pasta com world-atlas e topojson-client desempacotados>
 * Tira Portugal continental (o maior polígono do país 620 no 1:10M) e a terra do 1:10M recortada à região Oeste/Leiria.
 * Projeção equiretangular com cos(39,6°): à escala do país chega e não precisa de bibliotecas no site.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
/** [longitude, latitude] em graus. */
type Ponto = [number, number];
type Anel = Ponto[];
type Geometria = { type: 'Polygon'; coordinates: Anel[] } | { type: 'MultiPolygon'; coordinates: Anel[][] };
type Pais = { id: string; geometry: Geometria };
type Topologia = { objects: { countries: unknown } };
/** A única função do topojson-client que se usa, com o tipo do que devolve para o world-atlas. */
type TopojsonClient = { feature: (topo: Topologia, obj: unknown) => { features: Pais[] } };

const dir = process.argv[2];
if (!dir) throw new Error('uso: node research/ferramentas/gerar-mapa-portugal.ts <pasta>');
const require = createRequire(join(dir, 'x.js'));
const { feature } = require(join(dir, 'topojson-client-3.1.0/package/dist/topojson-client.js')) as TopojsonClient;
const topo: Topologia = JSON.parse(readFileSync(join(dir, 'world-atlas-2.0.2/package/countries-10m.json'), 'utf8'));
const pt = feature(topo, topo.objects.countries).features.find((f) => f.id === '620');
if (!pt) throw new Error('Portugal (620) não está no countries-10m.json');
const area = (r: Anel): number => Math.abs(r.reduce((s, [x, y], i) => { const [x2, y2] = r[(i + 1) % r.length]; return s + x * y2 - x2 * y; }, 0) / 2);
const polys: Anel[][] = pt.geometry.type === 'MultiPolygon' ? pt.geometry.coordinates : [pt.geometry.coordinates];
const continente = polys.map((p) => p[0]).sort((a, b) => area(b) - area(a))[0];
const K = Math.cos((39.6 * Math.PI) / 180);

// painel do país
const P = { oeste: -9.6, leste: -6.1, norte: 42.2, sul: 36.9 };
const PH = 520;
const PW = Math.round(((P.leste - P.oeste) * K) / (P.norte - P.sul) * PH);
const px = (lon: number): number => ((lon - P.oeste) * K) / (P.norte - P.sul) * PH;
const py = (lat: number): number => ((P.norte - lat) / (P.norte - P.sul)) * PH;
const d = (ring: Anel, fx: (lon: number) => number, fy: (lat: number) => number): string => 'M' + ring.map(([lo, la]) => `${fx(lo).toFixed(1)} ${fy(la).toFixed(1)}`).join('L') + 'Z';
const pais = d(continente, px, py);

// pormenor: Oeste e Leiria. Inclui mar à esquerda para as legendas não caírem em terra.
const R = { oeste: -9.3, leste: -8.6, norte: 39.8, sul: 39.38 };
const RH = 400;
const RW = Math.round(((R.leste - R.oeste) * K) / (R.norte - R.sul) * RH);
// a costa vem do mesmo contorno do país, recortado à caixa (com margem) por Sutherland–Hodgman
const m = 0.08;
const caixa: [number, number, number, number] = [R.oeste - m, R.sul - m, R.leste + m, R.norte + m];
function recorta(ring: Anel, [x0, y0, x1, y1]: [number, number, number, number]): Anel {
  let out = ring;
  const lados: [dentro: (p: Ponto) => boolean, corta: (a: Ponto, b: Ponto) => Ponto][] = [
    [(p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]],
    [(p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]],
  ];
  for (const [dentro, corta] of lados) {
    const inp = out; out = [];
    for (let i = 0; i < inp.length; i++) {
      const a = inp[i], b = inp[(i + 1) % inp.length];
      if (dentro(b)) { if (!dentro(a)) out.push(corta(a, b)); out.push(b); } else if (dentro(a)) out.push(corta(a, b));
    }
  }
  return out;
}
const rx = (lon: number): number => ((lon - R.oeste) * K) / (R.norte - R.sul) * RH;
const ry = (lat: number): number => ((R.norte - lat) / (R.norte - R.sul)) * RH;
const terraRegiao = d(recorta(continente, caixa), rx, ry);
// só a linha de costa (os pontos do contorno a oeste de -8.95 dentro da caixa), para o traço mais forte
const costaPts = continente.filter(([lo, la]) => lo < -8.9 && la > caixa[1] && la < caixa[3]);
const costa = 'M' + costaPts.map(([lo, la]) => `${rx(lo).toFixed(1)} ${ry(la).toFixed(1)}`).join('L');

const ts = `/* Gerado por research/ferramentas/gerar-mapa-portugal.ts (Natural Earth 1:10M, domínio público). Não editar à mão. */
export const PAIS = { w: ${PW}, h: ${PH}, oeste: ${P.oeste}, norte: ${P.norte}, sul: ${P.sul}, k: ${K.toFixed(6)} } as const;
export const REGIAO = { w: ${RW}, h: ${RH}, oeste: ${R.oeste}, leste: ${R.leste}, norte: ${R.norte}, sul: ${R.sul}, k: ${K.toFixed(6)} } as const;
export const contornoPais = '${pais}';
export const terraRegiao = '${terraRegiao}';
export const costaRegiao = '${costa}';
`;
writeFileSync(new URL('../../src/content/mapa-portugal.ts', import.meta.url), ts);
console.log('ok', PW, PH, RW, RH, continente.length, 'pontos', costaPts.length);
