'use client';
import { useEffect } from 'react';
import { empurrar, enviarEvento, lerOrigem, marcarWa, registarCta } from '@/lib/origem';

const WA = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//;

/**
 * Um só ouvinte para a página toda:
 *  - com código de visita (?o= ou guardado), todos os links do WhatsApp levam «(Ref X)» logo ao abrir;
 *  - no toque: guarda o CTA ([data-cta]), junta-o ao texto do WhatsApp e manda o evento ao servidor
 *    (WhatsApp e chamada), com o código da visita;
 *  - liga o scroll suave só depois do load (com ele desde o início, /#seccao parava a meio);
 *  - pára a respiração da foto do hero quando sai do ecrã.
 */
export function Medicao() {
  useEffect(() => {
    const ref = lerOrigem();
    if (ref) {
      document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
        const h = a.getAttribute('href') || '';
        if (WA.test(h)) a.setAttribute('href', marcarWa(h, ref));
      });
    }

    const clique = (ev: MouseEvent) => {
      const alvo = (ev.target as Element | null)?.closest('a,button') as HTMLAnchorElement | HTMLButtonElement | null;
      if (!alvo) return;
      const cta = alvo.getAttribute('data-cta') || '';
      if (cta && !alvo.hasAttribute('data-sem-registo')) registarCta(cta);
      if (!(alvo instanceof HTMLAnchorElement)) return;
      const href = alvo.getAttribute('href') || '';
      const r = lerOrigem();
      if (WA.test(href)) {
        alvo.setAttribute('href', marcarWa(href, r, cta));
        empurrar({ event: 'whatsapp', origem: cta, cta, ref: r });
        enviarEvento({ tipo: 'whatsapp', cta, ref: r });
      } else if (href.startsWith('tel:')) {
        empurrar({ event: 'chamada', origem: cta, cta, ref: r });
        enviarEvento({ tipo: 'chamada', cta, ref: r });
      }
    };
    document.addEventListener('click', clique, true);

    const suave = () => document.documentElement.classList.add('suave');
    if (document.readyState === 'complete') suave();
    else window.addEventListener('load', suave, { once: true });

    const hero = document.querySelector('.hero');
    let io: IntersectionObserver | undefined;
    if (hero && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => hero.setAttribute('data-fora', String(!e.isIntersecting)), { threshold: 0 });
      io.observe(hero);
    }
    return () => {
      document.removeEventListener('click', clique, true);
      io?.disconnect();
    };
  }, []);
  return null;
}
