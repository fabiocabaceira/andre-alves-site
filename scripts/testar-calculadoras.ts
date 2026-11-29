// Valida o núcleo dos simuladores contra os valores do kit (calculators.md).
import { CALC } from '../src/lib/calculadoras-nucleo.ts';

const c = CALC.simularCredito({ valor: 450000, entrada: 90000, anos: 30, tipo: 'var', euribor: 2.31, spread: 1.2 });
const i = CALC.simularIMT({ tipo: 'hpp', valor: 200000 });
const ok = c.prestacao.toFixed(2) === '1618.57' && c.mtic.toFixed(2) === '593753.02' && i.imt.toFixed(2) === '3747.08';
console.log('prestação', c.prestacao.toFixed(2), 'MTIC', c.mtic.toFixed(2), 'IMT', i.imt.toFixed(2), ok ? 'PASSA' : 'CHUMBA');
process.exit(ok ? 0 : 1);
