// Valida o núcleo dos simuladores contra os valores do kit (calculators.md).
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/lib/calculadoras-nucleo.ts', import.meta.url), 'utf8')
  .replace('// @ts-nocheck', '').replace('export const CALC', 'globalThis.CALC');
new Function(src)();
const C = globalThis.CALC;
const c = C.simularCredito({ valor: 450000, entrada: 90000, anos: 30, tipo: 'var', euribor: 2.31, spread: 1.2 });
const i = C.simularIMT({ tipo: 'hpp', valor: 200000 });
const ok = c.prestacao.toFixed(2) === '1618.57' && c.mtic.toFixed(2) === '593753.02' && i.imt.toFixed(2) === '3747.08';
console.log('prestação', c.prestacao.toFixed(2), 'MTIC', c.mtic.toFixed(2), 'IMT', i.imt.toFixed(2), ok ? 'PASSA' : 'CHUMBA');
process.exit(ok ? 0 : 1);
