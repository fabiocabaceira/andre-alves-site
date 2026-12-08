#!/usr/bin/env node
/**
 * Cartões de partilha 1200x630 (skill link-preview-site): o nome, a linha de prova e a marca,
 * o retrato à direita, nada a menos de 60 px da margem. Um cartão por rota que vale a pena partilhar.
 *   1. npm run build && npm run servir   (precisa do site em http://localhost:4440 para as fontes e as fotos)
 *   2. npm run og                        → public/og/<nome>-<versão>.jpg
 * Chrome headless próprio, fechado no fim (nunca o Chrome do Tomás).
 */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

const { chromium } = createRequire(join(homedir(), '.claude/agentmaybach/kit/'))('playwright') as typeof import('playwright-core');
const BASE = process.env.BASE || 'http://localhost:4440';
const versaoLida = /OG_VERSAO = '([^']+)'/.exec(readFileSync('src/lib/seo.tsx', 'utf8'));
if (!versaoLida) throw new Error('OG_VERSAO não encontrado em src/lib/seo.tsx');
const VERSAO = versaoLida[1];
const zonas = [...readFileSync('src/content/site.ts', 'utf8').matchAll(/slug: '([a-z-]+)', nome: '([^']+)'/g)].map((m) => ({ slug: m[1], nome: m[2] }));
// Os imóveis reais vêm do imoveis.json (o imoveis.ts só os adapta): ler o .ts deixava as fichas sem cartão.
type Bruto = { slug: string; local: string; concelho: string; titulo: string; tituloEn: string; preco: number | null };
const imoveis = (JSON.parse(readFileSync('src/content/imoveis.json', 'utf8')).imoveis as Bruto[]).map((b) => ({
  slug: b.slug,
  local: b.local === b.concelho || b.local.startsWith(b.concelho) ? b.concelho : `${b.local}, ${b.concelho}`,
  pt: b.titulo,
  en: b.tituloEn || b.titulo,
  preco: b.preco || null,
}));
/** SO=imovel- gera só os cartões cujo nome começa assim (para não refazer os que já foram aprovados). */
const SO = process.env.SO || '';
const eur = (v: number): string => new Intl.NumberFormat('pt-PT').format(v) + ' €';

const PROVA_PT = 'Consultor RE/MAX premiado · Golden Club 2024 a 2026';
const PROVA_EN = 'Award-winning RE/MAX consultant · Golden Club 2024 to 2026';
/** Um cartão de partilha: nome do ficheiro, frase em itálico, linha de prova e o botão. */
type Cartao = { nome: string; linha: string; prova: string; cta: string; en?: boolean };
const cartoes: Cartao[] = [
  { nome: 'home', linha: 'especialista em proprietários.', prova: PROVA_PT, cta: 'Avaliar a minha casa' },
  { nome: 'home-en', linha: 'homeowner specialist.', prova: PROVA_EN, cta: 'Value my home', en: true },
  { nome: 'imoveis', linha: 'casas à venda em Alcobaça, Benedita e Porto de Mós.', prova: PROVA_PT, cta: 'Ver imóveis' },
  { nome: 'imoveis-en', linha: 'homes for sale in the Leiria region.', prova: PROVA_EN, cta: 'See homes', en: true },
  { nome: 'vender', linha: 'quanto vale a sua casa?', prova: 'Especialista em proprietários · Respiro Imobiliário', cta: 'Avaliar a minha casa' },
  { nome: 'vender-en', linha: 'what is your home worth?', prova: 'Homeowner specialist · RE/MAX', cta: 'Value my home', en: true },
  { nome: 'sobre', linha: 'nascido e criado em Turquel.', prova: 'Prémios RE/MAX de 2022 a 2026', cta: 'Falar comigo' },
  { nome: 'sobre-en', linha: 'born and raised in Turquel.', prova: 'RE/MAX awards from 2022 to 2026', cta: 'Talk to me', en: true },
  { nome: 'simuladores', linha: 'simuladores de crédito, IMT e mais-valias.', prova: PROVA_PT, cta: 'Fazer as contas' },
  { nome: 'sim-credito', linha: 'simulador de crédito habitação.', prova: PROVA_PT, cta: 'Fazer as contas' },
  { nome: 'sim-imt', linha: 'simulador de IMT e imposto do selo.', prova: PROVA_PT, cta: 'Fazer as contas' },
  { nome: 'sim-mais-valias', linha: 'simulador de mais-valias.', prova: PROVA_PT, cta: 'Fazer as contas' },
  ...zonas.map((z) => ({ nome: `zona-${z.slug}`, linha: `vender casa em ${z.nome}.`, prova: PROVA_PT, cta: 'Avaliar a minha casa' })),
  ...imoveis.map((i) => ({ nome: `imovel-${i.slug}`, linha: `${i.pt.charAt(0).toLowerCase()}${i.pt.slice(1)}.`, prova: `${i.local}${i.preco ? ' · ' + eur(i.preco) : ''}`, cta: 'Marcar visita' })),
];

const AA = `<svg viewBox="0 0 66 44" width="66" height="44" aria-hidden="true"><g stroke="#fff" fill="none"><path d="M3 41.5 L17 2.5" stroke-width="1.7"/><path d="M16.2 2.5 L30.6 41.5" stroke-width="5"/><path d="M35 41.5 L49 2.5" stroke-width="1.7"/><path d="M48.2 2.5 L62.6 41.5" stroke-width="5"/></g><rect x="7.5" y="26.4" width="51" height="3.4" fill="#DC1C2E"/></svg>`;

const html = (c: Cartao): string => `
<style>
  *{box-sizing:border-box;margin:0}
  html,body{width:1200px;height:630px;overflow:hidden;background:#071a45}
  .og{position:relative;width:1200px;height:630px;background:radial-gradient(120% 90% at 0% 100%,#0c2a66 0%,#071a45 60%);color:#fff;font-family:var(--f-texto),sans-serif;overflow:hidden}
  .og__foto{position:absolute;right:0;top:0;width:520px;height:630px}
  .og__foto img{width:100%;height:100%;object-fit:cover;object-position:50% 22%}
  .og__foto::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#071a45 0%,rgba(7,26,69,.55) 22%,rgba(7,26,69,0) 48%),linear-gradient(0deg,rgba(7,26,69,.55),rgba(7,26,69,0) 30%)}
  .og__texto{position:absolute;left:64px;top:62px;bottom:62px;width:660px;display:flex;flex-direction:column}
  .og__marca{display:flex;align-items:center;gap:16px;font-weight:600;font-size:19px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.82)}
  .og__nome{margin-top:auto;font-family:var(--f-display),serif;font-weight:500;font-size:92px;line-height:.98;letter-spacing:-.01em}
  .og__linha{margin-top:10px;font-family:var(--f-display),serif;font-style:italic;font-weight:500;font-size:${c.linha.length > 38 ? 46 : 56}px;line-height:1.05;max-width:640px;text-wrap:balance}
  .og__prova{margin-top:22px;font-size:23px;color:rgba(255,255,255,.84)}
  .og__fundo{margin-top:30px;display:flex;align-items:center;gap:20px}
  .og__cta{background:#DC1C2E;color:#fff;font-weight:700;font-size:23px;padding:15px 26px;border-radius:12px}
  .og__tel{font-weight:600;font-size:25px;letter-spacing:.02em}
  .og__barra{position:absolute;left:0;bottom:0;width:100%;height:8px;background:linear-gradient(90deg,#003DA5 0 50%,#DC1C2E 50% 100%)}
</style>
<div class="og">
  <div class="og__foto"><img src="/fotos/hero-andre-960.jpg" alt=""></div>
  <div class="og__texto">
    <div class="og__marca">${AA}<span>RE/MAX · Respiro Imobiliário</span></div>
    <div class="og__nome">André Alves,</div>
    <div class="og__linha">${c.linha}</div>
    <div class="og__prova">${c.prova}</div>
    <div class="og__fundo"><span class="og__cta">${c.cta}</span><span class="og__tel">${c.en ? '+351 ' : ''}916 848 943</span></div>
  </div>
  <div class="og__barra"></div>
</div>`;

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(BASE + '/privacidade/', { waitUntil: 'networkidle' });
  for (const c of cartoes.filter((c) => c.nome.startsWith(SO))) {
    await page.evaluate((h: string) => {
      document.documentElement.className = document.documentElement.className.replace(/\bjs\b/, '');
      document.body.innerHTML = h;
      document.body.style.cssText = 'margin:0;display:block';
      window.scrollTo(0, 0);
    }, html(c));
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => (i.complete ? 1 : new Promise((r) => (i.onload = i.onerror = r))))]));
    await page.screenshot({ path: `public/og/${c.nome}-${VERSAO}.jpg`, type: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  }
  console.log(`${cartoes.length} cartões em public/og (versão ${VERSAO})`);
} finally {
  await browser.close();
}
