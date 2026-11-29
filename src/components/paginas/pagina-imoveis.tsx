import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { FiltroImoveis } from '@/components/imoveis/filtro-imoveis';
import { Mapa } from '@/components/imoveis/mapa';
import { IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda, imoveis } from '@/content/imoveis';
import { tp } from '@/content/paginas';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

export function PaginaImoveis({ lang }: { lang: Lang }) {
  const t = tp(lang).imoveis;
  const d = dicionarios[lang];
  const r = rotas[lang];
  const porZona = zonas.map((z) => ({ ...z, n: aVenda.filter((i) => i.zona === z.slug).length }));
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
          <FiltroImoveis imoveis={imoveis} lang={lang} />
        </div>
      </section>
      <section className="pagina-bloco pagina-bloco--nevoa" aria-labelledby="procura-t">
        <div className="contentor zonas zonas--procura">
          <div className="zonas__mapa">
            <Mapa lang={lang} />
          </div>
          <div className="procura">
            <h2 id="procura-t" className="t2">{t.naoEncontrou}</h2>
            <p className="lead" style={{ marginTop: 12 }}>{t.naoEncontrouTexto}</p>
            <div className="procura__acoes">
              <a className="btn btn--azul" href={waHref(d.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura-whatsapp">
                <IconeWhatsApp className="wa-ico" /> {d.imoveis.procura}
              </a>
            </div>
            <p className="procura__rotulo">{t.zonasRotulo}</p>
            <ul className="regua-zonas">
              {porZona.map((z) => (
                <li key={z.slug} data-zona={z.slug}>
                  <a href={r.zona(z.slug)}>
                    <span className="regua-zonas__nome">{z.nome}</span>
                    <span className="regua-zonas__n">{z.n > 0 ? d.imoveis.nZona(z.n) : d.imoveis.semAgora}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FaixaCta lang={lang} onde="imoveis" />
    </Moldura>
  );
}
