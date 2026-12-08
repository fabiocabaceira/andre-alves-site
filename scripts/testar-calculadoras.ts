// Valida o núcleo dos simuladores contra os valores do kit (calculators.md) e as tabelas do IMT de 2026.
import { CALC } from '../src/lib/calculadoras-nucleo.ts';

const c = CALC.simularCredito({ valor: 450000, entrada: 90000, anos: 30, tipo: 'var', euribor: 2.31, spread: 1.2 });
const casos: [string, number, string][] = [
  ['IMT HPP 200 000 €', CALC.simularIMT({ tipo: 'hpp', valor: 200000 }).imt, '3542.04'],
  ['IMT secundária 200 000 €', CALC.simularIMT({ tipo: 'sec', valor: 200000 }).imt, '4605.50'],
  ['IMT Jovem 300 000 €', CALC.simularIMT({ tipo: 'hpp', valor: 300000, idade1: 30, primeira1: true }).imt, '0.00'],
  ['IMT não residente 200 000 €', CALC.simularIMT({ tipo: 'hpp', valor: 200000, naoResidente: true }).imt, '15000.00'],
  ['prestação', c.prestacao, '1618.57'],
  ['MTIC', c.mtic, '593753.02'],
];
let ok = true;
for (const [nome, v, esperado] of casos) {
  const passa = v.toFixed(2) === esperado;
  ok &&= passa;
  console.log(nome, v.toFixed(2), passa ? 'PASSA' : `CHUMBA (esperado ${esperado})`);
}
process.exit(ok ? 0 : 1);
