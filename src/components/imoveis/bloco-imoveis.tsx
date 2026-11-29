import { Mapa } from './mapa';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda, lido, vendidos } from '@/content/imoveis';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/**
 * Imóveis na home v3 (29/11/2026, «não tem de haver os imóveis na landing, e sim botões para a página de imóveis»):
 * nada de montra aqui. Um bloco de tipografia com o número de casas à venda, o que são, e dois botões (ver as casas,
 * dizer o que procura). Logo a seguir, onde ele vende: o mapa sem moldura e o índice das zonas com as contagens.
 */
export function BlocoImoveis({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const porZona = zonas
    .map((z) => ({ ...z, n: aVenda.filter((i) => i.zona === z.slug).length, v: vendidos.filter((i) => i.zona === z.slug).length }))
    .sort((a, b) => b.n - a.n || Number(!!b.principal) - Number(!!a.principal));
  const data = new Date(lido).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', { day: 'numeric', month: 'long' });
  const m = aVenda.filter((i) => i.tipo === 'moradia').length;
  const ap = aVenda.filter((i) => i.tipo === 'apartamento').length;
  return (
    <section className="bloco-imoveis" id="imoveis" aria-labelledby="imoveis-t">
      <div className="contentor">
        <div className="casas-cta">
          <p className="casas-cta__n" aria-hidden="true">{aVenda.length}</p>
          <div className="casas-cta__texto">
            <p className="rotulo">
              <span className="riscos"><i /></span>
              {t.imoveis.rotulo(aVenda.length)}
            </p>
            <h2 id="imoveis-t" className="t2">{t.imoveis.titulo}</h2>
            <p className="casas-cta__tipos">{t.imoveis.tipos(m, ap, aVenda.length - m - ap)}</p>
            <p className="lead">{t.imoveis.linhaHome}</p>
            <div className="casas-cta__acoes">
              <a className="btn" href={r.imoveis} data-cta="home-ver-imoveis">{t.imoveis.verTodos(aVenda.length)}</a>
              <a className="btn btn--linha" href={waHref(t.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura">
                {t.imoveis.procura}
              </a>
            </div>
            <p className="pequeno casas-cta__fonte">{t.imoveis.fonte(data)}</p>
          </div>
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
