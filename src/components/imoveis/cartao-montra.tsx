import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotoImovel, type Imovel } from '@/content/imoveis';

export const euros = (v: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

/** Foto de um imóvel (real, do anúncio dele no remax.pt). A capa leva AVIF; as outras só WebP. */
export function FotoImovel({ imovel: i, n = 0, sizes, prioridade, className }: { imovel: Imovel; n?: number; sizes: string; prioridade?: boolean; className?: string }) {
  const p = i.proporcoes[n] || 1.5;
  const set = (ext: 'webp' | 'avif') => `${fotoImovel(i, n, 640, ext)} 640w, ${fotoImovel(i, n, 1280, ext)} 1280w`;
  return (
    <picture>
      {n === 0 && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={fotoImovel(i, n, 640)}
        alt={`${i.titulo.pt}, fotografia ${n + 1}`}
        width={1280}
        height={Math.round(1280 / p)}
        loading={prioridade ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={prioridade ? 'high' : 'auto'}
        className={className}
      />
    </picture>
  );
}

/**
 * Cartão da montra v2: a fotografia manda, o texto é pouco e arrumado (como no site do Tomás Marques).
 * O vermelho só aparece num sítio: o carimbo VENDIDO.
 */
export function CartaoMontra({ imovel: i, lang, nivel = 'h3' }: { imovel: Imovel; lang: Lang; nivel?: 'h2' | 'h3' }) {
  const H = nivel;
  const t = dicionarios[lang].imoveis;
  const vendido = i.estado === 'vendido';
  const linha = [i.tipologia ? `${i.tipoNome[lang]} ${i.tipologia}` : i.tipoNome[lang], i.area ? `${i.area} m²` : i.terreno ? `${new Intl.NumberFormat('pt-PT').format(i.terreno)} m²` : null]
    .filter(Boolean)
    .join(' · ');
  return (
    <li className="cartao" data-estado={i.estado}>
      <a href={rotas[lang].imovel(i.slug)}>
        <span className="cartao__img">
          <FotoImovel imovel={i} sizes="(min-width: 1100px) 400px, (min-width: 700px) 46vw, 88vw" />
          {vendido && <span className="carimbo">{t.vendido}</span>}
        </span>
        <span className="cartao__corpo">
          <span className="cartao__local">{i.local}</span>
          <H className="cartao__titulo">{i.titulo[lang]}</H>
          <span className="cartao__base">
            <span className="cartao__preco">{vendido ? t.vendido : i.preco ? euros(i.preco, lang) : t.sobConsulta}</span>
            <span className="cartao__meta">{linha}</span>
          </span>
        </span>
      </a>
    </li>
  );
}
