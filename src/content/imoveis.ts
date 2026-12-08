/**
 * Carteira REAL do André, lida das páginas públicas do remax.pt (scripts/importar-remax.ts, 29/11/2026).
 * Os dados vivem em imoveis.json (gerado); aqui só se adaptam ao que o site usa. Para atualizar:
 * `node scripts/importar-remax.ts` e voltar a construir. Fotos em public/imoveis/<ref>/<n>-<640|1280>.webp.
 */
import dados from './imoveis.json';
import { CAPAS, ORDEM_LUXO } from './fotos-escolhidas';

type Bruto = (typeof dados.imoveis)[number];

export type Tipo = 'moradia' | 'apartamento' | 'terreno' | 'outro';

/** As aspas do remax.pt vêm misturadas (abrem retas e fecham curvas). Alternam-se abrir e fechar no texto todo, porque a citação pode atravessar parágrafos. */
function aspas(pars: string[], lang: 'pt' | 'en') {
  const [abre, fecha] = lang === 'pt' ? ['«', '»'] : ['“', '”'];
  let aberta = false;
  return pars.map((p) => p.replace(/["“”]/g, () => ((aberta = !aberta) ? abre : fecha)));
}

export type Imovel = {
  slug: string;
  ref: string;
  estado: 'disponivel' | 'vendido';
  tipo: Tipo;
  tipoNome: { pt: string; en: string };
  tipologia: string | null;
  zona: string;
  local: string;
  concelho: string;
  titulo: { pt: string; en: string };
  preco: number | null;
  quartos?: number;
  wc?: number;
  area?: number;
  terreno?: number;
  ano?: number;
  energia?: string;
  garagem?: number;
  lat: number;
  lon: number;
  descricao: { pt: string[]; en: string[] };
  fotos: number[];
  proporcoes: number[];
  link: string;
  publicado: string | null;
};

/** Os lugares da carteira, para devolver a maiúscula que a tradução automática do remax.pt lhes tira («the centre of alcobaça»). */
const LUGARES = [...new Set(dados.imoveis.flatMap((b) => [b.local, b.concelho]).flatMap((l) => l.split(/, | e /)).filter((l) => l.length > 3))];
const comLugares = (t: string) =>
  LUGARES.reduce((acc, l) => acc.replace(new RegExp(`(?<![\\p{L}])${l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'giu'), l), t);
const tituloEn = (b: Bruto) => (b.tituloEn ? comLugares(b.tituloEn) : `${b.tipoEn}${b.tipologia ? ` ${b.tipologia}` : ''} in ${b.local}`);

const tipoDe = (t: string): Tipo => (t === 'Moradia' ? 'moradia' : t === 'Apartamento' ? 'apartamento' : t === 'Terreno' ? 'terreno' : 'outro');

const adaptar = (b: Bruto): Imovel => ({
  slug: b.slug,
  ref: b.ref,
  estado: b.estado === 'vendido' ? 'vendido' : 'disponivel',
  tipo: tipoDe(b.tipo),
  tipoNome: { pt: b.tipo, en: b.tipoEn },
  tipologia: b.tipologia,
  zona: b.zona,
  local: b.local === b.concelho || b.local.startsWith(b.concelho) ? b.concelho : `${b.local}, ${b.concelho}`,
  concelho: b.concelho,
  titulo: { pt: b.titulo, en: tituloEn(b) },
  preco: b.preco || null,
  quartos: b.quartos ?? undefined,
  wc: b.wc ?? undefined,
  area: b.area ?? undefined,
  terreno: b.areaTerreno ?? undefined,
  ano: b.ano ?? undefined,
  energia: b.energia ?? undefined,
  garagem: b.garagem ?? undefined,
  lat: b.lat,
  lon: b.lon,
  descricao: { pt: aspas(b.descricao, 'pt'), en: aspas(b.descricaoEn, 'en') },
  // a capa escolhida à mão (fotos-escolhidas.ts) passa para a frente; o resto mantém a ordem do anúncio
  fotos: CAPAS[b.slug] !== undefined ? [CAPAS[b.slug], ...b.fotos.filter((f) => f !== CAPAS[b.slug])] : b.fotos,
  proporcoes: b.proporcoes,
  link: b.link,
  publicado: b.publicado,
});

export const lido = dados.lido;
export const fonteCarteira = dados.fonte;
/** Todos, à venda primeiro (mais recentes primeiro), os vendidos no fim. */
export const imoveis: Imovel[] = dados.imoveis.map(adaptar);
export const aVenda = imoveis.filter((i) => i.estado === 'disponivel');
export const vendidos = imoveis.filter((i) => i.estado === 'vendido');
/**
 * Ordem da montra: primeiro a ORDEM_LUXO escrita à mão (v7, fotos-escolhidas.ts); depois, para casas que não estejam
 * nela, o critério v6 (30/11/2026), escrito e medível:
 *   1. Grupo: habitação (moradias e apartamentos) primeiro, depois terrenos, depois comércio e outros, os vendidos no fim.
 *   2. Dentro do grupo, por pontos (mais pontos primeiro):
 *        preço em milhares de euros (330 000 € = 330)
 *      + 4 por fotografia, até 30 fotografias (mais e melhores fotos = mais destaque)
 *      + 0,5 por m² de área útil, até 300 m² (terrenos contam o terreno a 0,02 por m², até 10 000 m²)
 *      + 50 se for moradia.
 *   3. Empate: o anúncio mais recente primeiro.
 */
const GRUPO: Record<Tipo, number> = { moradia: 0, apartamento: 0, terreno: 1, outro: 2 };
export const pontosDestaque = (i: Imovel): number =>
  (i.preco ?? 0) / 1000 +
  4 * Math.min(i.fotos.length, 30) +
  (i.tipo === 'terreno' ? 0.02 * Math.min(i.terreno ?? 0, 10000) : 0.5 * Math.min(i.area ?? 0, 300)) +
  (i.tipo === 'moradia' ? 50 : 0);
const grupoDe = (i: Imovel) => (i.estado === 'vendido' ? 3 : GRUPO[i.tipo]);
/** v7: a ordem de luxo escrita à mão (fotos-escolhidas.ts) manda; quem não está nela vem depois, pelo critério abaixo. */
const luxo = (i: Imovel) => {
  const k = ORDEM_LUXO.indexOf(i.slug);
  return i.estado === 'vendido' ? 2000 : k >= 0 ? k : 1000;
};
export const porDestaque = (lista: Imovel[]): Imovel[] =>
  [...lista].sort(
    (a, b) => luxo(a) - luxo(b) || grupoDe(a) - grupoDe(b) || pontosDestaque(b) - pontosDestaque(a) || String(b.publicado ?? '').localeCompare(String(a.publicado ?? '')),
  );
/** A carteira inteira pela ordem de destaque (a da página /imoveis e dos cartões da home). */
export const montra: Imovel[] = porDestaque(imoveis);

/** Para a montra da home: habitação primeiro (é o que se procura), depois o resto. */
export const destaquesHome = [...aVenda.filter((i) => i.tipo === 'moradia' || i.tipo === 'apartamento')].slice(0, 6);

export const imovelPorSlug = (slug: string) => imoveis.find((i) => i.slug === slug);

/** Caminho de uma foto: largura 640 ou 1280; a capa (n=0) existe também em AVIF. */
export const fotoImovel = (i: Imovel, n: number, w: 640 | 1280, ext: 'webp' | 'avif' = 'webp') => `/imoveis/${i.ref}/${n}-${w}.${ext}`;
