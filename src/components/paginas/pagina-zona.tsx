import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { Mapa } from '@/components/imoveis/mapa';
import { CartaoMontra } from '@/components/imoveis/cartao-montra';
import { IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas } from '@/content/i18n';
import { imoveis } from '@/content/imoveis';
import { tp } from '@/content/paginas';
import { zonas, type Zona } from '@/content/site';
import { waHref } from '@/lib/origem';

/** Página de zona (SEO local): «vender casa em X». Só factos: as localidades vêm das legendas dele. */
export function PaginaZona({ zona: z }: { zona: Zona }) {
  const t = tp('pt').zona;
  const d = dicionarios.pt;
  const r = rotas.pt;
  const daqui = imoveis.filter((i) => i.zona === z.slug);
  return (
    <Moldura lang="pt" atual={r.imoveis}>
      <JsonLd dados={jsonLdMigalhas([{ nome: 'Início', caminho: r.home }, { nome: d.nav.imoveis, caminho: r.imoveis }, { nome: z.nome, caminho: r.zona(z.slug) }])} />
      <Topo
        migalhas={[{ nome: 'Início', href: r.home }, { nome: d.nav.imoveis, href: r.imoveis }, { nome: z.nome }]}
        titulo={t.titulo(z.nome)}
        tituloEm={`${z.nome}.`}
        lead={t.lead(z.nome)}
        acoes={
          <>
            <a className="btn" href={`${r.vender}#avaliar`} data-cta={`zona-${z.slug}-avaliar`}>{d.hero.cta}</a>
            <a className="btn btn--linha-clara" href={waHref(`Olá André, tenho uma casa em ${z.nome} e gostava de falar consigo.`)} target="_blank" rel="noopener" data-cta={`zona-${z.slug}-whatsapp`}>
              <IconeWhatsApp className="wa-ico" /> WhatsApp
            </a>
          </>
        }
      />
      <section className="pagina-bloco">
        <div className="contentor zonas">
          <Mapa lang="pt" destaque={z.slug} />
          <div>
            <h2 className="t3">{t.locais}</h2>
            <ul className="locais">
              {z.locais.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <h2 className="t3" style={{ marginTop: 34 }}>{t.outras}</h2>
            <ul className="lista-zonas">
              {zonas
                .filter((x) => x.slug !== z.slug)
                .map((x) => (
                  <li key={x.slug}><a href={r.zona(x.slug)}>{x.nome}</a></li>
                ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="pagina-bloco pagina-bloco--nevoa" aria-labelledby="zona-imoveis-t">
        <div className="contentor">
          <h2 id="zona-imoveis-t" className="t2">{t.imoveis(z.nome)}</h2>
          {daqui.length ? (
            <>
              {daqui.some((i) => i.exemplo) && <p className="nota-exemplo">{d.imoveis.exemplo}</p>}
              <ul className="montra montra--grelha">
                {daqui.map((i) => (
                  <CartaoMontra key={i.slug} imovel={i} lang="pt" />
                ))}
              </ul>
            </>
          ) : (
            <p className="vazio">{t.semImoveis}</p>
          )}
          <p style={{ marginTop: 26 }}>
            <a className="btn btn--azul" href={waHref(d.wa.procura)} target="_blank" rel="noopener" data-cta={`zona-${z.slug}-procura`}>{d.imoveis.procura}</a>
          </p>
        </div>
      </section>
      <FaixaCta lang="pt" onde={`zona-${z.slug}`} />
    </Moldura>
  );
}
