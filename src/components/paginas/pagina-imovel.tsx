import { Moldura } from '@/components/moldura';
import { FaixaCta } from './faixa-cta';
import { CasaIlustrada } from '@/components/imoveis/casa-ilustrada';
import { CartaoMontra, euros } from '@/components/imoveis/cartao-montra';
import { IconeTelefone, IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { CALC } from '@/lib/calculadoras-nucleo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { imoveis, type Imovel } from '@/content/imoveis';
import { pessoa, zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/** Pressupostos da prestação estimada (defaults validados do kit realtor-landing, references/calculators.md). */
const PRESSUPOSTOS = { entrada: 0.1, anos: 30, euribor: 2.31, spread: 1.2 };

export function PaginaImovel({ lang, imovel: i }: { lang: Lang; imovel: Imovel }) {
  const d = dicionarios[lang];
  const t = d.ficha;
  const r = rotas[lang];
  const titulo = i.titulo[lang];
  const zona = zonas.find((z) => z.slug === i.zona);
  const prest = i.preco
    ? CALC.simularCredito({ valor: i.preco, entrada: i.preco * PRESSUPOSTOS.entrada, anos: PRESSUPOSTOS.anos, tipo: 'var', euribor: PRESSUPOSTOS.euribor, spread: PRESSUPOSTOS.spread }).prestacao
    : null;
  const semelhantes = imoveis.filter((x) => x.slug !== i.slug).slice(0, 3);
  const linhas: [string, string | undefined][] = [
    [t.ref, i.ref],
    [t.quartos, i.quartos ? String(i.quartos) : undefined],
    [t.wc, i.wc ? String(i.wc) : undefined],
    [t.area, i.area ? `${i.area} m²` : undefined],
    [t.terreno, i.terreno ? `${new Intl.NumberFormat('pt-PT').format(i.terreno)} m²` : undefined],
    [t.ano, i.ano ? String(i.ano) : undefined],
    [t.energia, i.energia],
  ];
  const estado = i.estado === 'reservado' ? d.imoveis.reservado : i.estado === 'vendido' ? d.imoveis.vendido : null;
  return (
    <Moldura lang={lang} atual={r.imoveis} alternativa={lang === 'pt' ? rotas.en.imovel(i.slug) : rotas.pt.imovel(i.slug)} visita={{ texto: d.wa.visita(titulo, i.ref) }}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: d.nav.imoveis, caminho: r.imoveis }, { nome: titulo, caminho: r.imovel(i.slug) }])} />
      <article className="ficha">
        <div className="contentor">
          <nav className="ficha__migalhas" aria-label="Migalhas">
            <a href={r.home}>{d.nav.inicio}</a> / <a href={r.imoveis}>{d.nav.imoveis}</a> / <span aria-current="page">{i.ref}</span>
          </nav>
          {i.exemplo && <p className="ficha__aviso" role="note">{t.aviso}</p>}
          <section className="ficha__grelha" aria-label={titulo}>
            <div className="ficha__galeria">
              <div className="ficha__img">
                <CasaIlustrada tipo={i.ilustracao} titulo={titulo} prioridade />
                {estado && <span className="ficha__estado">{estado}</span>}
              </div>
            </div>
            <aside className="ficha__cartao" data-esconde-fixo>
              <p className="ficha__local">{i.local}</p>
              <h1 className="t2 ficha__titulo">{titulo}</h1>
              <p className="ficha__preco">
                <small>{t.preco}</small>
                {i.preco ? euros(i.preco, lang) : d.imoveis.sobConsulta}
              </p>
              <div className="ficha__acoes">
                <a className="btn" href={waHref(d.wa.visita(titulo, i.ref))} target="_blank" rel="noopener" data-cta="ficha-visita">
                  <IconeWhatsApp className="wa-ico" /> {t.visita}
                </a>
                <a className="btn btn--linha" href={`tel:${pessoa.telefoneE164}`} data-cta="ficha-ligar">
                  <IconeTelefone /> {t.ligar}
                </a>
              </div>
              {prest !== null && (
                <div className="ficha__prestacao">
                  <p>
                    <small>{t.prestacao}</small>
                    <strong>{euros(Math.round(prest), lang)}</strong>
                    <span>{lang === 'pt' ? '/mês' : '/month'}</span>
                  </p>
                  <p className="pequeno">{t.prestacaoNota}</p>
                  <a className="link" href={`/simuladores/credito-habitacao/?valor=${i.preco}`}>{t.simular}</a>
                </div>
              )}
            </aside>
          </section>

          <div className="ficha__corpo">
            <section aria-labelledby="carac-t">
              <h2 id="carac-t" className="t3">{t.caracteristicas}</h2>
              <dl className="ficha__dados">
                {linhas
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
              </dl>
              <ul className="ficha__destaques">
                {i.destaques[lang].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
            <section className="ficha__descricao">
              <p className="lead">{i.descricao[lang]}</p>
              <div className="topo__acoes">
                <a className="btn" href={waHref(d.wa.visita(titulo, i.ref))} target="_blank" rel="noopener" data-cta="ficha-descricao-visita">
                  <IconeWhatsApp className="wa-ico" /> {t.visita}
                </a>
              </div>
              {zona && (
                <p className="pequeno" style={{ marginTop: 18 }}>
                  <a className="link" href={r.zona(zona.slug)}>{lang === 'pt' ? `Mais sobre ${zona.nome}` : `More about ${zona.nome}`}</a>
                </p>
              )}
            </section>
          </div>
        </div>
      </article>
      <section className="pagina-bloco pagina-bloco--nevoa" aria-labelledby="semelhantes-t">
        <div className="contentor">
          <h2 id="semelhantes-t" className="t2">{t.semelhantes}</h2>
          <ul className="montra montra--grelha">
            {semelhantes.map((x) => (
              <CartaoMontra key={x.slug} imovel={x} lang={lang} />
            ))}
          </ul>
          <p style={{ marginTop: 28 }}>
            <a className="btn btn--azul" href={r.imoveis}>{t.voltar}</a>
          </p>
        </div>
      </section>
      <FaixaCta lang={lang} onde="ficha" />
    </Moldura>
  );
}
