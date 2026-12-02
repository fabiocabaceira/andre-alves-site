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
let n = 0, ficheiros = 0;
const andar = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (f !== '.git') andar(p); continue; }
    if (!['.html', '.txt', '.js', '.css', '.json', '.xml', '.webmanifest'].includes(extname(f))) continue;
    const a = readFileSync(p, 'utf8');
    let b = a.replace(re, (_m, antes, r) => { n++; return `${antes}${base}/${r}`; });
    if (['.html', '.txt'].includes(extname(f))) b = b.replace(home, (_m, k, q1, q2) => { n++; return `${k}${q1}${base}/${q2}`; });
    if (url) b = b.replaceAll('https://andrealves.imogrow.pt/', url);
    if (b !== a) { writeFileSync(p, b); ficheiros++; }
  }
};
andar(pasta);
console.log(`${n} caminhos prefixados em ${ficheiros} ficheiros`);
