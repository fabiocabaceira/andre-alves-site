import { rotas, type Lang } from '@/content/i18n';
import { zonas } from '@/content/site';

/**
 * Mapa desenhado da zona dele (nada de mosaico do Google): costa de São Pedro de Moel à Foz do Arelho, a Serra dos
 * Candeeiros a tracejado e as estradas que saem de Turquel, onde nasceu, para cada zona. Coordenadas reais.
 * As estradas desenham-se com o scroll (CSS view(), sem JavaScript).
 */
const OESTE = -9.25;
const LESTE = -8.7;
const NORTE = 39.8;
const SUL = 39.36;
const W = 520;
const H = 480;
const x = (lon: number) => ((lon - OESTE) / (LESTE - OESTE)) * W;
const y = (lat: number) => ((NORTE - lat) / (NORTE - SUL)) * H;

// costa aproximada (norte para sul): S. Pedro de Moel, Pataias, Nazaré, S. Martinho do Porto, Foz do Arelho
const COSTA: [number, number][] = [
  [39.8, -9.0], [39.758, -9.026], [39.69, -9.045], [39.64, -9.06], [39.601, -9.078], [39.565, -9.1],
  [39.513, -9.142], [39.47, -9.19], [39.425, -9.226], [39.39, -9.25],
];
const SERRA: [number, number][] = [[39.6, -8.84], [39.52, -8.87], [39.44, -8.9], [39.37, -8.93]];

const ROTULO: Record<string, { dx: number; dy: number; ancora: 'start' | 'end' }> = {
  turquel: { dx: -14, dy: 5, ancora: 'end' },
  benedita: { dx: 14, dy: 5, ancora: 'start' },
  alcobaca: { dx: -14, dy: -4, ancora: 'end' },
  'porto-de-mos': { dx: 14, dy: 5, ancora: 'start' },
  batalha: { dx: 14, dy: 5, ancora: 'start' },
  nazare: { dx: -14, dy: 5, ancora: 'end' },
  leiria: { dx: -14, dy: 5, ancora: 'end' },
};

export function Mapa({ lang, destaque }: { lang: Lang; destaque?: string }) {
  const casa = zonas.find((z) => z.slug === 'turquel')!;
  const cx = x(casa.lon);
  const cy = y(casa.lat);
  const costa = COSTA.map(([la, lo]) => `${x(lo).toFixed(1)},${y(la).toFixed(1)}`).join(' ');
  const serra = 'M' + SERRA.map(([la, lo]) => `${x(lo).toFixed(1)} ${y(la).toFixed(1)}`).join(' L');
  return (
    <svg className="mapa" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lang === 'pt' ? 'Mapa das zonas onde o André vende' : 'Map of the areas André covers'}>
      <rect className="mar" width={W} height={H} />
      <polygon className="terra" points={`${costa} ${x(OESTE)},${H} ${W},${H} ${W},0`} />
      <path className="serra" d={serra} />
      <text className="rotulo-mar" x="40" y="250">{lang === 'pt' ? 'ATLÂNTICO' : 'ATLANTIC'}</text>
      <text className="rotulo-mar" x={x(-8.86) + 10} y={y(39.47)} style={{ fontSize: 11, letterSpacing: '0.12em' }}>
        Serra dos Candeeiros
      </text>
      {zonas
        .filter((z) => z.slug !== 'turquel')
        .map((z) => {
          const zx = x(z.lon);
          const zy = y(z.lat);
          const mx = (cx + zx) / 2 + (zy - cy) * 0.12;
          const my = (cy + zy) / 2 - (zx - cx) * 0.12;
          return <path key={z.slug} className="estrada" pathLength={1} d={`M${cx.toFixed(1)} ${cy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${zx.toFixed(1)} ${zy.toFixed(1)}`} />;
        })}
      {zonas.map((z) => {
        const zx = x(z.lon);
        const zy = y(z.lat);
        const r = ROTULO[z.slug];
        const eCasa = z.slug === 'turquel';
        return (
          <a key={z.slug} href={rotas[lang].zona(z.slug)} aria-label={z.nome}>
            <circle cx={zx} cy={zy} r="20" fill="transparent" />
            <circle className={`ponto${eCasa ? ' ponto--casa' : ''}`} cx={zx} cy={zy} r={eCasa ? 9 : destaque === z.slug ? 9 : 6.5} />
            <text x={zx + r.dx} y={zy + r.dy} textAnchor={r.ancora} style={destaque === z.slug ? { fill: 'var(--azul)' } : undefined}>
              {z.nome}
            </text>
          </a>
        );
      })}
    </svg>
  );
}
