import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { rotas, type Lang, type SlugSimulador } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { fotos } from '@/content/site';

/** Moldura comum às páginas dos simuladores, em PT e em EN (as tabelas e as regras são as portuguesas). */
export function PaginaSimulador({ slug, titulo, lead, lang = 'pt', children }: { slug?: SlugSimulador; titulo: string; lead: string; lang?: Lang; children: React.ReactNode }) {
  const t = tp(lang).simuladores;
  const r = rotas[lang];
  const outra = lang === 'pt' ? rotas.en : rotas.pt;
  const aqui = slug ? r.simulador(slug) : r.simuladores;
  const migalhas = [{ nome: lang === 'pt' ? 'Início' : 'Home', href: r.home }, { nome: t.migalha, href: slug ? r.simuladores : undefined }, ...(slug ? [{ nome: titulo }] : [])];
  return (
    <Moldura lang={lang} atual={r.simuladores} alternativa={slug ? outra.simulador(slug) : outra.simuladores}>
      <JsonLd dados={jsonLdMigalhas(migalhas.map((m) => ({ nome: m.nome, caminho: m.href || aqui })))} />
      <Topo migalhas={migalhas} titulo={slug ? titulo : t.titulo} tituloEm={slug ? undefined : t.tituloEm} lead={lead} foto={{ nome: fotos.pensar.foto, alt: fotos.pensar.alt, soComputador: true }} />
      <section className="pagina-bloco pagina-bloco--nevoa">
        <div className="contentor">{children}</div>
      </section>
      {slug && (
        <nav className="pagina-bloco outros-sim" aria-label={lang === 'pt' ? 'Outros simuladores' : 'Other calculators'}>
          <div className="contentor">
            <ul className="sim-cartoes sim-cartoes--pequenos">
              {t.cartoes
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <li key={c.slug}>
                    <a href={r.simulador(c.slug as SlugSimulador)}>
                      <strong>{c.t}</strong>
                      <span>{c.x}</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      )}
      <FaixaCta lang={lang} onde={slug ? `sim-${slug}` : 'simuladores'} />
    </Moldura>
  );
}
