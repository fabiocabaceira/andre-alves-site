/**
 * Origem das leads (regra da casa, falhas «venda do Ibiza» 10/11/2026 e porta-conversao.mjs):
 *  - a visita traz um código (?o=REF, ou utm_*) que fica 30 dias guardado no browser;
 *  - todos os links do WhatsApp levam «(Ref REF)» no texto pré-escrito logo ao abrir a página,
 *    e no toque juntam o CTA tocado: «(Ref REF, via hero-avaliar)»;
 *  - um toque em «Ligar» ou no WhatsApp manda um evento ao servidor (/api/evento) com o código;
 *  - o formulário leva o código e o CTA ao servidor (/api/lead) e ao dataLayer.
 * Eventos no window.dataLayer: { event: 'cta' | 'chamada' | 'whatsapp' | 'lead', origem: <CTA>, cta, ref }.
 * Na VPS, /api/lead e /api/evento encaminham para o CRM (entra com o contrato; até lá respondem 404 sem efeito).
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
const DIAS = 30;
export const EVENTOS_URL = '/api/evento';

/** O código da visita: da URL (e guarda-o 30 dias) ou do que ficou guardado. */
export function lerOrigem(): string {
  if (typeof window === 'undefined') return '';
  try {
    const p = new URLSearchParams(window.location.search);
    const daUrl = p.get('o') || [p.get('utm_source'), p.get('utm_medium'), p.get('utm_campaign')].filter(Boolean).join('/') || '';
    if (daUrl) {
      try {
        localStorage.setItem(CHAVE, JSON.stringify({ ref: daUrl, ate: Date.now() + DIAS * 864e5 }));
      } catch {}
      return daUrl;
    }
    try {
      const g = JSON.parse(localStorage.getItem(CHAVE) || 'null') as { ref?: string; ate?: number } | null;
      if (g?.ref && (g.ate || 0) > Date.now()) return g.ref;
    } catch {}
    return '';
  } catch {
    return '';
  }
}

export function empurrar(e: Evento) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(e);
}

/** Evento para o servidor (beacon: não atrasa a saída para o WhatsApp nem a chamada). */
export function enviarEvento(dados: Evento) {
  if (typeof window === 'undefined') return;
  const corpo = JSON.stringify({ ...dados, pagina: location.pathname, quando: new Date().toISOString() });
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(EVENTOS_URL, new Blob([corpo], { type: 'application/json' }))) return;
  } catch {}
  try {
    fetch(EVENTOS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: corpo, keepalive: true }).catch(() => {});
  } catch {}
}

export function registarCta(cta: string) {
  if (typeof window === 'undefined') return;
  window.__aaUltimoCta = cta;
  empurrar({ event: 'cta', origem: cta, cta, ref: lerOrigem() });
}

export function ultimoCta(): string {
  return (typeof window !== 'undefined' && window.__aaUltimoCta) || '';
}

/** Link do WhatsApp. No servidor sai sem código; o <Medicao> junta-o ao abrir a página e no toque. */
export function waHref(texto: string) {
  return `https://wa.me/${pessoa.whatsapp}?text=${encodeURIComponent(texto)}`;
}

const MARCA = /\n*\(Ref [^)]*\)\s*$/;

/** Põe (ou troca) a marca «(Ref X, via cta)» no fim do texto de um link wa.me. */
export function marcarWa(href: string, ref: string, cta = ''): string {
  if (!ref && !cta) return href;
  try {
    const u = new URL(href);
    const original = u.searchParams.get('text') || '';
    if (!cta && MARCA.test(original)) return href; // já marcado (ex.: «Abrir a conversa» do formulário): não se perde o CTA
    const t = original.replace(MARCA, '');
    const marca = `(Ref ${[ref || 'direto', cta && `via ${cta}`].filter(Boolean).join(', ')})`;
    // encodeURIComponent à mão: o URLSearchParams escreve os espaços como «+», que nem todos os WhatsApp leem
    return `${u.origin}${u.pathname}?text=${encodeURIComponent(t ? `${t}\n\n${marca}` : marca)}`;
  } catch {
    return href;
  }
}
