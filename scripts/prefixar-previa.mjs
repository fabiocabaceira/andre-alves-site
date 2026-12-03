#!/usr/bin/env node
/**
 * Prefixa os caminhos da raiz num build estático para uma prévia num subcaminho (GitHub Pages).
 *   BASE_PATH=/andre-alves-cores npm run build && cp -R out <pasta>
 *   node scripts/prefixar-previa.mjs <pasta> /andre-alves-cores https://tomas476.github.io/andre-alves-cores/
 * O basePath do Next só trata do _next e dos <Link>; as fotos, os reels, os ícones e os <a href> feitos à mão
 * continuam na raiz. Aqui cada "/en|fotos|imoveis|og|premios|privacidade|reels|simuladores|sobre|vender|zonas|icon..."
 * ganha a base à frente (HTML, RSC .txt, JS e CSS), e o domínio final passa a ser o da prévia.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [pasta, base, url] = process.argv.slice(2);
if (!pasta || !base?.startsWith('/')) { console.error('uso: prefixar-previa.mjs <pasta> </base> [url]'); process.exit(1); }
const raizes = 'en|fotos|imoveis|og|premios|privacidade|reels|simuladores|sobre|vender|zonas|video|icon-192\\.png|icon-512\\.png|icon\\.svg|apple-touch-icon\\.png|favicon\\.ico|manifest\\.webmanifest';
// antes da barra: início, aspa, espaço, vírgula, parêntese, = ou a aspa escapada do RSC (\"); nunca letra ou ponto (URLs completos)
const re = new RegExp(`(^|["'\`\\s,(=]|\\\\")/(${raizes})(?=[/"'\`?#\\s,)\\\\]|$)`, 'gm');
const home = /(href=|\\"href\\":|"href":)(\\?")\/(\\?")/g;
// TROCAS="og/home-v1.jpg=og/capa-azul.jpg;..." troca nomes na prévia (ex.: imagem de partilha nova para o WhatsApp largar a cache)
const trocasExtra = (process.env.TROCAS || '').split(';').filter(Boolean).map((x) => x.split('='));
let n = 0, ficheiros = 0;
const trocar = (a, ext) => {
  let b = a.replace(re, (_m, antes, r) => { n++; return `${antes}${base}/${r}`; });
  if (['.html', '.txt'].includes(ext)) b = b.replace(home, (_m, k, q1, q2) => { n++; return `${k}${q1}${base}/${q2}`; });
  if (url) b = b.replaceAll('https://andrealves.imogrow.pt/', url);
  for (const [de, para] of trocasExtra) b = b.replaceAll(de, para);
  return b;
};
/**
 * Dados do React (RSC): as linhas de texto «id:T<tamanho em hex>,<texto>» guardam o TAMANHO em bytes. Trocar o
 * domínio dentro delas sem acertar o tamanho parte a página ao arrancar (React #412, 3/12/2026: carrossel de reels
 * sem play e setas mortas no telemóvel). Por isso o fluxo é lido linha a linha, trocado, e o tamanho recalculado.
 */
const trocarFluxo = (txt) => {
  const buf = Buffer.from(txt, 'utf8');
  const partes = [];
  let i = 0;
  while (i < buf.length) {
    const resto = buf.subarray(i, i + 40).toString('latin1');
    const t = /^([0-9a-f]*):T([0-9a-f]+),/.exec(resto);
    if (t) {
      const ini = i + t[0].length, L = parseInt(t[2], 16);
      const novo = Buffer.from(trocar(buf.subarray(ini, ini + L).toString('utf8'), '.txt'), 'utf8');
      partes.push(Buffer.from(`${t[1]}:T${novo.length.toString(16)},`, 'utf8'), novo);
      i = ini + L;
      continue;
    }
    let fim = buf.indexOf(10, i);
    fim = fim < 0 ? buf.length : fim + 1;
    partes.push(Buffer.from(trocar(buf.subarray(i, fim).toString('utf8'), '.txt'), 'utf8'));
    i = fim;
  }
  return Buffer.concat(partes).toString('utf8');
};
const PUSH = /<script>self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)<\/script>/g;
const trocarHtml = (a) => {
  const blocos = [];
  const marcado = a.replace(PUSH, (_m, str) => { blocos.push(JSON.parse(str)); return `\u0000FLUXO${blocos.length - 1}\u0000`; });
  let b = trocar(marcado, '.html');
  if (!blocos.length) return b;
  // o fluxo inteiro vai no primeiro bloco (com os tamanhos certos); os outros ficam vazios
  const fluxo = trocarFluxo(blocos.join(''));
  const json = (s) => JSON.stringify(s).replace(/</g, '\\u003c');
  b = b.replace(/\u0000FLUXO(\d+)\u0000/g, (_m, k) => `<script>self.__next_f.push([1,${json(k === '0' ? fluxo : '')}])</script>`);
  return b;
};
const andar = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (f !== '.git') andar(p); continue; }
    const ext = extname(f);
    if (!['.html', '.txt', '.js', '.css', '.json', '.xml', '.webmanifest'].includes(ext)) continue;
    const a = readFileSync(p, 'utf8');
    const rsc = ext === '.txt' && /^[0-9a-f]*:/.test(a);
    const b = ext === '.html' ? trocarHtml(a) : rsc ? trocarFluxo(a) : trocar(a, ext);
    if (b !== a) { writeFileSync(p, b); ficheiros++; }
  }
};
andar(pasta);
console.log(`${n} caminhos prefixados em ${ficheiros} ficheiros`);
