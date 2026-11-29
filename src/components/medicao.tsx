'use client';
import { useEffect } from 'react';
import { empurrar, lerOrigem, registarCta, waComOrigem } from '@/lib/origem';

/**
 * Um só ouvinte para a página toda:
 *  - guarda o CTA tocado ([data-cta]) e junta a origem ao texto do WhatsApp;
 *  - manda o evento «chamada» num tel:;
 *  - liga o scroll suave só depois do load (com ele desde o início, /#seccao parava a meio);
 *  - pára a foto viva do hero quando sai do ecrã.
 */
export function Medicao() {
  useEffect(() => {
    lerOrigem(); // guarda ?o= / utm_* logo à chegada

    const clique = (ev: MouseEvent) => {
      const alvo = (ev.target as Element | null)?.closest('a,button') as HTMLAnchorElement | HTMLButtonElement | null;
      if (!alvo) return;
      const cta = alvo.getAttribute('data-cta') || '';
      if (cta && !alvo.hasAttribute('data-sem-registo')) registarCta(cta);
      if (alvo instanceof HTMLAnchorElement) {
        const href = alvo.getAttribute('href') || '';
        if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) {
          alvo.setAttribute('href', waComOrigem(href, cta));
        } else if (href.startsWith('tel:')) {
          empurrar({ event: 'chamada', cta, origem: lerOrigem() });
        }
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
