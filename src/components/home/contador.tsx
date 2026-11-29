'use client';
import { useEffect, useRef, useState } from 'react';

type Props = { valor: number; formato: 'euro' | 'int'; lang: 'pt' | 'en' };

const fmt = (v: number, formato: Props['formato'], lang: Props['lang']) =>
  formato === 'euro'
    ? new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v)
    : new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB').format(v);

/**
 * Número que conta COM o scroll (não por relógio): vai de 0 ao valor enquanto sobe do fundo do ecrã até ~45 % da altura.
 * O HTML já traz o valor final (Google e quem não tem JS veem o número certo).
 */
export function Contador({ valor, formato, lang }: Props) {
  const el = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(valor);

  useEffect(() => {
    const no = el.current;
    if (!no) return;
    const parado = () =>
      matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('sem-movimento');
    if (parado() || no.getBoundingClientRect().top < innerHeight) return; // já à vista: fica o valor final
    let raf = 0;
    let ativo = false;
    const desenhar = () => {
      raf = 0;
      const r = no.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.55)));
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(valor * e));
      if (p >= 1) parar();
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(desenhar);
    };
    const parar = () => {
      ativo = false;
      removeEventListener('scroll', pedir);
      io.disconnect();
      setV(valor);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ativo) {
        ativo = true;
        addEventListener('scroll', pedir, { passive: true });
        pedir();
      }
    }, { threshold: 0 });
    setV(0);
    io.observe(no);
    return () => {
      removeEventListener('scroll', pedir);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  return (
    <span ref={el}>
      <span className="so-leitor">{fmt(valor, formato, lang)}</span>
      <span aria-hidden="true">{fmt(v, formato, lang)}</span>
    </span>
  );
}
