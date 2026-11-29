'use client';
import { useEffect, useState } from 'react';

/** Interruptor «Reduzir movimento» do rodapé: o site mostra o estado final de cada cena e funciona inteiro. */
export function BotaoMovimento({ rotulo, rotuloOn }: { rotulo: string; rotuloOn: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(document.documentElement.classList.contains('sem-movimento')), []);
  const trocar = () => {
    const novo = !on;
    setOn(novo);
    document.documentElement.classList.toggle('sem-movimento', novo);
    try {
      localStorage.setItem('aa-sem-movimento', novo ? '1' : '0');
    } catch {}
    window.dispatchEvent(new Event('aa-movimento'));
  };
  return (
    <button type="button" aria-pressed={on} onClick={trocar}>
      {on ? rotuloOn : rotulo}
    </button>
  );
}
