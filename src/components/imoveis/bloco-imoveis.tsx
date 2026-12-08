import { OndeVendo } from './onde-vendo';
import { FotoImovel } from './cartao-montra';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda, lido, imovelPorSlug, type Imovel } from '@/content/imoveis';
import { LEQUE } from '@/content/fotos-escolhidas';
import { zonas } from '@/content/site';
import { waHref } from '@/lib/origem';

/**
 * Imóveis na home v3 (29/11/2026, «não tem de haver os imóveis na landing, e sim botões para a página de imóveis»):
 * nada de montra aqui. Um bloco de tipografia com o número de casas à venda, o que são, e dois botões (ver as casas,
 * dizer o que procura), com um leque de três fotografias (v6). Logo a seguir, onde ele vende (OndeVendo).
 */
export function BlocoImoveis({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  // os três cartões do leque: escolhidos à mão, casa e foto (fotos-escolhidas.ts); só entram se ainda estiverem à venda
  const leque = LEQUE.map((e) => ({ ...e, i: imovelPorSlug(e.slug) }))
    .filter((e): e is typeof e & { i: Imovel } => !!e.i && e.i.estado === 'disponivel' && e.i.fotos.includes(e.foto));
  const nomeZona = (slug: string) => zonas.find((z) => z.slug === slug)?.nome ?? '';
  const data = new Date(lido).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', { day: 'numeric', month: 'long' });
  const m = aVenda.filter((i) => i.tipo === 'moradia').length;
  const ap = aVenda.filter((i) => i.tipo === 'apartamento').length;
  return (
    <section className="bloco-imoveis" id="imoveis" aria-labelledby="imoveis-t">
      <div className="contentor">
        <div className="casas-cta">
          <a className="casas-cta__n" href={r.imoveis} aria-hidden="true" tabIndex={-1}>{aVenda.length}</a>
          <div className="casas-cta__texto">
            <p className="rotulo">
              <span className="riscos"><i /></span>
              {t.imoveis.rotulo(aVenda.length)}
            </p>
            <h2 id="imoveis-t" className="t2">{t.imoveis.titulo}</h2>
            <p className="casas-cta__tipos">{t.imoveis.tipos(m, ap, aVenda.length - m - ap)}</p>
            <p className="lead">{t.imoveis.linhaHome}</p>
            <div className="casas-cta__acoes">
              <a className="btn" href={r.imoveis} data-cta="home-ver-imoveis">{t.imoveis.verTodos(aVenda.length)}</a>
              <a className="btn btn--linha" href={waHref(t.wa.procura)} target="_blank" rel="noopener" data-cta="imoveis-procura">
                {t.imoveis.procura}
              </a>
            </div>
            <p className="pequeno casas-cta__fonte">{t.imoveis.fonte(data)}</p>
          </div>
          {/* v6 (30/11): um leque de três fotografias das melhores casas dele, só com a zona. Não é montra: cada
              cartão leva à página dos imóveis. Abre-se um pouco com o scroll (view timeline, nunca prende a página). */}
          <ul className="leque" aria-label={lang === 'pt' ? 'Algumas casas à venda' : 'Some homes for sale'}>
            {leque.map(({ i, foto, projeto }, n) => (
              <li key={i.slug} className="leque__cartao" style={{ '--pos': [0, -1, 1][n], '--abs': n ? 1 : 0, zIndex: 3 - n } as React.CSSProperties}>
                <a href={r.imoveis} data-cta={`home-leque-${n + 1}`}>
                  <FotoImovel imovel={i} n={foto} sizes="(min-width: 900px) 260px, 40vw" lang={lang} />
                  <span className="leque__zona">{nomeZona(i.zona)}</span>
                  {projeto && <span className="leque__projeto">{lang === 'pt' ? 'Imagem do projeto' : 'Project render'}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <OndeVendo lang={lang} id="zonas" />
      </div>
    </section>
  );
}
