/**
 * Carteira REAL do André, lida das páginas públicas do remax.pt (scripts/importar-remax.mjs, 29/11/2026).
 * Os dados vivem em imoveis.json (gerado); aqui só se adaptam ao que o site usa. Para atualizar:
 * `node scripts/importar-remax.mjs` e voltar a construir. Fotos em public/imoveis/<ref>/<n>-<640|1280>.webp.
 */
import dados from './imoveis.json';

type Bruto = (typeof dados.imoveis)[number];

export type Tipo = 'moradia' | 'apartamento' | 'terreno' | 'outro';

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
  titulo: { pt: b.titulo, en: b.tituloEn || b.titulo },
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
  descricao: { pt: b.descricao, en: b.descricaoEn },
  fotos: b.fotos,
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
/** Para a montra da home: habitação primeiro (é o que se procura), depois o resto. */
export const destaquesHome = [...aVenda.filter((i) => i.tipo === 'moradia' || i.tipo === 'apartamento')].slice(0, 6);

export const imovelPorSlug = (slug: string) => imoveis.find((i) => i.slug === slug);

/** Caminho de uma foto: largura 640 ou 1280; a capa (n=0) existe também em AVIF. */
export const fotoImovel = (i: Imovel, n: number, w: 640 | 1280, ext: 'webp' | 'avif' = 'webp') => `/imoveis/${i.ref}/${n}-${w}.${ext}`;
