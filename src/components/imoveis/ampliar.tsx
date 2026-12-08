'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { fotoImovel, type Imovel } from '@/content/imoveis';
import { altImovel } from './cartao-montra';
import type { Lang } from '@/content/i18n';

/**
 * Visor de fotos em ecrã inteiro da ficha (08/12, loop, tick 15). Torna clicável cada foto da ficha (galeria do topo e
 * galeria toda): rato, dedo e teclado (Enter ou espaço). Abre um <dialog> modal com todas as fotos numa fila que se
 * desliza com o dedo, setas no computador, o contador e o botão de fechar; Esc também fecha e o foco volta à foto.
 */
export function Ampliar({ imovel: i, lang }: { imovel: Imovel; lang: Lang }) {
  const visor = useRef<HTMLDialogElement>(null);
  const fita = useRef<HTMLDivElement>(null);
  const origem = useRef<HTMLElement | null>(null);
  const [atual, setAtual] = useState(0);
  const total = i.fotos.length;
  const pt = lang === 'pt';

  const irPara = useCallback((k: number, suave: boolean) => {
    const f = fita.current;
    if (!f) return;
    const n = Math.max(0, Math.min(total - 1, k));
    f.scrollTo({ left: n * f.clientWidth, behavior: suave ? 'smooth' : 'auto' });
    setAtual(n);
  }, [total]);

  const abrir = useCallback((k: number, de: HTMLElement) => {
    const d = visor.current;
    if (!d) return;
    origem.current = de;
    d.showModal();
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => irPara(k, false));
  }, [irPara]);

  // cada foto da ficha passa a abrir o visor; a posição sai do nome do ficheiro (/imoveis/<ref>/<n>-640.webp)
  useEffect(() => {
    const fotos = Array.from(document.querySelectorAll<HTMLElement>('.galeria picture, .galeria-toda picture'));
    const limpar: (() => void)[] = [];
    for (const p of fotos) {
      const src = p.querySelector('img')?.getAttribute('src') || '';
      const m = /\/(\d+)-\d+\.\w+$/.exec(src);
      if (!m) continue;
      const k = i.fotos.indexOf(Number(m[1]));
      if (k < 0) continue;
      p.setAttribute('role', 'button');
      p.setAttribute('tabindex', '0');
      p.setAttribute('aria-label', pt ? `Ver a fotografia ${k + 1} de ${total} em ecrã inteiro` : `View photo ${k + 1} of ${total} full screen`);
      p.classList.add('ampliavel');
      const clique = () => abrir(k, p);
      const tecla = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(k, p); } };
      p.addEventListener('click', clique);
      p.addEventListener('keydown', tecla);
      limpar.push(() => { p.removeEventListener('click', clique); p.removeEventListener('keydown', tecla); });
    }
    return () => limpar.forEach((f) => f());
  }, [i.fotos, abrir, pt, total]);

  // o contador segue o deslizar
  useEffect(() => {
    const f = fita.current;
    if (!f) return;
    let raf = 0;
    const ver = () => { raf = 0; setAtual(Math.round(f.scrollLeft / Math.max(1, f.clientWidth))); };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(ver); };
    f.addEventListener('scroll', pedir, { passive: true });
    return () => { f.removeEventListener('scroll', pedir); cancelAnimationFrame(raf); };
  }, []);

  const fechar = () => visor.current?.close();
  const aoFechar = () => {
    document.documentElement.style.overflow = '';
    origem.current?.focus();
  };
  const teclas = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') irPara(atual + 1, true);
    if (e.key === 'ArrowLeft') irPara(atual - 1, true);
  };

  return (
    <dialog ref={visor} className="ampliar" aria-label={pt ? 'Fotografias do imóvel' : 'Property photos'} onClose={aoFechar} onKeyDown={teclas}>
      <div ref={fita} className="ampliar__fita">
        {i.fotos.map((n) => (
          <figure key={n} className="ampliar__foto">
            <img src={fotoImovel(i, n, 1280)} alt={altImovel(i, lang, n)} loading="lazy" decoding="async" />
          </figure>
        ))}
      </div>
      <p className="ampliar__n" aria-live="polite">{atual + 1} / {total}</p>
      <button type="button" className="ampliar__fechar" onClick={fechar} aria-label={pt ? 'Fechar' : 'Close'}>×</button>
      <button type="button" className="ampliar__seta ampliar__seta--esq" onClick={() => irPara(atual - 1, true)} aria-label={pt ? 'Fotografia anterior' : 'Previous photo'} disabled={atual === 0}>‹</button>
      <button type="button" className="ampliar__seta ampliar__seta--dir" onClick={() => irPara(atual + 1, true)} aria-label={pt ? 'Fotografia seguinte' : 'Next photo'} disabled={atual === total - 1}>›</button>
    </dialog>
  );
}
