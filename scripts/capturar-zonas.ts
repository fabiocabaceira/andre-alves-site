#!/usr/bin/env node
/**
 * Capturas de pormenor: node scripts/capturar-zonas.ts <pasta> <prefixo> <rota> <seletor> [larguras]
 * Desce até ao elemento com scroll normal e fotografa a zona dele no ecrã. Chrome headless próprio, com a trava
 * de mailto/tel/WhatsApp; fecha sempre.
 */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { travar } from './trava.ts';
const req = createRequire(join(homedir(), 'AgentMaybach/kit/'));
const { chromium } = req('playwright') as typeof import('playwright-core');
const [saida, prefixo, rota, seletor, lista = '390,393,1440'] = process.argv.slice(2);
mkdirSync(saida, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:4440';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
type Linha = { l: number; transborda: boolean; erros: string[] };
const out: Linha[] = [];
try {
  for (const l of lista.split(',').map(Number)) {
    const mobile = l < 900;
    const ctx = await browser.newContext({ viewport: { width: l, height: mobile ? 852 : l >= 1900 ? 1080 : 900 }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
    await travar(ctx);
    const page = await ctx.newPage();
    const erros: string[] = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    await page.goto(BASE + rota, { waitUntil: 'networkidle' });
    const el = page.locator(seletor).first();
    if (seletor !== 'topo') { await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(1500); }
    else await page.waitForTimeout(1200);
    const ficheiro = join(saida, `${prefixo}-${l}.jpg`);
    const off = Number(process.env.OFFSET || 0);
    if (off && seletor !== 'topo') {
      await page.evaluate(([sel, o]) => { const e = document.querySelector(sel); if (e) window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - o); }, [seletor, off] as const);
      await page.waitForTimeout(1200);
    }
    if (seletor === 'topo' || off) await page.screenshot({ path: ficheiro, quality: 80, type: 'jpeg' });
    else await el.screenshot({ path: ficheiro, quality: 80, type: 'jpeg' });
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    out.push({ l, transborda: m.sw > m.cw, erros });
    await ctx.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify(out));
