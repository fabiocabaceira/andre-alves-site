'use client';
import { useEffect, useRef, useState } from 'react';
import { IconeWhatsApp, IconeTelefone } from './icones';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';

type Props = {
  lang: Lang;
  /** na ficha do imóvel a pílula muda para «Ligar» + «Marcar visita» */
  visita?: { texto: string };
};

/**
 * Contacto fixo v3 (29/11/2026, «os botões fixos estão muito maus»): uma pílula pequena e centrada em vez de uma
 * barra de margem a margem. Redondo do WhatsApp + um só botão principal. Acima da área segura de baixo do iPhone.
 * Sai da frente sempre que há botões iguais à vista ([data-esconde-fixo]: hero, formulário, ficha, rodapé), por isso
 * nunca há dois botões iguais no ecrã e nunca tapa o fim da página. Sem rootMargin negativo.
 */
export function Fixo({ lang, visita }: Props) {
  const t = dicionarios[lang];
  const [esconder, setEsconder] = useState(true);
  const [tapa, setTapa] = useState(false);
  const pilula = useRef<HTMLElement>(null);

  useEffect(() => {
    // [data-esconde-fixo-pc]: só no computador (02/12, a pílula tapava o «Gold» no topo da escada dos prémios)
    const pc = window.matchMedia('(min-width: 900px)').matches;
    const alvos = Array.from(document.querySelectorAll(pc ? '[data-esconde-fixo], [data-esconde-fixo-pc]' : '[data-esconde-fixo]'));
    if (!('IntersectionObserver' in window)) {
      setEsconder(false);
      return;
    }
    const visiveis = new Set<Element>();
    let primeira = true;
    const io = new IntersectionObserver(
      (ents) => {
        for (const e of ents) {
          if (e.intersectionRatio >= 0.15) visiveis.add(e.target);
          else visiveis.delete(e.target);
        }
        primeira = false;
        setEsconder(visiveis.size > 0);
      },
      { threshold: [0, 0.15, 0.3] },
    );
    alvos.forEach((a) => io.observe(a));
    if (!alvos.length && primeira) setEsconder(false);
    return () => io.disconnect();
  }, []);

  // 08/12 (QA): a pílula tapava links soltos («A minha história», «Abrir o simulador»). Sai da frente quando tem por baixo
  // um link ou botão pequeno. Cartões inteiros (altos) não contam, senão nunca se via na lista de imóveis.
  // A posição vertical vem de offsetTop (ignora o transform de esconder), para não piscar.
  useEffect(() => {
    const el = pilula.current;
    if (!el) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const topo = el.offsetTop;
      const fundo = topo + el.offsetHeight;
      let achou = false;
      for (const y of [topo - 6, (topo + fundo) / 2, fundo + 2]) {
        for (const x of [r.left + 6, r.left + r.width / 2, r.right - 6]) {
          for (const sob of document.elementsFromPoint(x, y)) {
            if (el.contains(sob)) continue;
            const alvo = sob.closest('a, button, select, input, textarea, summary');
            if (alvo && alvo.getBoundingClientRect().height <= 80) achou = true;
            break;
          }
          if (achou) break;
        }
        if (achou) break;
      }
      // 08/12 (loop, tick 8): o elemento com foco do teclado nunca fica por baixo da pílula
      const foco = document.activeElement as HTMLElement | null;
      if (!achou && foco && foco !== document.body && !el.contains(foco) && foco.matches(':focus-visible')) {
        const q = foco.getBoundingClientRect();
        achou = q.bottom > topo - 6 && q.top < fundo + 6 && q.right > r.left && q.left < r.right;
      }
      setTapa(achou);
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    document.addEventListener('scroll', pedir, { passive: true, capture: true });
    addEventListener('resize', pedir);
    addEventListener('focusin', pedir);
    pedir();
    return () => {
      document.removeEventListener('scroll', pedir, { capture: true });
      removeEventListener('resize', pedir);
      removeEventListener('focusin', pedir);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <aside ref={pilula} className="fixo" data-escondido={esconder || tapa} aria-label={lang === 'pt' ? 'Contacto' : 'Contact'}>
      {visita ? (
        <>
          <a className="fixo__wa" href={`tel:${pessoa.telefoneE164}`} data-cta="fixo-ligar" aria-label={`${t.fixo.ligar} ${pessoa.telefone}`}>
            <IconeTelefone />
          </a>
          <a className="btn" href={waHref(visita.texto)} target="_blank" rel="noopener" data-cta="fixo-visita">
            <IconeWhatsApp /> {t.fixo.visita}
          </a>
        </>
      ) : (
        <>
          <a className="fixo__wa" href={waHref(t.wa.geral)} target="_blank" rel="noopener" data-cta="fixo-whatsapp" aria-label="WhatsApp">
            <IconeWhatsApp />
          </a>
          <a className="btn" href={`${rotas[lang].vender}#avaliar`} data-cta="fixo-avaliar">
            {t.fixo.avaliar}
          </a>
        </>
      )}
    </aside>
  );
}
