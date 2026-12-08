import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotoImovel, type Imovel } from '@/content/imoveis';
import { IconeArea, IconeBanho, IconeFotos, IconeLocal, IconeQuarto, IconeSeta } from '@/components/icones';

export const euros = (v: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v);

/** Alt de uma foto de imóvel: título e localidade (sem repetir o que o título já diz) e o número da foto. */
export function altImovel(i: Imovel, lang: Lang, n: number) {
  const titulo = i.titulo[lang];
  const local = i.local.includes(i.concelho) ? i.local : `${i.local}, ${i.concelho}`;
  const sitio = titulo.includes(i.local) ? (titulo.includes(i.concelho) ? '' : i.concelho) : local;
  return `${titulo}${sitio ? `, ${sitio}` : ''}, ${lang === 'pt' ? 'fotografia' : 'photo'} ${n + 1}`;
}

/** «1 quarto», «2 quartos». */
export const contagem = (v: number, um: string, varios: string) => (v === 1 ? um : varios);

/** Foto de um imóvel (real, do anúncio dele no remax.pt). A capa leva AVIF; as outras só WebP. */
export function FotoImovel({ imovel: i, n: nPedido, sizes, prioridade, className, lang = 'pt' }: { imovel: Imovel; n?: number; sizes: string; prioridade?: boolean; className?: string; lang?: Lang }) {
  const n = nPedido ?? i.fotos[0]; // sem número, a capa (que pode ter sido escolhida à mão)
  const p = i.proporcoes[n] || 1.5;
  const set = (ext: 'webp' | 'avif') => `${fotoImovel(i, n, 640, ext)} 640w, ${fotoImovel(i, n, 1280, ext)} 1280w`;
  return (
    <picture>
      {n === 0 && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={fotoImovel(i, n, 640)}
        alt={altImovel(i, lang, n)}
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
 * Cartão v3 (29/11/2026, «cartões de casas muito melhores»): a fotografia grande com cantos suaves, por cima dela só o
 * tipo (T2, Moradia) e quantas fotos tem; por baixo o sítio, o título em duas linhas, uma régua de ícones da mesma
 * família (quartos, casas de banho, área) e o preço com «Ver casa». O vermelho só no carimbo VENDIDO.
 */
export function CartaoMontra({ imovel: i, lang, nivel = 'h3' }: { imovel: Imovel; lang: Lang; nivel?: 'h2' | 'h3' }) {
  const H = nivel;
  const t = dicionarios[lang].imoveis;
  const vendido = i.estado === 'vendido';
  const tipo = i.tipologia ? `${i.tipoNome[lang]} ${i.tipologia}` : i.tipoNome[lang];
  const area = i.area ? i.area : i.terreno;
  const n = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB');
  return (
    <li className="cartao" data-estado={i.estado}>
      <a href={rotas[lang].imovel(i.slug)}>
        <span className="cartao__img">
          <FotoImovel imovel={i} sizes="(min-width: 1100px) 400px, (min-width: 700px) 46vw, 92vw" lang={lang} />
          <span className="cartao__tipo">{tipo}</span>
          {i.fotos.length > 1 && (
            <span className="cartao__nfotos">
              <IconeFotos /> {i.fotos.length}
            </span>
          )}
          {vendido && <span className="carimbo">{t.vendido}</span>}
        </span>
        <span className="cartao__corpo">
          <span className="cartao__local">
            <IconeLocal /> {i.local.includes(i.concelho) ? i.local : `${i.local}, ${i.concelho}`}
          </span>
          <H className="cartao__titulo">{i.titulo[lang]}</H>
          <span className="cartao__specs">
            {!!i.quartos && (
              <span title={lang === 'pt' ? 'Quartos' : 'Bedrooms'}>
                <IconeQuarto /> {i.quartos}
                <span className="so-leitor"> {lang === 'pt' ? contagem(i.quartos, 'quarto', 'quartos') : contagem(i.quartos, 'bedroom', 'bedrooms')}</span>
              </span>
            )}
            {!!i.wc && (
              <span title={lang === 'pt' ? 'Casas de banho' : 'Bathrooms'}>
                <IconeBanho /> {i.wc}
                <span className="so-leitor"> {lang === 'pt' ? contagem(i.wc, 'casa de banho', 'casas de banho') : contagem(i.wc, 'bathroom', 'bathrooms')}</span>
              </span>
            )}
            {!!area && (
              <span title={lang === 'pt' ? 'Área' : 'Area'}>
                <IconeArea /> {n.format(area)} m²
              </span>
            )}
          </span>
          <span className="cartao__base">
            <span className="cartao__preco">{vendido ? t.vendido : i.preco ? euros(i.preco, lang) : t.sobConsulta}</span>
            <span className="cartao__ver">
              {t.detalhes} <IconeSeta />
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}
