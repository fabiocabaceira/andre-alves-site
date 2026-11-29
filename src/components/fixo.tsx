'use client';
import { useEffect, useState } from 'react';
import { IconeWhatsApp, IconeTelefone } from './icones';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';

type Props = {
  lang: Lang;
  /** na ficha do imóvel a barra muda para «Marcar visita» + «Ligar» */
  visita?: { texto: string };
};

/**
 * Contacto fixo (regra cta-fixo, 27/10/2026): barra ao alcance do polegar no telemóvel, pílula à direita no
 * computador. Esconde-se quando o formulário ([data-esconde-fixo]) está à vista. Sem rootMargin negativo.
 */
export function Fixo({ lang, visita }: Props) {
  const t = dicionarios[lang];
  const [esconder, setEsconder] = useState(false);

  useEffect(() => {
    // No computador o hero já tem «Avaliar a minha casa» e a navbar «Avaliar casa»: a pílula só entra depois
    // do hero (três botões iguais no primeiro ecrã era ruído). No telemóvel o hero não tem o botão, fica sempre.
    const pc = matchMedia('(min-width: 900px)').matches;
    const alvos = Array.from(document.querySelectorAll(pc ? '[data-esconde-fixo], [data-esconde-fixo-pc]' : '[data-esconde-fixo]'));
    if (!alvos.length || !('IntersectionObserver' in window)) return;
    const visiveis = new Set<Element>();
    const io = new IntersectionObserver(
      (ents) => {
        for (const e of ents) {
          if (e.intersectionRatio >= 0.15) visiveis.add(e.target);
          else visiveis.delete(e.target);
        }
        setEsconder(visiveis.size > 0);
      },
      { threshold: [0, 0.15, 0.3] },
    );
    alvos.forEach((a) => io.observe(a));
    return () => io.disconnect();
  }, []);

  return (
    <aside className="fixo" data-escondido={esconder} aria-label={lang === 'pt' ? 'Contacto' : 'Contact'}>
      {visita ? (
        <>
          <a className="btn btn--branco" href={`tel:${pessoa.telefoneE164}`} data-cta="fixo-ligar" style={{ boxShadow: 'inset 0 0 0 1.5px var(--linha)' }}>
            <IconeTelefone /> {t.fixo.ligar}
          </a>
          <a className="btn" href={waHref(visita.texto)} target="_blank" rel="noopener" data-cta="fixo-visita">
            <IconeWhatsApp /> {t.fixo.visita}
          </a>
        </>
      ) : (
        <>
          <a className="btn btn--branco" href={waHref(t.wa.geral)} target="_blank" rel="noopener" data-cta="fixo-whatsapp" style={{ boxShadow: 'inset 0 0 0 1.5px var(--linha)' }}>
            <IconeWhatsApp className="wa-ico" /> {t.fixo.whatsapp}
          </a>
          <a className="btn" href={`${rotas[lang].vender}#avaliar`} data-cta="fixo-avaliar">
            {t.fixo.avaliar}
          </a>
        </>
      )}
    </aside>
  );
}
