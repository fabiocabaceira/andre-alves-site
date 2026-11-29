import { CasaIlustrada } from './casa-ilustrada';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import type { Imovel } from '@/content/imoveis';

export const euros = (v: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

/** O cartão da montra: como as fichas penduradas na montra da agência (faixa VENDE no topo, moldura azul). */
export function CartaoMontra({ imovel: i, lang, nivel = 'h3' }: { imovel: Imovel; lang: Lang; nivel?: 'h2' | 'h3' }) {
  const H = nivel;
  const t = dicionarios[lang].imoveis;
  const faixa = i.estado === 'reservado' ? t.reservado : i.estado === 'vendido' ? t.vendido : lang === 'pt' ? 'VENDE' : 'FOR SALE';
  const titulo = i.titulo[lang];
  return (
    <li className="ficha-montra" data-estado={i.estado}>
      <a href={rotas[lang].imovel(i.slug)}>
        <span className="ficha-montra__faixa">
          {faixa.toUpperCase()}
          <small>{i.exemplo ? t.exemploSelo : `Ref. ${i.ref}`}</small>
        </span>
        <span className="ficha-montra__img">
          <CasaIlustrada tipo={i.ilustracao} titulo={titulo} />
        </span>
        <span className="ficha-montra__corpo">
          <H className="ficha-montra__titulo">{titulo}</H>
          <span className="ficha-montra__local">{i.local}</span>
          <span className="ficha-montra__preco">{i.preco ? euros(i.preco, lang) : t.sobConsulta}</span>
          <span className="ficha-montra__meta">
            {i.quartos ? <span>{i.quartos} {t.quartos}</span> : null}
            {i.area ? <span>{i.area} m²</span> : i.terreno ? <span>{i.terreno} m²</span> : null}
          </span>
        </span>
      </a>
    </li>
  );
}
