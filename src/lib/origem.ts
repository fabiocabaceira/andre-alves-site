/**
 * Origem das leads. Cada CTA tem `data-cta="<sítio>"`. Guarda-se o último CTA tocado e a origem da visita
 * (?o=REF ou utm_*), e ela segue no texto do WhatsApp, no evento da chamada e no envio do formulário.
 * Eventos no window.dataLayer: { event: 'cta' | 'chamada' | 'lead', cta, origem }.
 * (Porta: websitepromax/scripts/porta-conversao.mjs)
 */
import { pessoa } from '@/content/site';

type Evento = Record<string, unknown>;
declare global {
  interface Window {
    dataLayer?: Evento[];
    __aaUltimoCta?: string;
  }
}

const CHAVE = 'aa-origem';

export function lerOrigem(): string {
  if (typeof window === 'undefined') return '';
  try {
    const p = new URLSearchParams(window.location.search);
    const daUrl =
      p.get('o') ||
      [p.get('utm_source'), p.get('utm_medium'), p.get('utm_campaign')].filter(Boolean).join('/') ||
      '';
    if (daUrl) {
      try {
        localStorage.setItem(CHAVE, daUrl);
      } catch {}
      return daUrl;
    }
    try {
      return localStorage.getItem(CHAVE) || '';
    } catch {
      return '';
    }
  } catch {
    return '';
  }
}

export function empurrar(e: Evento) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(e);
}

export function registarCta(cta: string) {
  if (typeof window === 'undefined') return;
  window.__aaUltimoCta = cta;
  empurrar({ event: 'cta', cta, origem: lerOrigem() });
}

export function ultimoCta(): string {
  return (typeof window !== 'undefined' && window.__aaUltimoCta) || '';
}

/** Link do WhatsApp. No servidor sai sem origem; o <Medicao> junta-a no clique. */
export function waHref(texto: string) {
  return `https://wa.me/${pessoa.whatsapp}?text=${encodeURIComponent(texto)}`;
}

/** Acrescenta a origem ao texto de um link wa.me (chamado no clique). */
export function waComOrigem(href: string, cta: string): string {
  const origem = lerOrigem();
  try {
    const u = new URL(href);
    const t = u.searchParams.get('text') || '';
    const marca = [origem && `ref. ${origem}`, cta && `via ${cta}`].filter(Boolean).join(', ');
    if (!marca || t.includes(marca)) return href;
    u.searchParams.set('text', `${t}\n\n(${marca})`);
    return u.toString();
  } catch {
    return href;
  }
}
