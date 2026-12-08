import { Moldura } from '@/components/moldura';
import { FaixaCta } from './faixa-cta';
import { Foto } from '@/components/foto';
import { IconeInstagram, IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { certificados, fotos, pessoa, premios } from '@/content/site';
import { waHref } from '@/lib/origem';

/**
 * Sobre mim v4 (29/11/2026). Três blocos e o fecho, por esta ordem:
 *   1. topo: quem é, numa frase, e a foto real dele com o troféu na gala Golden Club 2026 a fundir-se no azul (v6);
 *   2. provas: prémios RE/MAX ano a ano e os primeiros lugares no Grupo INN, lado a lado, com uma foto;
 *   3. a terra: Turquel, os patrocínios e o Instagram.
 * Só factos do research/DOSSIER.md. CTA: WhatsApp e avaliação no topo, faixa completa no fim.
 */
export function PaginaSobre({ lang }: { lang: Lang }) {
  const t = tp(lang).sobre;
  const d = dicionarios[lang];
  const r = rotas[lang];
  return (
    <Moldura lang={lang} atual={r.sobre} alternativa={lang === 'pt' ? rotas.en.sobre : rotas.pt.sobre}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: t.migalha, caminho: r.sobre }])} />

      <header className="sobre-topo">
        <div className="contentor sobre-topo__texto">
          <nav className="topo__migalhas" aria-label="Migalhas">
            <a href={r.home}>{d.nav.inicio}</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{t.migalha}</span>
          </nav>
          <h1 className="t1">
            {t.titulo} <em>{t.tituloEm}</em>
          </h1>
          <p className="lead">{t.lead}</p>
          <div className="topo__acoes">
            <a className="btn btn--branco" href={waHref(d.wa.geral)} target="_blank" rel="noopener" data-cta="sobre-topo-whatsapp">
              <IconeWhatsApp className="wa-ico" /> {d.sobre.cta}
            </a>
            <a className="btn btn--linha-clara" href={`${r.vender}#avaliar`} data-cta="sobre-topo-avaliar">
              {d.nav.avaliar}
            </a>
          </div>
        </div>
        <figure className="sobre-topo__foto">
          <Foto nome={fotos.sobre.foto} alt={fotos.sobre.alt} sizes="(min-width: 900px) min(680px, 50vw), 100vw" prioridade />
          <figcaption className="sobre-topo__selo">
            <b>3</b>
            <span>{lang === 'pt' ? 'anos seguidos no Golden Club RE/MAX' : 'years in a row in the RE/MAX Golden Club'}</span>
          </figcaption>
        </figure>
      </header>

      <section className="pagina-bloco pagina-bloco--rosa provas" aria-labelledby="provas-t">
        <div className="contentor">
          <h2 id="provas-t" className="t2">{t.premiosTitulo}</h2>
          <p className="lead provas__lead">{t.premiosLead}</p>
          <div className="provas__grelha">
            <ol className="premios__lista">
              {premios.slice().reverse().map((p) => (
                <li key={p.ano}>
                  <span className="premios__ano">{p.ano}</span>
                  <span>{p.nomes.join(' · ')}</span>
                </li>
              ))}
            </ol>
            <div>
              <h3 className="provas__sub">{t.certificadosTitulo}</h3>
              <ul className="certificados__lista">
                {certificados.map((c) => (
                  <li key={c.pt}>{lang === 'pt' ? c.pt : c.en}</li>
                ))}
              </ul>
            </div>
            <figure className="provas__foto">
              <Foto nome={fotos.goldenClub.foto} alt={fotos.goldenClub.alt} sizes="(min-width: 900px) 300px, 92vw" />
              <figcaption>{lang === 'pt' ? 'Gala Golden & Silver Club RE/MAX 2026, Estoril' : 'RE/MAX Golden & Silver Club 2026 gala, Estoril'}</figcaption>
            </figure>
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
              <IconeInstagram /> {d.redes.seguir} {pessoa.instagramUser}
            </a>
          </div>
          {/* v6 (30/11): só o painel do outdoor, endireitado, como um objeto na secção azul (sem céu, poste nem moldura) */}
          <figure className="comunidade__foto comunidade__foto--painel">
            <Foto nome={fotos.outdoorPainel.foto} alt={fotos.outdoorPainel.alt} sizes="(min-width: 900px) 560px, 92vw" />
          </figure>
        </div>
      </section>
      <FaixaCta lang={lang} onde="sobre" foto={fotos.chaves} />
    </Moldura>
  );
}
