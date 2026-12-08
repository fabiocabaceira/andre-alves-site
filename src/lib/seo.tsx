import type { Metadata } from 'next';
import { SITE_URL, NOINDEX, pessoa, agencia, zonas, fotos } from '@/content/site';
import { fotoImovel, imoveis, type Imovel } from '@/content/imoveis';

/** Versão dos cartões de partilha: o WhatsApp guarda o cartão pelo nome do ficheiro. Mudou o cartão, sobe a versão. */
export const OG_VERSAO = 'v1';

type Opts = {
  titulo: string; // já completo (sem template), uma pesquisa por página
  descricao: string;
  caminho: string; // ex. '/imoveis/'
  og: string; // nome do cartão em /public/og/<og>.jpg (npm run og)
  lang?: 'pt' | 'en';
  alternativo?: { pt?: string; en?: string };
};

export function meta({ titulo, descricao, caminho, og, lang = 'pt', alternativo }: Opts): Metadata {
  const url = SITE_URL + caminho;
  const languages: Record<string, string> = {};
  if (alternativo?.pt) languages['pt-PT'] = SITE_URL + alternativo.pt;
  if (alternativo?.en) languages['en'] = SITE_URL + alternativo.en;
  if (alternativo?.pt) languages['x-default'] = SITE_URL + alternativo.pt;
  const imagem = { url: `${SITE_URL}/og/${og}-${OG_VERSAO}.jpg`, width: 1200, height: 630, alt: titulo };
  return {
    title: { absolute: titulo },
    description: descricao,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url, languages: Object.keys(languages).length ? languages : undefined },
    robots: NOINDEX ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      title: titulo,
      description: descricao,
      siteName: `${pessoa.nome}, ${pessoa.cargo}`,
      locale: lang === 'pt' ? 'pt_PT' : 'en_GB',
      images: [imagem],
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descricao, images: [imagem.url] },
  };
}

export function jsonLdAgente() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: `${pessoa.nome}, ${pessoa.cargo}`,
        alternateName: pessoa.assinatura,
        inLanguage: ['pt-PT', 'en'],
      },
      {
        '@type': 'RealEstateAgent',
        '@id': `${SITE_URL}/#agente`,
        name: `${pessoa.nome} · ${pessoa.cargo}`,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/fotos/${fotos.recorte.foto}-640.png`,
        logo: `${SITE_URL}/icon-512.png`,
        telephone: pessoa.telefoneE164,
        email: pessoa.email,
        areaServed: zonas.map((z) => ({ '@type': 'City', name: z.nome })),
        parentOrganization: { '@type': 'RealEstateAgent', name: agencia.nome, address: agencia.morada },
        sameAs: [pessoa.instagram, pessoa.tiktok, pessoa.remax].filter(Boolean),
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#andre`,
        name: pessoa.nome,
        jobTitle: pessoa.cargo,
        worksFor: { '@id': `${SITE_URL}/#agente` },
        image: `${SITE_URL}/fotos/${fotos.recorte.foto}-640.png`,
        sameAs: [pessoa.instagram, pessoa.tiktok, pessoa.remax].filter(Boolean),
      },
    ],
  };
}

export function jsonLdMigalhas(itens: { nome: string; caminho: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.nome, item: SITE_URL + it.caminho })),
  };
}

export function JsonLd({ dados }: { dados: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, '\\u003c') }} />;
}

const MARCA = ' · André Alves RE/MAX';

/** O título do anúncio cortado para caber: primeiro por segmentos (entre vírgulas), só depois por palavra. */
function cortar(titulo: string, max: number) {
  if (titulo.length <= max) return titulo;
  let porSegmentos = '';
  for (const seg of titulo.split(', ')) {
    const junto = porSegmentos ? `${porSegmentos}, ${seg}` : seg;
    if (junto.length > max) break;
    porSegmentos = junto;
  }
  if (porSegmentos) return porSegmentos;
  let porPalavras = '';
  for (const p of titulo.split(' ')) {
    if ((porPalavras ? porPalavras.length + 1 : 0) + p.length > max) break;
    porPalavras = porPalavras ? `${porPalavras} ${p}` : p;
  }
  return porPalavras.replace(/[\s,;:.]+(com|e|de|do|da|em|para|no|na|with|and|of|in|for|the)?$/i, '').replace(/[\s,;:.]+$/, '');
}

/** Título da ficha sem a marca: o do anúncio (cortado) e o concelho só se o título não disser já o sítio. */
function tituloBase(i: Imovel, lang: 'pt' | 'en') {
  const lugar = i.local.split(', ')[0];
  const diz = (t: string) => t.includes(i.concelho) || t.includes(lugar);
  const inteiro = i.titulo[lang];
  if (inteiro.length + MARCA.length <= 70 && diz(inteiro)) return inteiro;
  const titulo = cortar(inteiro, 70 - MARCA.length - i.concelho.length - 2);
  return diz(titulo) ? titulo : `${titulo}, ${i.concelho}`;
}

/** Anúncios com o mesmo título (frações iguais) ficam com «Moradia T1 em Serro Ventoso, Porto de Mós, ref. 63». */
const repetidos = (['pt', 'en'] as const).reduce(
  (acc, lang) => {
    const vistos = new Map<string, number>();
    for (const i of imoveis) vistos.set(tituloBase(i, lang), (vistos.get(tituloBase(i, lang)) || 0) + 1);
    acc[lang] = new Set([...vistos].filter(([, n]) => n > 1).map(([t]) => t));
    return acc;
  },
  {} as Record<'pt' | 'en', Set<string>>,
);

/** Título da ficha: único em todo o site e com a marca no fim. Até 70 caracteres. */
export function tituloImovel(i: Imovel, lang: 'pt' | 'en') {
  const base = tituloBase(i, lang);
  if (!repetidos[lang].has(base)) return `${base}${MARCA}`;
  const tipo = `${i.tipoNome[lang]}${i.tipologia ? ` ${i.tipologia}` : ''}`;
  return `${tipo} ${lang === 'pt' ? 'em' : 'in'} ${i.local}, ref. ${i.ref.split('-').pop()}${MARCA}`;
}

/** Nome curto do imóvel para as migalhas: «Moradia T3 · Alcobaça». */
export const nomeCurtoImovel = (i: Imovel, lang: 'pt' | 'en') => `${i.tipoNome[lang]}${i.tipologia ? ` ${i.tipologia}` : ''} · ${i.concelho}`;

/** RealEstateListing com a oferta (preço em euros, ou vendido), quartos, casas de banho e área. Só o que está na ficha. */
export function jsonLdImovel(i: Imovel, lang: 'pt' | 'en', caminho: string) {
  const url = SITE_URL + caminho;
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    '@id': `${url}#anuncio`,
    url,
    name: i.titulo[lang],
    inLanguage: lang === 'pt' ? 'pt-PT' : 'en',
    image: i.fotos.slice(0, 5).map((n) => SITE_URL + fotoImovel(i, n, 1280)),
    ...(i.publicado ? { datePosted: i.publicado } : {}),
    offers: {
      '@type': 'Offer',
      ...(i.preco ? { price: i.preco, priceCurrency: 'EUR' } : {}),
      availability: i.estado === 'vendido' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
      seller: { '@id': `${SITE_URL}/#agente` },
    },
    about: {
      '@type': i.tipo === 'apartamento' ? 'Apartment' : i.tipo === 'moradia' ? 'SingleFamilyResidence' : 'Place',
      name: i.titulo[lang],
      address: { '@type': 'PostalAddress', addressLocality: i.local, addressRegion: i.concelho, addressCountry: 'PT' },
      geo: { '@type': 'GeoCoordinates', latitude: i.lat, longitude: i.lon },
      ...(i.tipo === 'apartamento' || i.tipo === 'moradia'
        ? {
            ...(i.quartos ? { numberOfBedrooms: i.quartos } : {}),
            ...(i.wc ? { numberOfBathroomsTotal: i.wc } : {}),
            ...(i.area ? { floorSize: { '@type': 'QuantitativeValue', value: i.area, unitCode: 'MTK' } } : {}),
          }
        : {}),
    },
  };
}
