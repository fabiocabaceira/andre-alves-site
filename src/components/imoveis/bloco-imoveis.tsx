import { CartaoMontra } from './cartao-montra';
import { Mapa } from './mapa';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { imoveis } from '@/content/imoveis';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/** Imóveis: bloco à parte, com moldura e fundo próprios (regra realtor-landing), montra + mapa das zonas. */
export function BlocoImoveis({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const contagem = (slug: string) => imoveis.filter((i) => i.zona === slug && !i.exemplo).length;
  return (
    <section className="bloco-imoveis" id="imoveis" aria-labelledby="imoveis-t">
      <div className="painel">
        <div className="contentor">
          <div className="painel__cabeca">
            <div>
              <h2 id="imoveis-t" className="t2">{t.imoveis.titulo}</h2>
              <p className="lead" style={{ marginTop: 12 }}>{t.imoveis.linha}</p>
              {imoveis.some((i) => i.exemplo) && <p className="nota-exemplo">{t.imoveis.exemplo}</p>}
            </div>
          </div>
          <ul className="montra">
            {imoveis.slice(0, 3).map((i) => (
              <CartaoMontra key={i.slug} imovel={i} lang={lang} />
            ))}
          </ul>
          <div className="painel__acoes">
            <a className="btn btn--azul" href={r.imoveis}>{t.imoveis.verTodos}</a>
            <a className="btn btn--linha" href={waHref(t.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura">
              {t.imoveis.procura}
            </a>
          </div>

          <div className="zonas">
            <Mapa lang={lang} />
            <div>
              <h3 className="t2">{t.imoveis.mapaTitulo}</h3>
              <p className="lead" style={{ marginTop: 12 }}>{t.imoveis.mapaLinha}</p>
              <ul className="lista-zonas">
                {zonas.map((z) => (
                  <li key={z.slug}>
                    <a href={r.zona(z.slug)}>
                      {z.nome}
                      {contagem(z.slug) > 0 && <small>{contagem(z.slug)}</small>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
