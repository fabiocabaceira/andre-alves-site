import { CartaoMontra } from './cartao-montra';
import { Mapa } from './mapa';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda, destaquesHome, lido, vendidos } from '@/content/imoveis';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/**
 * Imóveis v2: a carteira REAL (remax.pt) e, logo a seguir, onde ele vende. Duas perguntas, duas partes:
 *  1. «O que tem à venda?»: seis casas com foto, e o botão para as outras todas.
 *  2. «Vende na minha zona?»: o mapa sem moldura à esquerda e um índice das zonas à direita, por ordem do
 *     número de casas à venda, com as localidades onde ele já trabalhou. Passar numa zona acende-a no mapa.
 * Telemóvel (estrutura própria): as casas numa tira que se arrasta com a seguinte meio à vista; o mapa de
 * margem a margem e o índice por baixo, em linhas que se tocam.
 */
export function BlocoImoveis({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const porZona = zonas
    .map((z) => ({ ...z, n: aVenda.filter((i) => i.zona === z.slug).length, v: vendidos.filter((i) => i.zona === z.slug).length }))
    .sort((a, b) => b.n - a.n || Number(!!b.principal) - Number(!!a.principal));
  const data = new Date(lido).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', { day: 'numeric', month: 'long' });
  return (
    <section className="bloco-imoveis" id="imoveis" aria-labelledby="imoveis-t">
      <div className="contentor">
        <div className="cabeca-seccao">
          <div>
            <p className="rotulo">
              <span className="riscos"><i /></span>
              {t.imoveis.rotulo(aVenda.length)}
            </p>
            <h2 id="imoveis-t" className="t2">{t.imoveis.titulo}</h2>
          </div>
          <p className="lead">{t.imoveis.linha}</p>
        </div>
      </div>
      <ul className="tira-imoveis">
        {destaquesHome.map((i) => (
          <CartaoMontra key={i.slug} imovel={i} lang={lang} />
        ))}
      </ul>
      <div className="contentor">
        <div className="acoes-seccao">
          <a className="btn" href={r.imoveis}>{t.imoveis.verTodos(aVenda.length)}</a>
          <a className="link" href={waHref(t.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura">
            {t.imoveis.procura}
          </a>
          <span className="pequeno acoes-seccao__fonte">{t.imoveis.fonte(data)}</span>
        </div>

        <div className="zonas" id="zonas">
          <div className="zonas__mapa">
            <Mapa lang={lang} />
          </div>
          <div className="zonas__indice">
            <p className="rotulo">
              <span className="riscos"><i /></span>
              {t.imoveis.mapaRotulo}
            </p>
            <h3 className="t2">{t.imoveis.mapaTitulo}</h3>
            <p className="lead" style={{ marginTop: 14 }}>{t.imoveis.mapaLinha}</p>
            <ol className="indice-zonas">
              {porZona.map((z) => (
                <li key={z.slug} data-zona={z.slug}>
                  <a href={r.zona(z.slug)}>
                    <span className="indice-zonas__nome">{z.nome}</span>
                    <span className="indice-zonas__n">
                      {z.n > 0 ? t.imoveis.nZona(z.n) : t.imoveis.semAgora}
                    </span>
                    <span className="indice-zonas__locais">{z.locais.slice(0, 4).join(', ')}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="pequeno" style={{ marginTop: 18 }}>
              <span className="legenda-ponto" /> {t.imoveis.legenda}
              {vendidos.length > 0 && (
                <>
                  {'  '}
                  <span className="legenda-ponto legenda-ponto--vendido" /> {t.imoveis.legendaVendido}
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
