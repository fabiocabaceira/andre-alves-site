/**
 * Ilustração em código para os imóveis de EXEMPLO (nunca fotografias de casas reais de outros clientes).
 * Traço azul RE/MAX sobre névoa; sai quando entrar a carteira real com as fotografias do André.
 */
export function CasaIlustrada({ tipo, titulo }: { tipo: 'moradia' | 'apartamento' | 'terreno'; titulo: string }) {
  const S = { fill: 'none', stroke: 'var(--azul)', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const F = { ...S, strokeWidth: 1.4 };
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={titulo} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill="#f2f5fa" />
      <circle cx="318" cy="70" r="26" fill="#e3ebf7" />
      <line x1="0" y1="244" x2="400" y2="244" stroke="#c9d5e8" strokeWidth="2" />
      {tipo === 'moradia' && (
        <g>
          <path d="M70 244 V160 L170 104 L270 160 V244" {...S} fill="#fff" />
          <path d="M270 244 V178 H338 V244" {...S} fill="#fff" />
          <path d="M262 182 L346 182" {...S} />
          <path d="M150 244 V196 H190 V244" {...F} />
          <path d="M92 178 H130 V212 H92 Z M210 178 H248 V212 H210 Z" {...F} />
          <path d="M282 244 V198 H326 V244 M282 214 H326 M282 228 H326" {...F} />
          <path d="M40 244 c0-30 6-46 14-58 c8 12 14 28 14 58" {...F} fill="#fff" />
          <path d="M54 244 V204" {...F} />
        </g>
      )}
      {tipo === 'apartamento' && (
        <g>
          <path d="M120 244 V64 H280 V244" {...S} fill="#fff" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <path d={`M140 ${84 + i * 40} H180 V${110 + i * 40} H140 Z M220 ${84 + i * 40} H260 V${110 + i * 40} H220 Z`} {...F} />
              <path d={`M212 ${112 + i * 40} H268 M212 ${112 + i * 40} V${102 + i * 40} M268 ${112 + i * 40} V${102 + i * 40}`} {...F} />
            </g>
          ))}
          <path d="M184 244 V214 H216 V244" {...F} />
          <path d="M60 244 V150 H120 M280 176 H340 V244" {...F} fill="#fff" />
        </g>
      )}
      {tipo === 'terreno' && (
        <g>
          <path d="M60 252 L120 206 L338 206 L360 252 Z" fill="#fff" stroke="var(--azul)" strokeWidth="1.6" strokeDasharray="6 6" />
          <path d="M168 230 V196 L210 172 L252 196 V230 Z" {...F} strokeDasharray="4 5" />
          <path d="M300 214 c0-26 6-40 14-52 c8 12 14 26 14 52" {...F} fill="#fff" />
          <path d="M314 214 V182" {...F} />
          <path d="M84 120 h86 v52 h-86 Z M96 136 h62 M96 148 h48 M96 160 h56" {...F} />
        </g>
      )}
    </svg>
  );
}
