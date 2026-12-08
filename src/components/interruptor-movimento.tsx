'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '@/content/i18n';

/**
 * Interruptor «Reduzir movimento» do rodapé (regra 3c do kit, 08/12, loop, tick 18). Liga e desliga html.sem-movimento,
 * que todas as animações do site respeitam, e guarda a escolha entre páginas (localStorage «movimento»). O script de
 * arranque lê a escolha antes da primeira pintura. Com a preferência do sistema ligada, o site já começa parado.
 */
export function InterruptorMovimento({ lang }: { lang: Lang }) {
  const [reduzido, setReduzido] = useState(false);
  useEffect(() => setReduzido(document.documentElement.classList.contains('sem-movimento')), []);
  const trocar = () => {
    const novo = !reduzido;
    document.documentElement.classList.toggle('sem-movimento', novo);
    try {
      if (novo) localStorage.setItem('movimento', 'reduzido');
      else localStorage.removeItem('movimento');
    } catch {}
    setReduzido(novo);
  };
  return (
    <button type="button" className="interruptor-movimento" aria-pressed={reduzido} onClick={trocar}>
      {lang === 'pt' ? 'Reduzir movimento' : 'Reduce motion'}
    </button>
  );
}
