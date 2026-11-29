import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { FiltroImoveis } from '@/components/imoveis/filtro-imoveis';
import { Mapa } from '@/components/imoveis/mapa';
import { IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { imoveis } from '@/content/imoveis';
import { tp } from '@/content/paginas';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

export function PaginaImoveis({ lang }: { lang: Lang }) {
  const t = tp(lang).imoveis;
  const d = dicionarios[lang];
  const r = rotas[lang];
  return (
    <Moldura lang={lang} atual={r.imoveis} alternativa={lang === 'pt' ? rotas.en.imoveis : rotas.pt.imoveis}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: d.nav.imoveis, caminho: r.imoveis }])} />
      <Topo
        migalhas={[{ nome: d.nav.inicio, href: r.home }, { nome: d.nav.imoveis }]}
        titulo={t.titulo}
        lead={t.lead}
        acoes={
          <a className="btn btn--branco" href={waHref(d.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-topo-procura">
            <IconeWhatsApp className="wa-ico" /> {d.imoveis.procura}
          </a>
        }
      />
      <section className="pagina-bloco">
        <div className="contentor">
          {imoveis.some((i) => i.exemplo) && <p className="nota-exemplo">{d.imoveis.exemplo}</p>}
          <FiltroImoveis imoveis={imoveis} lang={lang} />
        </div>
      </section>
      <section className="pagina-bloco pagina-bloco--nevoa" aria-labelledby="procura-t">
        <div className="contentor zonas">
          <Mapa lang={lang} />
          <div>
            <h2 id="procura-t" className="t2">{t.naoEncontrou}</h2>
            <p className="lead" style={{ marginTop: 12 }}>{t.naoEncontrouTexto}</p>
            <div className="topo__acoes">
              <a className="btn btn--azul" href={waHref(d.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura-whatsapp">
                <IconeWhatsApp className="wa-ico" /> {d.imoveis.procura}
              </a>
            </div>
            <ul className="lista-zonas">
              {zonas.map((z) => (
                <li key={z.slug}><a href={r.zona(z.slug)}>{z.nome}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FaixaCta lang={lang} onde="imoveis" />
    </Moldura>
  );
}
