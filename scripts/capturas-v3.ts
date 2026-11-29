#!/usr/bin/env node
/**
 * Capturas v3 (29/11/2026): 390, 393 e 430 com área segura SIMULADA (Dynamic Island) e 1440.
 *   node scripts/capturas-v3.ts <pasta> [rota ...] [--ecras]
 * O headless não deixa forçar env(safe-area-inset-*): o site lê --sa-t/--sa-b, e aqui pomo-los à mão (59/34 px no
 * 393x852 e 430x932, como o iPhone 15/16 Pro e Pro Max) e desenhamos a ilha e a barra de casa por cima da captura,
 * para se ver se alguma coisa fica tapada. Chrome headless próprio, trava de mailto/tel/WhatsApp, fecha sempre.
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import type { ViewportSize } from 'playwright-core';
import { travar } from './trava.ts';

const req = createRequire(join(homedir(), 'AgentMaybach/kit/'));
const { chromium } = req('playwright') as typeof import('playwright-core');
const args = process.argv.slice(2);
const saida = args[0];
const ecras = args.includes('--ecras');
const rotas = args.slice(1).filter((a) => a.startsWith('/'));
if (!rotas.length) rotas.push('/');
const BASE = process.env.BASE || 'http://localhost:4440';
const VISTAS = (process.env.VISTAS || '390,393s,430s,1440').split(',');
mkdirSync(saida, { recursive: true });

/** Área segura simulada: topo e fundo em px e a ilha como [esquerda, topo, largura, altura]. */
type AreaSegura = { t: number; b: number; ilha: [number, number, number, number] };
type Vista = { vp: ViewportSize; mobile: boolean; sa: AreaSegura | null };
const defs: Record<string, Vista> = {
  '390': { vp: { width: 390, height: 844 }, mobile: true, sa: null },
  '393s': { vp: { width: 393, height: 852 }, mobile: true, sa: { t: 59, b: 34, ilha: [126, 11, 141, 37] } },
  '430s': { vp: { width: 430, height: 932 }, mobile: true, sa: { t: 59, b: 34, ilha: [145, 11, 140, 37] } },
  '1440': { vp: { width: 1440, height: 900 }, mobile: false, sa: null },
};

const ilha = (sa: AreaSegura): string => `
  :root { --sa-t: ${sa.t}px !important; --sa-b: ${sa.b}px !important; }
  html::after { content: ""; position: fixed; z-index: 2147483647; left: ${sa.ilha[0]}px; top: ${sa.ilha[1]}px; width: ${sa.ilha[2]}px; height: ${sa.ilha[3]}px; border-radius: 20px; background: #000; pointer-events: none; }
  html::before { content: ""; position: fixed; z-index: 2147483647; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #000; pointer-events: none; }
`;

const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
type Linha = { rota: string; vista: string; altura: number; transborda: boolean; erros: string[]; bloqueados: string[] };
const relatorio: Linha[] = [];
try {
  for (const nome of VISTAS) {
    const vista = defs[nome];
    if (!vista) throw new Error(`vista desconhecida: ${nome} (há ${Object.keys(defs).join(', ')})`);
    const { vp, mobile, sa } = vista;
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
    await travar(ctx);
    const page = await ctx.newPage();
    const erros: string[] = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    for (const rota of rotas) {
      await page.goto(BASE + rota, { waitUntil: 'networkidle' });
      if (sa) await page.addStyleTag({ content: ilha(sa) });
      await page.waitForTimeout(1600);
      const slug = rota.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home';
      const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
      await page.screenshot({ path: join(saida, `${slug}-${nome}-dobra.jpg`), quality: 78, type: 'jpeg' });
      if (ecras) {
        const passo = Math.round(vp.height * 0.8);
        for (let i = 1, y = passo; y < m.h - vp.height * 0.3; i++, y += passo) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(500);
          await page.screenshot({ path: join(saida, `${slug}-${nome}-e${String(i).padStart(2, '0')}.jpg`), quality: 66, type: 'jpeg' });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
      } else {
        for (let y = 0; y < m.h; y += vp.height / 2) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(60);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: join(saida, `${slug}-${nome}-inteira.jpg`), quality: 60, type: 'jpeg', fullPage: true });
      }
      const bloqueados = await page.evaluate(() => window.__bloqueados || []);
      relatorio.push({ rota, vista: nome, altura: m.h, transborda: m.sw > m.cw, erros: [...erros], bloqueados });
      erros.length = 0;
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(saida, 'relatorio.json'), JSON.stringify(relatorio, null, 2));
console.log(JSON.stringify(relatorio));
