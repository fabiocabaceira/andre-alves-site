import manifesto from '@/content/fotos.json';

type Manifesto = Record<string, { larguras: number[]; proporcao: number; alfa: boolean }>;
const M = manifesto as Manifesto;

type Props = {
  nome: string;
  alt: string;
  sizes: string;
  className?: string;
  prioridade?: boolean;
  foco?: string;
  style?: React.CSSProperties;
};

/** <picture> com AVIF e WebP nas larguras do pipeline (npm run fotos). Sem layout shift: leva width/height. */
export function Foto({ nome, alt, sizes, className, prioridade, foco, style }: Props) {
  const m = M[nome];
  if (!m) return null;
  const set = (ext: string) => m.larguras.map((w) => `/fotos/${nome}-${w}.${ext} ${w}w`).join(', ');
  const maior = m.larguras[m.larguras.length - 1];
  const media = m.larguras[Math.min(1, m.larguras.length - 1)];
  const w = maior;
  const h = Math.round(maior / m.proporcao);
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/fotos/${nome}-${media}.${m.alfa ? 'png' : 'jpg'}`}
        alt={alt}
        width={w}
        height={h}
        className={className}
        loading={prioridade ? 'eager' : 'lazy'}
        decoding={prioridade ? 'sync' : 'async'}
        fetchPriority={prioridade ? 'high' : 'auto'}
        style={{ objectPosition: foco, ...style }}
      />
    </picture>
  );
}

export function proporcao(nome: string) {
  return M[nome]?.proporcao ?? 1;
}
