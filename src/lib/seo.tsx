import type { Metadata } from 'next';
import { SITE_URL, NOINDEX, pessoa, agencia, zonas, fotos } from '@/content/site';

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
      siteName: `${pessoa.nome} · ${pessoa.cargo}`,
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
