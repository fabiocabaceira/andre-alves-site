#!/usr/bin/env node
/**
 * Importa a carteira real do André a partir das páginas públicas do remax.pt.
 *
 *   node scripts/importar-remax.mjs            # fichas + fotos
 *   node scripts/importar-remax.mjs --sem-fotos
 *
 * Como funciona (29/11/2026):
 *  - A página do agente (remax.pt/pt/agente/andre-alves/123532000) traz no __NEXT_DATA__ quantos imóveis
 *    ele tem à venda e vendidos. As referências são 123532000-<n>.
 *  - Cada ficha pública abre por referência (remax.pt/pt/imoveis/x/<ref>) e traz o anúncio inteiro em
 *    base64 (listingEncoded). Lê-se só essa página; /api está proibido no robots.txt e não se toca.
 *  - Ritmo lento: 2 s entre pedidos. Só as referências dele (agentID 123532000).
 *  - Fotos: i.maxwork.pt/ds-l/<caminho> (a maior que o site serve) → public/imoveis/<ref>/<n>-<w>.webp
 *    e a capa também em avif.
 * Saída: research/remax/<ref>.json (bruto, fora do git) e src/content/imoveis.json (o que o site usa).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const BRUTO = join(raiz, 'research', 'remax');
const PUB = join(raiz, 'public', 'imoveis');
const AGENTE = '123532000';
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36';
const semFotos = process.argv.includes('--sem-fotos');
mkdirSync(BRUTO, { recursive: true });

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const curl = (url, saida) =>
  execFileSync('curl', ['-sL', '--max-time', '60', '-A', UA, ...(saida ? ['-o', saida] : []), url], { maxBuffer: 64 << 20 }).toString();
const nextData = (html) => JSON.parse(html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)[1]).props.pageProps;
const b64 = (s) => JSON.parse(Buffer.from(s, 'base64').toString('utf8'));

// 1. quantos tem e quais referências aparecem já na página do agente
const pa = nextData(curl(`https://remax.pt/pt/agente/andre-alves/${AGENTE}`));
const rel = b64(pa.relatedListingsEncoded);
const esperados = rel.buyListingsQuantity + rel.buySoldListingsQuantity;
const vistos = [...rel.activeListings.results, ...rel.soldListings.results].map((l) => +l.listingTitle.split('-')[1]);
const topo = Math.max(...vistos) + 6;
console.log(`remax.pt: ${rel.buyListingsQuantity} à venda, ${rel.buySoldListingsQuantity} vendidos; a procurar refs 1..${topo}`);

// 2. fichas por referência (do mais recente para trás), até ter as que o remax.pt diz
const fichas = [];
for (let n = topo; n >= 1 && fichas.length < esperados; n--) {
  const ref = `${AGENTE}-${n}`;
  const cache = join(BRUTO, `${ref}.json`);
  let x = null;
  if (existsSync(cache)) x = JSON.parse(readFileSync(cache, 'utf8'));
  else {
    try {
      const pp = nextData(curl(`https://remax.pt/pt/imoveis/x/${ref}`));
      x = pp.listingEncoded ? b64(pp.listingEncoded) : null;
    } catch { x = null; }
    if (x) writeFileSync(cache, JSON.stringify(x));
    await esperar(2000);
  }
  if (x && x.agentID === AGENTE && x.isOnline) fichas.push(x);
}
console.log(`fichas: ${fichas.length} de ${esperados}`);

// 3. normalizar
const TIPOS = { apartamento: 'Apartamento', moradia: 'Moradia', terreno: 'Terreno', loja: 'Loja', 'armazém': 'Armazém', 'arrecadação': 'Arrecadação', quinta: 'Quinta', predio: 'Prédio' };
const TIPOS_EN = { Apartamento: 'Apartment', Moradia: 'House', Terreno: 'Land', Loja: 'Shop', 'Armazém': 'Warehouse', 'Arrecadação': 'Storage', Quinta: 'Farm', 'Prédio': 'Building' };
const ENERGIA = { 1: 'A+', 2: 'A', 3: 'B', 4: 'B-', 5: 'C', 6: 'D', 7: 'E', 8: 'F', 9: 'Isento' };
const semAcento = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const slugar = (s) => semAcento(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const html2txt = (h) =>
  h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|li|h\d)>/gi, '\n').replace(/<li>/gi, '· ').replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split('\n').map((l) => l.trim().replace(/^[–—-]\s*/, '').replace(/\s*[–—-]$/, '').trim()).filter(Boolean);
/** Regra da casa: nada de traço nem barra a meio da frase. «A – B | C» passa a «A, B, C». */
const limpa = (s) => {
  let t = s.replace(/\s+[|–—-]\s+/g, ', ').replace(/\s*\/\s+/g, ', ').replace(/,\s*,/g, ',').replace(/\s{2,}/g, ' ').trim();
  if (t === t.toUpperCase() && /[A-ZÁÉÍÓÚ]{4}/.test(t)) t = t.charAt(0) + t.slice(1).toLowerCase();
  return t;
};
const ZONA = (x) => {
  const c = x.regionName2;
  if (/Benedita/.test(x.regionName3)) return 'benedita';
  if (/Turquel/.test(x.regionName3)) return 'turquel';
  return slugar(c);
};

const imoveis = fichas.map((x) => {
  const tipoChave = (x.descriptionTags || '').split('-')[1] || '';
  const tipo = TIPOS[tipoChave] || 'Imóvel';
  const t = x.numberOfBedrooms != null && ['Apartamento', 'Moradia'].includes(tipo) ? `T${x.numberOfBedrooms}` : null;
  const desc = (lang) => html2txt((x.descriptions || []).find((d) => d.languageCode === lang)?.description || '');
  const pt = desc('PT').map(limpa);
  const en = desc('EN').map(limpa);
  const local = x.regionName4 || x.regionName3;
  const area = x.livingArea || x.totalArea || x.builtArea || null;
  const titulo = pt[0] && pt[0].length < 120 ? pt[0].replace(/[.:]$/, '') : `${tipo}${t ? ' ' + t : ''} em ${local}`;
  return {
    ref: x.listingTitle,
    slug: `${slugar(`${tipo}${t ? '-' + t : ''}-${local}`)}-${x.listingTitle.split('-')[1]}`,
    estado: x.isSold ? 'vendido' : 'venda',
    tipo, tipoEn: TIPOS_EN[tipo] || 'Property', tipologia: t,
    titulo, tituloEn: en[0] && en[0].length < 120 ? en[0].replace(/[.:]$/, '') : null,
    preco: x.listingPrice,
    quartos: x.numberOfBedrooms ?? null, wc: x.numberOfBathrooms ?? null,
    area, areaTerreno: x.lotSize || null, ano: x.constructionYear || null,
    energia: ENERGIA[x.energyEfficiencyLevelID] || null,
    garagem: x.garageSpots || null,
    concelho: x.regionName2, freguesia: x.regionName3, local,
    zona: ZONA(x),
    lat: +x.latitude.toFixed(4), lon: +x.longitude.toFixed(4),
    descricao: pt.slice(pt[0] === titulo || pt[0]?.replace(/[.:]$/, '') === titulo ? 1 : 0),
    descricaoEn: en.slice(1),
    publicado: x.publishDate?.slice(0, 10) || null,
    link: `https://remax.pt/pt/imoveis/${x.descriptionTags}/${x.listingTitle}`,
    fotos: (x.listingPictures || []).map((_, i) => i),
    _origem: x.listingPictures || [],
  };
});

// 4. fotos
const LARG = [640, 1280];
for (const im of imoveis) {
  const pasta = join(PUB, im.ref);
  mkdirSync(pasta, { recursive: true });
  const dims = [];
  if (!semFotos) {
    for (const [i, cam] of im._origem.entries()) {
      const fim = join(pasta, `${i}-1280.webp`);
      if (!existsSync(fim)) {
        const tmp = join(BRUTO, 'fotos', im.ref);
        mkdirSync(tmp, { recursive: true });
        const orig = join(tmp, `${i}.jpg`);
        if (!existsSync(orig)) { curl(`https://i.maxwork.pt/ds-l/${cam}`, orig); await esperar(400); }
        for (const w of LARG) {
          await sharp(orig).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 700 ? 68 : 62 }).toFile(join(pasta, `${i}-${w}.webp`));
        }
        if (i === 0) for (const w of LARG) await sharp(orig).rotate().resize({ width: w, withoutEnlargement: true }).avif({ quality: 50 }).toFile(join(pasta, `${i}-${w}.avif`));
      }
      const m = await sharp(join(pasta, `${i}-1280.webp`)).metadata();
      dims.push(+(m.width / m.height).toFixed(3));
    }
  }
  im.proporcoes = dims;
  delete im._origem;
}

imoveis.sort((a, b) => (a.estado === b.estado ? (b.publicado || '').localeCompare(a.publicado || '') : a.estado === 'venda' ? -1 : 1));
writeFileSync(
  join(raiz, 'src', 'content', 'imoveis.json'),
  JSON.stringify({ fonte: `https://remax.pt/pt/agente/andre-alves/${AGENTE}`, lido: new Date().toISOString().slice(0, 10), imoveis }, null, 1),
);
console.log(`escrito src/content/imoveis.json com ${imoveis.length} imóveis (${imoveis.filter((i) => i.estado === 'vendido').length} vendidos)`);
