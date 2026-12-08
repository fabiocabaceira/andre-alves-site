import { Moldura } from '@/components/moldura';
import { FaixaCta } from './faixa-cta';
import { CartaoMontra, FotoImovel, euros } from '@/components/imoveis/cartao-montra';
import { Ampliar } from '@/components/imoveis/ampliar';
import { IconeTelefone, IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdImovel, jsonLdMigalhas, nomeCurtoImovel } from '@/lib/seo';
import { CALC } from '@/lib/calculadoras-nucleo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { imoveis, type Imovel } from '@/content/imoveis';
import { pessoa, zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/** Pressupostos da prestação estimada (defaults validados do kit realtor-landing, references/calculators.md). */
const PRESSUPOSTOS = { entrada: 0.1, anos: 30, euribor: 2.31, spread: 1.2 };

/**
 * Ficha de um imóvel real. Galeria: no computador, uma foto grande e quatro pequenas ao lado; no telemóvel,
 * uma tira que se arrasta com o contador (estrutura própria, não a do computador encolhida).
 * Todas as fotos estão na página (as de baixo carregam só quando chegam perto).
 */
export function PaginaImovel({ lang, imovel: i }: { lang: Lang; imovel: Imovel }) {
  const d = dicionarios[lang];
  const t = d.ficha;
  const r = rotas[lang];
  const titulo = i.titulo[lang];
  const zona = zonas.find((z) => z.slug === i.zona);
  const vendido = i.estado === 'vendido';
  const prest =
    i.preco && !vendido
      ? CALC.simularCredito({ valor: i.preco, entrada: i.preco * PRESSUPOSTOS.entrada, anos: PRESSUPOSTOS.anos, tipo: 'var', euribor: PRESSUPOSTOS.euribor, spread: PRESSUPOSTOS.spread }).prestacao
      : null;
  const semelhantes = imoveis
    .filter((x) => x.slug !== i.slug && x.estado === 'disponivel')
    .sort((a, b) => Number(b.zona === i.zona) - Number(a.zona === i.zona) || Number(b.tipo === i.tipo) - Number(a.tipo === i.tipo))
    .slice(0, 3);
  const num = (v: number) => new Intl.NumberFormat('pt-PT').format(v);
  const linhas: [string, string | undefined][] = [
    [t.ref, i.ref],
    [lang === 'pt' ? 'Tipo' : 'Type', i.tipologia ? `${i.tipoNome[lang]} ${i.tipologia}` : i.tipoNome[lang]],
    [t.quartos, i.quartos ? String(i.quartos) : undefined],
    [t.wc, i.wc ? String(i.wc) : undefined],
    [t.area, i.area ? `${num(i.area)} m²` : undefined],
    [t.terreno, i.terreno ? `${num(i.terreno)} m²` : undefined],
    [t.ano, i.ano ? String(i.ano) : undefined],
    [lang === 'pt' ? 'Garagem' : 'Garage', i.garagem ? `${i.garagem} ${lang === 'pt' ? (i.garagem > 1 ? 'lugares' : 'lugar') : i.garagem > 1 ? 'spaces' : 'space'}` : undefined],
    [t.energia, i.energia],
  ];
  const texto = i.descricao[lang].length ? i.descricao[lang] : i.descricao.pt;
  const lado = i.fotos.slice(1, 5);
  return (
    <Moldura lang={lang} atual={r.imoveis} alternativa={lang === 'pt' ? rotas.en.imovel(i.slug) : rotas.pt.imovel(i.slug)} visita={vendido ? undefined : { texto: d.wa.visita(titulo, i.ref) }}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: d.nav.imoveis, caminho: r.imoveis }, { nome: nomeCurtoImovel(i, lang), caminho: r.imovel(i.slug) }])} />
      <JsonLd dados={jsonLdImovel(i, lang, r.imovel(i.slug))} />
      <article className="ficha">
        <Ampliar imovel={i} lang={lang} />
        <div className="contentor">
          <nav className="ficha__migalhas" aria-label={lang === 'pt' ? 'Migalhas' : 'Breadcrumb'}>
            <a href={r.home}>{d.nav.inicio}</a> / <a href={r.imoveis}>{d.nav.imoveis}</a> / <span aria-current="page">{nomeCurtoImovel(i, lang)}</span>
          </nav>

          <div className="galeria" aria-label={lang === 'pt' ? `Fotografias, ${i.fotos.length}` : `Photos, ${i.fotos.length}`}>
            <div className="galeria__principal">
              <FotoImovel imovel={i} sizes="(min-width: 1000px) 62vw, 100vw" prioridade lang={lang} />
              {vendido && <span className="carimbo carimbo--grande">{d.imoveis.vendido}</span>}
            </div>
            {lado.length > 0 && (
              <div className="galeria__lado">
                {lado.map((n) => (
                  <FotoImovel key={n} imovel={i} n={n} sizes="(min-width: 1000px) 18vw, 46vw" lang={lang} />
                ))}
              </div>
            )}
            <span className="galeria__contador">{i.fotos.length} {lang === 'pt' ? 'fotos' : 'photos'}</span>
          </div>

          <div className="ficha__grelha">
            <div className="ficha__principal">
              <p className="ficha__local">{i.local}</p>
              <h1 className="t2 ficha__titulo">{titulo}</h1>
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
              <section className="ficha__descricao" aria-label={lang === 'pt' ? 'Descrição' : 'Description'}>
                {texto.map((p, k) =>
                  p.startsWith('· ') ? (
                    <p key={k} className="ficha__item">{p.slice(2)}</p>
                  ) : (
                    <p key={k}>{p}</p>
                  ),
                )}
                <p className="pequeno" style={{ marginTop: 22 }}>
                  {lang === 'pt' ? 'Anúncio original no ' : 'Original listing on '}
                  <a className="link" href={i.link} target="_blank" rel="noopener">remax.pt</a>
                  {zona && (
                    <>
                      {' · '}
                      <a className="link" href={r.zona(zona.slug)}>{lang === 'pt' ? `Mais sobre ${zona.nome}` : `More about ${zona.nome}`}</a>
                    </>
                  )}
                </p>
              </section>
              {i.fotos.length > 5 && (
                <div className="galeria-toda">
                  {i.fotos.slice(5).map((n) => (
                    <FotoImovel key={n} imovel={i} n={n} sizes="(min-width: 1000px) 30vw, (min-width: 700px) 50vw, 86vw" lang={lang} />
                  ))}
                </div>
              )}
            </div>

            <aside className="ficha__cartao" data-esconde-fixo>
              <p className="ficha__preco">
                <small>{vendido ? d.imoveis.vendido : t.preco}</small>
                {vendido ? (lang === 'pt' ? 'Vendido pelo André' : 'Sold by André') : i.preco ? euros(i.preco, lang) : d.imoveis.sobConsulta}
              </p>
              <div className="ficha__acoes">
                {vendido ? (
                  <a className="btn" href={`${r.vender}#avaliar`} data-cta="ficha-vendido-avaliar">{d.nav.avaliar}</a>
                ) : (
                  <a className="btn" href={waHref(d.wa.visita(titulo, i.ref))} target="_blank" rel="noopener" data-cta="ficha-visita">
                    <IconeWhatsApp className="wa-ico" /> {t.visita}
                  </a>
                )}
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
                  <a className="link" href={`${r.simulador('credito-habitacao')}?valor=${i.preco}`}>{t.simular}</a>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
      {semelhantes.length > 0 && (
        <section className="pagina-bloco pagina-bloco--nevoa" aria-labelledby="semelhantes-t">
          <div className="contentor">
            <h2 id="semelhantes-t" className="t2">{t.semelhantes}</h2>
            <ul className="grelha-imoveis">
              {semelhantes.map((x) => (
                <CartaoMontra key={x.slug} imovel={x} lang={lang} />
              ))}
            </ul>
            <p style={{ marginTop: 28 }}>
              <a className="btn btn--azul" href={r.imoveis}>{t.voltar}</a>
            </p>
          </div>
        </section>
      )}
      <FaixaCta lang={lang} onde="ficha" />
    </Moldura>
  );
}
