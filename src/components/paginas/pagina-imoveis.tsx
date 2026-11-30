import { Moldura } from '@/components/moldura';
import { FaixaCta } from './faixa-cta';
import { Carteira } from '@/components/imoveis/carteira';
import { OndeVendo } from '@/components/imoveis/onde-vendo';
import { IconeWhatsApp } from '@/components/icones';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { montra } from '@/content/imoveis';
import { tp } from '@/content/paginas';
import { waHref } from '@/lib/origem';

/**
 * /imoveis v6 (30/11/2026), no molde do Tomás Marques: entra-se e vêem-se logo as casas. Um título curto, uma linha,
 * os filtros em pílulas com contagem e os cartões grandes com setas para as fotos, tudo no primeiro ecrã.
 * Depois da grelha: onde vendo (mapa e índice) e a faixa «Não encontrou a casa certa?».
 * A ordem das casas é a `montra`: a ordem de luxo escrita à mão (src/content/fotos-escolhidas.ts) e, a seguir, o critério de imoveis.ts.
 */
export function PaginaImoveis({ lang }: { lang: Lang }) {
  const t = tp(lang).imoveis;
  const d = dicionarios[lang];
  const r = rotas[lang];
  return (
    <Moldura lang={lang} atual={r.imoveis} alternativa={lang === 'pt' ? rotas.en.imoveis : rotas.pt.imoveis}>
      <JsonLd dados={jsonLdMigalhas([{ nome: d.nav.inicio, caminho: r.home }, { nome: d.nav.imoveis, caminho: r.imoveis }])} />
      <section className="carteira" aria-labelledby="carteira-t">
        <div className="contentor">
          <nav className="carteira__migalhas" aria-label="Migalhas">
            <a href={r.home}>{d.nav.inicio}</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{d.nav.imoveis}</span>
          </nav>
          <h1 id="carteira-t" className="carteira__titulo">{t.titulo}</h1>
          <p className="carteira__linha">{t.linha}</p>
          <Carteira imoveis={montra} lang={lang} />
        </div>
      </section>
      <section className="pagina-bloco pagina-bloco--nevoa" aria-label={t.zonasRotulo}>
        <div className="contentor">
          <OndeVendo lang={lang} />
        </div>
      </section>
      <section className="pagina-bloco pagina-bloco--rosa procura-bloco" aria-labelledby="procura-t">
        <div className="contentor procura-faixa">
          <div>
            <h2 id="procura-t" className="t2">{t.naoEncontrou}</h2>
            <p className="lead">{t.naoEncontrouTexto}</p>
          </div>
          <a className="btn btn--azul" href={waHref(d.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura-whatsapp">
            <IconeWhatsApp className="wa-ico" /> {d.imoveis.procura}
          </a>
        </div>
      </section>
      <FaixaCta lang={lang} onde="imoveis" />
    </Moldura>
  );
}
