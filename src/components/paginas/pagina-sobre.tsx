import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { Foto } from '@/components/foto';
import { IconeInstagram, IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { certificados, fotos, pessoa, premios } from '@/content/site';
import { waHref } from '@/lib/origem';

export function PaginaSobre({ lang }: { lang: Lang }) {
  const t = tp(lang).sobre;
  const d = dicionarios[lang];
  const r = rotas[lang];
  return (
    <Moldura lang={lang} atual={r.sobre} alternativa={lang === 'pt' ? rotas.en.sobre : rotas.pt.sobre}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: t.migalha, caminho: r.sobre }])} />
      <Topo
        migalhas={[{ nome: d.nav.inicio, href: r.home }, { nome: t.migalha }]}
        titulo={t.titulo}
        tituloEm={t.tituloEm}
        lead={t.lead}
        foto={{ nome: fotos.sobre.foto, alt: fotos.sobre.alt }}
        acoes={
          <a className="btn btn--branco" href={waHref(d.wa.geral)} target="_blank" rel="noopener" data-cta="sobre-topo-whatsapp">
            <IconeWhatsApp className="wa-ico" /> {d.sobre.cta}
          </a>
        }
      />

      <section className="pagina-bloco citacao" aria-label={lang === 'pt' ? 'Objetivo' : 'Goal'}>
        <div className="contentor">
          <p className="citacao__texto">{t.objetivo}</p>
          <p className="citacao__quem">{pessoa.nome} · {pessoa.assinatura}</p>
        </div>
      </section>

      <section className="pagina-bloco pagina-bloco--nevoa premios" aria-labelledby="premios-t">
        <div className="contentor premios__grelha">
          <div>
            <h2 id="premios-t" className="t2">{t.premiosTitulo}</h2>
            <p className="lead" style={{ marginTop: 12 }}>{t.premiosLead}</p>
            <ol className="premios__lista">
              {premios.slice().reverse().map((p) => (
                <li key={p.ano}>
                  <span className="premios__ano">{p.ano}</span>
                  <span>{p.nomes.join(' · ')}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="premios__fotos">
            <Foto nome={fotos.goldenClub.foto} alt={fotos.goldenClub.alt} sizes="(min-width: 900px) 300px, 46vw" />
            <Foto nome={fotos.trofeu.foto} alt={fotos.trofeu.alt} sizes="(min-width: 900px) 300px, 46vw" />
          </div>
        </div>
      </section>

      <section className="pagina-bloco certificados" aria-labelledby="cert-t">
        <div className="contentor certificados__grelha">
          <figure className="certificados__foto">
            <Foto nome={fotos.certificados.foto} alt={fotos.certificados.alt} sizes="(min-width: 900px) 460px, 92vw" />
          </figure>
          <div>
            <h2 id="cert-t" className="t2">{t.certificadosTitulo}</h2>
            <ul className="certificados__lista">
              {certificados.map((c) => (
                <li key={c.pt}>{lang === 'pt' ? c.pt : c.en}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pagina-bloco pagina-bloco--noite comunidade" aria-labelledby="com-t">
        <div className="contentor comunidade__grelha">
          <div>
            <h2 id="com-t" className="t2">{t.comunidadeTitulo}</h2>
            <p className="lead" style={{ marginTop: 14 }}>{t.comunidade}</p>
            <blockquote className="comunidade__marca">
              <p>{t.marca}</p>
            </blockquote>
            <a className="btn btn--branco" href={pessoa.instagram} target="_blank" rel="noopener" data-cta="sobre-instagram">
              <IconeInstagram /> {d.redes.seguir}
            </a>
          </div>
          <figure className="comunidade__foto">
            <Foto nome={fotos.outdoorTurquel.foto} alt={fotos.outdoorTurquel.alt} sizes="(min-width: 900px) 480px, 92vw" />
          </figure>
        </div>
      </section>
      <FaixaCta lang={lang} onde="sobre" />
    </Moldura>
  );
}
