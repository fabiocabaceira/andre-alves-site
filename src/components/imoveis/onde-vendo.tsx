import { Mapa } from './mapa';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { aVenda } from '@/content/imoveis';
import { zonas } from '@/content/site';

/**
 * Onde vendo v6 (30/11/2026, «está muito confuso»). Uma hierarquia só: título e uma linha por cima; o mapa da região é
 * o protagonista (o Portugal pequeno vive como inserção discreta no canto do próprio mapa); ao lado, um índice
 * tipográfico como o de um livro: o nome, uma linha pontilhada fina e o número de casas à direita. Nada de pílulas.
 * Passar o rato numa zona do índice acende o ponto no mapa (regras .zonas:has(...) em home.css).
 */
export function OndeVendo({ lang, id }: { lang: Lang; id?: string }) {
  const t = dicionarios[lang].imoveis;
  const r = rotas[lang];
  const porZona = zonas
    .map((z) => ({ ...z, n: aVenda.filter((i) => i.zona === z.slug).length }))
    .sort((a, b) => b.n - a.n || Number(!!b.principal) - Number(!!a.principal));
  return (
    <div className="zonas onde" id={id}>
      <div className="onde__cabeca">
        <p className="rotulo">
          <span className="riscos"><i /></span>
          {t.mapaRotulo}
        </p>
        <h2 className="t2">{t.mapaTitulo}</h2>
        <p className="lead onde__linha">{t.mapaLinha}</p>
      </div>
      <div className="onde__mapa">
        <Mapa lang={lang} />
      </div>
      <div className="onde__indice">
        <p className="onde__indice-cabeca" aria-hidden="true">
          <span>{lang === 'pt' ? 'Zona' : 'Area'}</span>
          <span>{lang === 'pt' ? 'À venda' : 'For sale'}</span>
        </p>
        <ol className="indice-livro">
          {porZona.map((z) => (
            <li key={z.slug} data-zona={z.slug}>
              <a href={r.zona(z.slug)}>
                <span className="indice-livro__nome">{z.nome}</span>
                <span className="indice-livro__pontos" aria-hidden="true" />
                <span className="indice-livro__n">
                  {z.n > 0 ? z.n : '·'}
                  <span className="so-leitor"> {z.n > 0 ? t.nZona(z.n) : t.semAgora}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
