import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { Testemunhos } from './testemunhos';
import { Avaliar } from '@/components/avaliacao/avaliar';
import { Foto } from '@/components/foto';
import { Contador } from '@/components/home/contador';
import { IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { fotos, numeros } from '@/content/site';
import { waHref } from '@/lib/origem';

export function PaginaVender({ lang }: { lang: Lang }) {
  const t = tp(lang).vender;
  const d = dicionarios[lang];
  const r = rotas[lang];
  return (
    <Moldura lang={lang} atual={r.vender} alternativa={lang === 'pt' ? rotas.en.vender : rotas.pt.vender}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: t.migalha, caminho: r.vender }])} />
      <Topo
        migalhas={[{ nome: d.nav.inicio, href: r.home }, { nome: t.migalha }]}
        titulo={t.titulo}
        tituloEm={t.tituloEm}
        lead={t.lead}
        foto={{ nome: fotos.outdoor.foto, alt: fotos.outdoor.alt }}
        acoes={
          <>
            <a className="btn" href="#avaliar" data-cta="vender-topo-avaliar">{d.hero.cta}</a>
            <a className="btn btn--linha-clara" href={waHref(d.wa.geral)} target="_blank" rel="noopener" data-cta="vender-topo-whatsapp">
              <IconeWhatsApp className="wa-ico" /> WhatsApp
            </a>
          </>
        }
      />

      <section className="pagina-bloco metodo" aria-labelledby="metodo-t">
        <div className="contentor">
          <h2 id="metodo-t" className="t2">{t.metodoTitulo}</h2>
          <ol className="metodo__lista">
            {t.metodo.map((m) => (
              <li key={m.n}>
                <span className="metodo__n" aria-hidden="true">{m.n}</span>
                <h3 className="metodo__t">{m.t}</h3>
                <p>{m.x}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Avaliar lang={lang} />

      <section className="pagina-bloco pagina-bloco--nevoa vender-prova" aria-labelledby="prova-t">
        <div className="contentor prova__grelha">
          <div>
            <h2 id="prova-t" className="t2">{t.provaTitulo}</h2>
            <ul className="numeros numeros--claro">
              {numeros.map((n) => (
                <li key={n.pt}>
                  <strong><Contador valor={n.valor} formato={n.formato} lang={lang} /></strong>
                  <span>
                    {lang === 'pt' ? n.pt : n.en}
                    <small>{n.quando[lang]}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="prova__foto">
            <Foto nome={fotos.montra.foto} alt={fotos.montra.alt} sizes="(min-width: 900px) 520px, 92vw" />
            <figcaption>{t.montraLegenda}</figcaption>
          </figure>
        </div>
      </section>

      <Testemunhos titulo={t.testemunhosTitulo} />
      <FaixaCta lang={lang} onde="vender" />
    </Moldura>
  );
}
