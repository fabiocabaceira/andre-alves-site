#!/usr/bin/env node
/** Mede a altura total da home e de cada secção: node scripts/medir-alturas.ts [larguras] [rota]. Headless próprio com trava. */
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { travar } from './trava.ts';
const req = createRequire(join(homedir(), 'AgentMaybach/kit/'));
const { chromium } = req('playwright') as typeof import('playwright-core');
const [lista = '390', rota = '/'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
try {
  for (const l of lista.split(',').map(Number)) {
    const ctx = await browser.newContext({ viewport: { width: l, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await travar(ctx);
    const page = await ctx.newPage();
    await page.goto((process.env.BASE || 'http://localhost:4440') + rota, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => ({
      total: document.documentElement.scrollHeight,
      sw: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      partes: [...document.querySelectorAll('main > *, main section, #zonas, .premios')].map((e) => `${e.tagName.toLowerCase()}.${(e.className || '').toString().split(' ')[0]}${e.id ? '#' + e.id : ''}:${Math.round(e.getBoundingClientRect().height)}`),
    }));
    console.log(l, 'total', r.total, r.sw ? 'TRANSBORDA' : '', '\n ', r.partes.join('\n  '));
    await ctx.close();
  }
} finally { await browser.close(); }
