/**
 * Trava dos testes: nenhuma página aberta por um robô pode passar mailto:, tel:, sms:, WhatsApp ou
 * um envio de formulário para o macOS (a 29/11/2026 abriram-se 15 rascunhos no Mail do Tomás).
 * Usar em TODOS os scripts que abrem páginas: await travar(context).
 */
import type { BrowserContext } from 'playwright-core';

declare global {
  interface Window { __bloqueados?: string[] }
}
const PROIBIDO = /^(mailto|tel|sms|whatsapp|facetime|skype|intent):/i;
const WA = /(^https?:\/\/(api\.)?wa\.me\/|whatsapp\.com\/send)/i;

export async function travar(ctx: BrowserContext): Promise<void> {
  await ctx.addInitScript(() => {
    const regista = (u: unknown): void => { (window.__bloqueados ||= []).push(String(u)); };
    const mau = (u: unknown): boolean => /^(mailto|tel|sms|whatsapp|facetime):/i.test(String(u)) || /wa\.me\/|whatsapp\.com\/send/i.test(String(u));
    window.open = (u?: string | URL) => { regista(u); return null; };
    document.addEventListener('click', (e) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (a && mau(a.getAttribute('href'))) { e.preventDefault(); e.stopImmediatePropagation(); regista(a.href); }
    }, true);
    document.addEventListener('submit', (e) => { e.preventDefault(); regista('submit:' + (e.target instanceof HTMLFormElement ? e.target.action : '')); }, true);
    try {
      const assign = Location.prototype.assign;
      Location.prototype.assign = function (this: Location, u: string | URL) { if (mau(u)) return regista(u); return assign.call(this, u); };
    } catch {}
  });
  await ctx.route('**/*', (route) => {
    const u = route.request().url();
    if (PROIBIDO.test(u) || WA.test(u)) return route.abort();
    return route.continue();
  });
}
