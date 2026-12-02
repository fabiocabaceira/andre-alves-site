/**
 * Monograma AA (PROVISÓRIO: o André não tem logótipo desde 2024, assina «Respiro Imobiliário»).
 * Dois A de contraste alto, como na letra dos títulos, unidos por uma só travessa vermelha da RE/MAX.
 * Cada perna tem pathLength=1 para se desenhar na abertura (.aa-traco), a travessa entra a seguir (.aa-barra).
 */
export function Marca({ claro = false, titulo = 'André Alves' }: { claro?: boolean; titulo?: string }) {
  const cor = claro ? '#ffffff' : 'var(--marca-cor, var(--azul))';
  return (
    <svg viewBox="0 0 66 44" {...(titulo ? { role: 'img', 'aria-label': titulo } : { 'aria-hidden': true })}>
      <g fill="none" stroke={cor} strokeLinecap="butt" strokeLinejoin="miter">
        <path className="aa-traco aa-traco--1" pathLength={1} d="M3 41.5 L17 2.5" strokeWidth="1.7" />
        <path className="aa-traco aa-traco--2" pathLength={1} d="M16.2 2.5 L30.6 41.5" strokeWidth="5" />
        <path className="aa-traco aa-traco--3" pathLength={1} d="M35 41.5 L49 2.5" strokeWidth="1.7" />
        <path className="aa-traco aa-traco--4" pathLength={1} d="M48.2 2.5 L62.6 41.5" strokeWidth="5" />
      </g>
      <rect className="aa-barra" x="7.5" y="26.4" width="51" height="3.4" fill="var(--vermelho)" />
    </svg>
  );
}
