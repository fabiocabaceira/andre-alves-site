import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { JsonLd, jsonLdMigalhas } from '@/lib/seo';
import { rotas } from '@/content/i18n';
import { tp } from '@/content/paginas';

/** Moldura comum às páginas dos simuladores (só em PT: as tabelas e as regras são portuguesas). */
export function PaginaSimulador({ slug, titulo, lead, children }: { slug?: string; titulo: string; lead: string; children: React.ReactNode }) {
  const t = tp('pt').simuladores;
  const r = rotas.pt;
  const migalhas = [{ nome: 'Início', href: r.home }, { nome: t.migalha, href: slug ? r.simuladores : undefined }, ...(slug ? [{ nome: titulo }] : [])];
  return (
    <Moldura lang="pt" atual={r.simuladores}>
      <JsonLd dados={jsonLdMigalhas(migalhas.map((m) => ({ nome: m.nome, caminho: m.href || (slug ? `/simuladores/${slug}/` : r.simuladores) })))} />
      <Topo migalhas={migalhas} titulo={slug ? titulo : t.titulo} tituloEm={slug ? undefined : t.tituloEm} lead={lead} />
      <section className="pagina-bloco pagina-bloco--nevoa">
        <div className="contentor">{children}</div>
      </section>
      {slug && (
        <nav className="pagina-bloco outros-sim" aria-label="Outros simuladores">
          <div className="contentor">
            <ul className="sim-cartoes sim-cartoes--pequenos">
              {t.cartoes
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <li key={c.slug}>
                    <a href={`/simuladores/${c.slug}/`}>
                      <strong>{c.t}</strong>
                      <span>{c.x}</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </nav>
      )}
      <FaixaCta lang="pt" onde={slug ? `sim-${slug}` : 'simuladores'} />
    </Moldura>
  );
}
