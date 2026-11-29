/**
 * Ilustração em código para os imóveis de EXEMPLO (nunca fotografias de casas reais de outros clientes).
 * Traço azul RE/MAX sobre névoa; sai quando entrar a carteira real com as fotografias do André.
 * Sai como <img> (SVG em data URI) e não como SVG solto: assim conta como imagem para o LCP da ficha
 * (um SVG solto não conta e o LCP ia parar ao aviso de exemplo, o que a porta-pagespeed chumba).
 */
type Tipo = 'moradia' | 'apartamento' | 'terreno';

const AZUL = '#003DA5';
const t = (d: string, w = 1.4, extra = '') => `<path d="${d}" fill="none" stroke="${AZUL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const b = (d: string, w = 1.4, extra = '') => `<path d="${d}" fill="#fff" stroke="${AZUL}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export function casaSvg(tipo: Tipo): string {
  let corpo = '';
  if (tipo === 'moradia') {
    corpo =
      b('M70 244 V160 L170 104 L270 160 V244', 2.2) +
      b('M270 244 V178 H338 V244', 2.2) +
      t('M262 182 L346 182', 2.2) +
      t('M150 244 V196 H190 V244') +
      t('M92 178 H130 V212 H92 Z M210 178 H248 V212 H210 Z') +
      t('M282 244 V198 H326 V244 M282 214 H326 M282 228 H326') +
      b('M40 244 c0-30 6-46 14-58 c8 12 14 28 14 58') +
      t('M54 244 V204');
  } else if (tipo === 'apartamento') {
    corpo = b('M120 244 V64 H280 V244', 2.2);
    for (let i = 0; i < 4; i++) {
      const y = 84 + i * 40;
      corpo += t(`M140 ${y} H180 V${y + 26} H140 Z M220 ${y} H260 V${y + 26} H220 Z`);
      corpo += t(`M212 ${y + 28} H268 M212 ${y + 28} V${y + 18} M268 ${y + 28} V${y + 18}`);
    }
    corpo += t('M184 244 V214 H216 V244') + b('M60 244 V150 H120 M280 176 H340 V244');
  } else {
    corpo =
      b('M60 252 L120 206 L338 206 L360 252 Z', 1.6, 'stroke-dasharray="6 6"') +
      t('M168 230 V196 L210 172 L252 196 V230 Z', 1.4, 'stroke-dasharray="4 5"') +
      b('M300 214 c0-26 6-40 14-52 c8 12 14 26 14 52') +
      t('M314 214 V182') +
      t('M84 120 h86 v52 h-86 Z M96 136 h62 M96 148 h48 M96 160 h56');
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#f2f5fa"/><circle cx="318" cy="70" r="26" fill="#e3ebf7"/><line x1="0" y1="244" x2="400" y2="244" stroke="#c9d5e8" stroke-width="2"/>${corpo}</svg>`;
}

export function CasaIlustrada({ tipo, titulo, prioridade }: { tipo: Tipo; titulo: string; prioridade?: boolean }) {
  return (
    <img
      src={`data:image/svg+xml;utf8,${encodeURIComponent(casaSvg(tipo))}`}
      alt={titulo}
      width={400}
      height={300}
      loading={prioridade ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={prioridade ? 'high' : undefined}
    />
  );
}
