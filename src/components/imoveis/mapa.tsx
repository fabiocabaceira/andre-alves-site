import { type Lang } from '@/content/i18n';
import { zonas } from '@/content/site';
import { PAIS, REGIAO, contornoPais, costaRegiao, terraRegiao } from '@/content/mapa-portugal';

/**
 * Mapa v3 (29/11/2026). O Tomás chumbou o v2 (leque de linhas a sair de Turquel, pontos sem nome, nomes encavalitados).
 * v6 (30/11): um desenho só. O pormenor é o protagonista e Portugal inteiro é uma inserção pequena no canto dele.
 * Antes eram dois desenhos sem moldura, lado a lado:
 *   1. Portugal continental inteiro, com o contorno real do Natural Earth 1:10M (domínio público, gerado offline por
 *      research/ferramentas/gerar-mapa-portugal.ts), Porto e Lisboa para orientar e a caixa da região dele;
 *   2. o pormenor ampliado dessa caixa (Oeste e Leiria): costa real, as sete zonas como pontos a pulsar devagar,
 *      cada uma com o nome numa linha guia, arrumadas à mão para nada se tocar.
 * A entrada dos pontos acompanha o scroll (CSS view(), sem prender a página); com movimento reduzido fica tudo parado.
 */
const px = (lon: number) => ((lon - PAIS.oeste) * PAIS.k) / (PAIS.norte - PAIS.sul) * PAIS.h;
const py = (lat: number) => ((PAIS.norte - lat) / (PAIS.norte - PAIS.sul)) * PAIS.h;
const rx = (lon: number) => ((lon - REGIAO.oeste) * REGIAO.k) / (REGIAO.norte - REGIAO.sul) * REGIAO.h;
const ry = (lat: number) => ((REGIAO.norte - lat) / (REGIAO.norte - REGIAO.sul)) * REGIAO.h;

/** Lado da legenda de cada zona. Nazaré fica para o mar (esquerda); as outras para terra, à direita. */
const LADO: Record<string, 'e' | 'd'> = { nazare: 'e' };

const CIDADES = [
  { nome: 'Porto', lat: 41.1579, lon: -8.6291 },
  { nome: 'Lisboa', lat: 38.7223, lon: -9.1393 },
];

/** A inserção de Portugal: canto de cima à esquerda do pormenor, sobre o mar. */
const INS = { x: 10, y: 8, k: 0.2 } as const;

export function Mapa({ lang, destaque }: { lang: Lang; destaque?: string }) {
  const cx0 = px(REGIAO.oeste);
  const cx1 = px(REGIAO.leste);
  const cy0 = py(REGIAO.norte);
  const cy1 = py(REGIAO.sul);
  const nomeRegiao = lang === 'pt' ? 'Oeste e Leiria' : 'West and Leiria';
  return (
    <div className={`mapa2${destaque ? ' mapa2--destaque' : ''}`}>
      <svg
        className="mapa2__regiao"
        viewBox={`0 0 ${REGIAO.w} ${REGIAO.h}`}
        role="img"
        aria-label={lang === 'pt' ? `Mapa das zonas onde o André vende: ${zonas.map((z) => z.nome).join(', ')}` : `Map of the areas André covers: ${zonas.map((z) => z.nome).join(', ')}`}
      >
        <defs>
          <radialGradient id="mapa2-esbate" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.45" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          <mask id="mapa2-mascara">
            <rect x="0" y="0" width={REGIAO.w} height={REGIAO.h} fill="url(#mapa2-esbate)" />
          </mask>
        </defs>
        {/* só a terra e a costa se dissolvem no papel antes das bordas; os nomes ficam sempre nítidos */}
        <g mask="url(#mapa2-mascara)">
          <path className="mapa2__terra mapa2__terra--regiao" d={terraRegiao} />
          <path className="mapa2__costa" d={costaRegiao} />
        </g>
        {/* v6: Portugal inteiro como inserção discreta no canto (o mar), só para situar. Sem nomes, sem segundo mapa solto. */}
        <g className="mapa2__insercao" transform={`translate(${INS.x} ${INS.y}) scale(${INS.k})`}>
          <path className="mapa2__terra" d={contornoPais} vectorEffect="non-scaling-stroke" />
          {CIDADES.map((c) => (
            <circle key={c.nome} className="mapa2__cidade-ponto" cx={px(c.lon)} cy={py(c.lat)} r={2.4 / INS.k * 0.9} />
          ))}
          <rect className="mapa2__caixa" x={cx0} y={cy0} width={cx1 - cx0} height={cy1 - cy0} rx="3" vectorEffect="non-scaling-stroke" />
        </g>
        <text className="mapa2__caixa-nome" x={INS.x} y={INS.y + PAIS.h * INS.k + 14}>{nomeRegiao}</text>
        <text className="mapa2__mar" x="22" y="300">{lang === 'pt' ? 'Atlântico' : 'Atlantic'}</text>
        {zonas.map((z, i) => {
          const x = rx(z.lon);
          const y = ry(z.lat);
          const esq = LADO[z.slug] === 'e';
          const l0 = esq ? x - 8 : x + 8;
          const l1 = esq ? x - 26 : x + 26;
          const tx = esq ? x - 31 : x + 31;
          return (
            <g
              key={z.slug}
              className="mapa2__zona"
              data-zona={z.slug}
              data-destaque={destaque === z.slug ? '' : undefined}
              data-casa={z.slug === 'turquel' ? '' : undefined}
              style={{ '--i': i } as React.CSSProperties}
            >
              <circle className="mapa2__pulso" cx={x} cy={y} r="6" />
              <circle className="mapa2__ponto" cx={x} cy={y} r="5" />
              <line className="mapa2__guia" x1={l0} y1={y} x2={l1} y2={y} />
              <text x={tx} y={y + 5} textAnchor={esq ? 'end' : 'start'}>{z.nome}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
