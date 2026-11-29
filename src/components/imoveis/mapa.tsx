import { rotas, type Lang } from '@/content/i18n';
import { zonas } from '@/content/site';
import { aVenda, vendidos } from '@/content/imoveis';

/**
 * Mapa v2 (29/11/2026): já não é um quadro. Não há mar pintado nem moldura; a linha da costa, a Serra dos
 * Candeeiros a pontilhado e as estradas que saem de Turquel (onde ele nasceu) vivem em cima do papel da página.
 * Cada ponto pequeno é um imóvel REAL à venda (coordenadas do anúncio no remax.pt); os vendidos têm o anel vermelho.
 * As estradas desenham-se com o scroll (CSS view(), sem JavaScript).
 */
const OESTE = -9.17;
const LESTE = -8.7;
const NORTE = 39.82;
const SUL = 39.38;
const W = 560;
const H = 520;
const x = (lon: number) => ((lon - OESTE) / (LESTE - OESTE)) * W;
const y = (lat: number) => ((NORTE - lat) / (NORTE - SUL)) * H;

// costa aproximada (norte para sul): S. Pedro de Moel, Pataias, Nazaré, S. Martinho do Porto, Foz do Arelho
const COSTA: [number, number][] = [
  [39.84, -8.995], [39.8, -9.0], [39.758, -9.026], [39.69, -9.045], [39.64, -9.06], [39.601, -9.078], [39.565, -9.1],
  [39.513, -9.142], [39.47, -9.19], [39.425, -9.226],
];
const SERRA: [number, number][] = [[39.6, -8.84], [39.52, -8.87], [39.44, -8.9], [39.37, -8.93]];

const ROTULO: Record<string, { dx: number; dy: number; ancora: 'start' | 'end' }> = {
  turquel: { dx: -16, dy: 5, ancora: 'end' },
  benedita: { dx: 16, dy: 5, ancora: 'start' },
  alcobaca: { dx: -16, dy: -2, ancora: 'end' },
  'porto-de-mos': { dx: 16, dy: 5, ancora: 'start' },
  batalha: { dx: 16, dy: 5, ancora: 'start' },
  nazare: { dx: 16, dy: -8, ancora: 'start' },
  leiria: { dx: -16, dy: 5, ancora: 'end' },
};

export function Mapa({ lang, destaque }: { lang: Lang; destaque?: string }) {
  const casa = zonas.find((z) => z.slug === 'turquel')!;
  const cx = x(casa.lon);
  const cy = y(casa.lat);
  const linha = (pts: [number, number][]) => 'M' + pts.map(([la, lo]) => `${x(lo).toFixed(1)} ${y(la).toFixed(1)}`).join(' L');
  return (
    <svg className="mapa" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lang === 'pt' ? `Mapa das zonas onde o André vende, com ${aVenda.length} imóveis à venda` : `Map of the areas André covers, with ${aVenda.length} homes for sale`}>
      <path className="costa" d={linha(COSTA)} />
      <path className="costa costa--eco" d={linha(COSTA)} transform="translate(-9 3)" />
      <text className="rotulo-mar" x={x(-9.13)} y={y(39.66)}>{lang === 'pt' ? 'Atlântico' : 'Atlantic'}</text>
      <path className="serra" d={linha(SERRA)} />
      <text className="rotulo-mar rotulo-mar--serra" x={x(-8.885) + 8} y={y(39.455)}>Serra dos Candeeiros</text>
      {zonas
        .filter((z) => z.slug !== 'turquel')
        .map((z) => {
          const zx = x(z.lon);
          const zy = y(z.lat);
          const mx = (cx + zx) / 2 + (zy - cy) * 0.12;
          const my = (cy + zy) / 2 - (zx - cx) * 0.12;
          return <path key={z.slug} className="estrada" data-zona={z.slug} pathLength={1} d={`M${cx.toFixed(1)} ${cy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${zx.toFixed(1)} ${zy.toFixed(1)}`} />;
        })}
      {aVenda.map((i) => (
        <circle key={i.ref} className="casinha" data-zona={i.zona} cx={x(i.lon).toFixed(1)} cy={y(i.lat).toFixed(1)} r="3.2" />
      ))}
      {vendidos.map((i) => (
        <circle key={i.ref} className="casinha casinha--vendida" data-zona={i.zona} cx={x(i.lon).toFixed(1)} cy={y(i.lat).toFixed(1)} r="4.4" />
      ))}
      {zonas.map((z) => {
        const zx = x(z.lon);
        const zy = y(z.lat);
        const r = ROTULO[z.slug];
        const eCasa = z.slug === 'turquel';
        return (
          <a key={z.slug} href={rotas[lang].zona(z.slug)} aria-label={z.nome} className="mapa__zona" data-zona={z.slug} data-destaque={destaque === z.slug || undefined}>
            <circle cx={zx} cy={zy} r="22" fill="transparent" />
            <circle className={`ponto${eCasa ? ' ponto--casa' : ''}`} cx={zx} cy={zy} r={eCasa ? 7 : 5.5} />
            {eCasa && <circle className="ponto-anel" cx={zx} cy={zy} r="13" />}
            <text x={zx + r.dx} y={zy + r.dy} textAnchor={r.ancora}>
              {z.nome}
            </text>
          </a>
        );
      })}
    </svg>
  );
}
