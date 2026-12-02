'use client';
import { useEffect, useState } from 'react';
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

  return (
    <aside className="fixo" data-escondido={esconder} aria-label={lang === 'pt' ? 'Contacto' : 'Contact'}>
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
