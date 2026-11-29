#!/usr/bin/env node
/**
 * Capturas de prova a 390x844 e 1440x900 num Chrome headless próprio (nunca o Chrome do Tomás).
 *   node scripts/capturas.ts <pasta-saida> [rota ...] [--ecras] [--rolar N]
 * --ecras: além da página inteira, um ficheiro por ecrã (scroll real, para as cenas presas ao scroll).
 * Fecha sempre o browser no fim (regra: pgrep -f headless=new tem de dar vazio).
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
mkdirSync(saida, { recursive: true });

const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
type Linha = { rota: string; vista: string; altura: number; ecras: number; transborda: boolean; erros: string[] };
const relatorio: Linha[] = [];
try {
  const vistas: [nome: string, vp: ViewportSize, mobile: boolean][] = [['390', { width: 390, height: 844 }, true], ['1440', { width: 1440, height: 900 }, false]];
  for (const [nome, vp, mobile] of vistas) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
    await travar(ctx); // nunca deixar mailto/tel/WhatsApp chegar ao macOS
    const page = await ctx.newPage();
    const erros: string[] = [];
    page.on('pageerror', (e) => erros.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    for (const rota of rotas) {
      await page.goto(BASE + rota, { waitUntil: 'networkidle' });
      await page.waitForTimeout(2200);
      const slug = rota.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home';
      const larg = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
      await page.screenshot({ path: join(saida, `${slug}-${nome}-dobra.jpg`), quality: 72, type: 'jpeg' });
      if (ecras) {
        const n = Math.ceil(larg.h / vp.height);
        for (let i = 1; i < n; i++) {
          await page.evaluate((y) => window.scrollTo(0, y), i * vp.height);
          await page.waitForTimeout(450);
          await page.screenshot({ path: join(saida, `${slug}-${nome}-e${String(i).padStart(2, '0')}.jpg`), quality: 60, type: 'jpeg' });
        }
        await page.evaluate(() => window.scrollTo(0, 0));
      } else {
        // página inteira: percorre primeiro para acordar o que entra com o scroll
        for (let y = 0; y < larg.h; y += vp.height / 2) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(60);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(300);
        await page.screenshot({ path: join(saida, `${slug}-${nome}-inteira.jpg`), quality: 55, type: 'jpeg', fullPage: true });
      }
      relatorio.push({ rota, vista: nome, altura: larg.h, ecras: +(larg.h / vp.height).toFixed(1), transborda: larg.sw > larg.cw, erros: [...erros] });
      erros.length = 0;
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
writeFileSync(join(saida, 'relatorio.json'), JSON.stringify(relatorio, null, 2));
console.log(JSON.stringify(relatorio));
