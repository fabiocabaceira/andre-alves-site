import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda } from '@/content/imoveis';
import { PAIS, REGIAO, contornoPais } from '@/content/mapa-portugal';
import { zonas } from '@/content/site';

/**
 * Onde vendo v7 (30/11/2026, terceira recusa do mapa: «muda o layout, não é retoque»). Uma linha de percurso, como uma
 * linha de metro, da Nazaré junto ao mar até Leiria, com as sete zonas como paragens por ordem geográfica. Em cada
 * paragem o nome e, por baixo, as casas à venda em número grande. Turquel é a casa dele: paragem maior, a vermelho,
 * com «onde nasci». O Portugal pequeno é só um selo no início da linha, com a caixa da região marcada.
 * Cada paragem abre /imoveis já filtrado por essa zona (?zona=slug, lido em carteira.tsx).
 * Com o scroll a linha desenha-se e as paragens acendem por ordem (view timeline, nunca prende a página); com
 * movimento reduzido fica tudo parado e desenhado. Telemóvel: a linha na vertical à esquerda, lista curta.
 */
/** a terra dele (DOSSIER): a paragem «casa» */
const CASA = 'turquel';
const ORDEM = ['nazare', 'alcobaca', 'turquel', 'benedita', 'porto-de-mos', 'batalha', 'leiria'];

const px = (lon: number) => ((lon - PAIS.oeste) * PAIS.k) / (PAIS.norte - PAIS.sul) * PAIS.h;
const py = (lat: number) => ((PAIS.norte - lat) / (PAIS.norte - PAIS.sul)) * PAIS.h;

function Selo({ lang }: { lang: Lang }) {
  const x0 = px(REGIAO.oeste);
  const x1 = px(REGIAO.leste);
  const y0 = py(REGIAO.norte);
  const y1 = py(REGIAO.sul);
  return (
    <svg className="rota__selo" viewBox={`-4 -4 ${PAIS.w + 8} ${PAIS.h + 8}`} role="img" aria-label={lang === 'pt' ? 'Portugal, com a região do Oeste e Leiria marcada' : 'Portugal, with the West and Leiria region marked'}>
      <path d={contornoPais} className="rota__pais" vectorEffect="non-scaling-stroke" />
      <rect x={x0 - 6} y={y0 - 6} width={x1 - x0 + 12} height={y1 - y0 + 12} rx="4" className="rota__caixa" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function OndeVendo({ lang, id }: { lang: Lang; id?: string }) {
  const t = dicionarios[lang].imoveis;
  const r = rotas[lang];
  const paragens = ORDEM.map((slug) => zonas.find((z) => z.slug === slug))
    .filter((z): z is (typeof zonas)[number] => !!z)
    .map((z) => ({ ...z, n: aVenda.filter((i) => i.zona === z.slug).length }));
  return (
    <div className="onde" id={id}>
      <div className="onde__cabeca">
        <h2 className="t2">{t.mapaTitulo}</h2>
        <p className="lead onde__linha">{t.mapaLinha}</p>
      </div>
      <div className="rota">
        <Selo lang={lang} />
        <ol className="rota__linha" aria-label={lang === 'pt' ? 'Zonas, da Nazaré a Leiria' : 'Areas, from Nazaré to Leiria'}>
          {paragens.map((z, i) => (
            <li key={z.slug} className={`paragem${z.slug === CASA ? ' paragem--casa' : ''}${z.n === 0 ? ' paragem--vazia' : ''}`} style={{ '--i': i } as React.CSSProperties}>
              <a href={`${r.imoveis}?zona=${z.slug}`} data-cta={`onde-${z.slug}`}>
                <span className="paragem__etiqueta">{z.slug === CASA ? (lang === 'pt' ? 'onde nasci' : 'where I was born') : ''}</span>
                <span className="paragem__ponto" aria-hidden="true" />
                <span className="paragem__nome">{z.nome}</span>
                <span className="paragem__n">
                  {z.n}
                  <small>{lang === 'pt' ? 'à venda' : 'for sale'}</small>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
