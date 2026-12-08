'use client';
import { useEffect, useMemo, useState } from 'react';
import { CALC } from '@/lib/calculadoras-nucleo';
import { IconeWhatsApp } from '@/components/icones';
import { waHref } from '@/lib/origem';
import type { Lang } from '@/content/i18n';

/**
 * Os três simuladores do kit realtor-landing (references/calculators.md), com as regras de UX de lá:
 * inputs de texto no formato da língua, recálculo em tempo real sem botão, botões segmentados com aria-pressed,
 * painel de resultado aria-live que nunca salta, aviso legal antes do CTA e CTA de WhatsApp com os valores
 * que a própria pessoa escreveu (chega uma conversa já qualificada). As contas são as mesmas nas duas línguas.
 */

/** Ler e escrever números na língua da página: em inglês a vírgula separa milhares e o ponto é decimal. */
function formatos(lang: Lang) {
  if (lang === 'pt') {
    return {
      n: (s: string) => CALC.parseNumPT(s) as number,
      eur: (v: number) => CALC.money(v) as string,
      pc: (v: number) => CALC.pc(v) as string,
      inteiro: (v: number) => new Intl.NumberFormat('pt-PT').format(Math.round(v)),
    };
  }
  const eurEN = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pcEN = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return {
    n: (s: string) => {
      const limpo = String(s).replace(/[\s€%]/g, '').replace(/,/g, '');
      return limpo === '' || limpo === '-' ? NaN : Number(limpo);
    },
    eur: (v: number) => (isFinite(v) ? eurEN.format(v) : '—'),
    pc: (v: number) => (isFinite(v) ? `${pcEN.format(v)}%` : '—'),
    inteiro: (v: number) => new Intl.NumberFormat('en-GB').format(Math.round(v)),
  };
}

function Campo({ rotulo, valor, muda, sufixo, ajuda }: { rotulo: string; valor: string; muda: (v: string) => void; sufixo?: string; ajuda?: string }) {
  return (
    <label className="campo sim-campo">
      <span>{rotulo}</span>
      <span className="sim-campo__caixa">
        <input type="text" inputMode="decimal" value={valor} onChange={(e) => muda(e.target.value)} />
        {sufixo && <i aria-hidden="true">{sufixo}</i>}
      </span>
      {ajuda && <small>{ajuda}</small>}
    </label>
  );
}

function Segmentos<T extends string>({ rotulo, opcoes, valor, muda }: { rotulo: string; opcoes: [T, string][]; valor: T; muda: (v: T) => void }) {
  return (
    <div className="sim-seg">
      <span className="sim-seg__rotulo">{rotulo}</span>
      <div role="group" aria-label={rotulo} className="sim-seg__grupo">
        {opcoes.map(([v, nome]) => (
          <button key={v} type="button" aria-pressed={valor === v} onClick={() => muda(v)}>
            {nome}
          </button>
        ))}
      </div>
    </div>
  );
}

function Resultado({ principal, rotulo, linhas, aviso, cta, mensagem, onde }: { principal: string; rotulo: string; linhas: [string, string, boolean?][]; aviso: string; cta: string; mensagem: string; onde: string }) {
  return (
    <div className="sim-res" aria-live="polite">
      <p className="sim-res__rotulo">{rotulo}</p>
      <p className="sim-res__valor">{principal}</p>
      <dl className="sim-res__linhas">
        {linhas.map(([k, v, esconder]) => (
          <div key={k} hidden={esconder}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="sim-res__aviso" role="note">{aviso}</p>
      <a className="btn" href={waHref(mensagem)} target="_blank" rel="noopener" data-cta={`simulador-${onde}`}>
        <IconeWhatsApp className="wa-ico" /> {cta}
      </a>
    </div>
  );
}

const sufixoAnos = (lang: Lang) => (lang === 'pt' ? 'anos' : 'years');
const minimoZero = (lang: Lang) => (lang === 'pt' ? 'Mínimo 0 %: conta como 0 %.' : 'Minimum 0%: counted as 0%.');

/* ---------------- crédito habitação ---------------- */
export function SimCredito({ lang = 'pt' }: { lang?: Lang }) {
  const f = formatos(lang);
  const { n, eur } = f;
  const pt = lang === 'pt';
  const [valor, setValor] = useState(pt ? '200 000' : '200,000');
  const [entrada, setEntrada] = useState(pt ? '20 000' : '20,000');
  const [anos, setAnos] = useState('30');
  const [tipo, setTipo] = useState<'var' | 'fix'>('var');
  const [euribor, setEuribor] = useState(pt ? '2,31' : '2.31');
  const [spread, setSpread] = useState(pt ? '1,2' : '1.2');
  const [fixa, setFixa] = useState(pt ? '3,3' : '3.3');

  // ?valor= vem da ficha do imóvel
  useEffect(() => {
    const v = new URLSearchParams(location.search).get('valor');
    if (v && +v > 0) {
      setValor(f.inteiro(+v));
      setEntrada(f.inteiro(+v * 0.1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const r = useMemo(
    () => CALC.simularCredito({ valor: n(valor), entrada: n(entrada), anos: Math.min(40, Math.max(5, n(anos) || 30)), tipo, euribor: Math.max(0, n(euribor) || 0), spread: Math.max(0, n(spread) || 0), taxaFixa: Math.max(0, n(fixa) || 0) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [valor, entrada, anos, tipo, euribor, spread, fixa],
  );
  const ltv = isFinite(r.ltv) ? Math.round(r.ltv) : 0;
  const ajudaEntrada = pt
    ? isFinite(r.ltv) && r.ltv > 90
      ? `Financiamento de ${ltv} % do valor. Na habitação própria os bancos financiam no máximo 90 %: a entrada tem de ser de pelo menos ${eur(n(valor) * 0.1)}.`
      : `Financiamento de ${ltv} % do valor.`
    : isFinite(r.ltv) && r.ltv > 90
      ? `Loan of ${ltv}% of the price. For a main home, banks lend at most 90%: the deposit must be at least ${eur(n(valor) * 0.1)}.`
      : `Loan of ${ltv}% of the price.`;
  const msg = pt
    ? `Olá André, simulei o crédito no seu site: imóvel ${eur(n(valor))}, entrada ${eur(n(entrada))}, ${n(anos)} anos. Prestação estimada ${eur(r.prestacao)}. Pode ajudar-me?`
    : `Hello André, I used the mortgage calculator on your website: price ${eur(n(valor))}, deposit ${eur(n(entrada))}, ${n(anos)} years. Estimated monthly payment ${eur(r.prestacao)}. Can you help me?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <Campo rotulo={pt ? 'Valor do imóvel' : 'Property price'} valor={valor} muda={setValor} sufixo="€" />
        <Campo rotulo={pt ? 'Entrada' : 'Deposit'} valor={entrada} muda={setEntrada} sufixo="€" ajuda={ajudaEntrada} />
        <Campo rotulo={pt ? 'Prazo' : 'Term'} valor={anos} muda={setAnos} sufixo={sufixoAnos(lang)} ajuda={pt ? 'Entre 5 e 40 anos.' : 'Between 5 and 40 years.'} />
        <Segmentos rotulo={pt ? 'Taxa' : 'Rate'} opcoes={[['var', pt ? 'Variável' : 'Variable'], ['fix', pt ? 'Fixa' : 'Fixed']]} valor={tipo} muda={setTipo} />
        {tipo === 'var' ? (
          <div className="sim-form__par">
            <Campo rotulo="Euribor" valor={euribor} muda={setEuribor} sufixo="%" ajuda={n(euribor) < 0 ? minimoZero(lang) : undefined} />
            <Campo rotulo="Spread" valor={spread} muda={setSpread} sufixo="%" ajuda={n(spread) < 0 ? minimoZero(lang) : undefined} />
          </div>
        ) : (
          <Campo rotulo={pt ? 'Taxa fixa proposta' : 'Fixed rate offered'} valor={fixa} muda={setFixa} sufixo="%" ajuda={n(fixa) < 0 ? minimoZero(lang) : undefined} />
        )}
      </div>
      <Resultado
        onde="credito"
        rotulo={pt ? 'Prestação mensal estimada' : 'Estimated monthly payment'}
        principal={eur(r.prestacao)}
        linhas={
          pt
            ? [
                ['Montante financiado', eur(r.financiado)],
                ['TAN', f.pc(r.tan)],
                ['Imposto do selo do crédito', eur(r.selo)],
                ['Dinheiro no início (entrada e selo)', eur(r.dinheiroInicio)],
                ['MTIC (total a pagar ao banco)', eur(r.mtic)],
              ]
            : [
                ['Loan amount', eur(r.financiado)],
                ['Interest rate (TAN)', f.pc(r.tan)],
                ['Stamp duty on the loan', eur(r.selo)],
                ['Cash needed upfront (deposit and stamp duty)', eur(r.dinheiroInicio)],
                ['Total repaid to the bank (MTIC)', eur(r.mtic)],
              ]
        }
        aviso={
          pt
            ? 'Simulação indicativa, sem valor contratual. Não inclui comissões do banco, avaliação, seguros de vida e multirriscos, nem o IMT e o selo da compra: esses estão no simulador de IMT.'
            : 'An estimate only, not a loan offer. It leaves out bank fees, the valuation, life and home insurance, and the IMT and stamp duty on the purchase: those are in the IMT calculator.'
        }
        cta={pt ? 'Quero ajuda com o crédito' : 'I want help with the mortgage'}
        mensagem={msg}
      />
    </div>
  );
}

/* ---------------- IMT ---------------- */
type TipoIMT = 'hpp' | 'sec' | 'terreno' | 'outros' | 'rustico';
export function SimIMT({ lang = 'pt' }: { lang?: Lang }) {
  const { n, eur } = formatos(lang);
  const pt = lang === 'pt';
  const [tipo, setTipo] = useState<TipoIMT>('hpp');
  const [valor, setValor] = useState(pt ? '200 000' : '200,000');
  const [compradores, setCompradores] = useState<'1' | '2'>('1');
  const [idade1, setIdade1] = useState('40');
  const [primeira1, setPrimeira1] = useState<'s' | 'n'>('n');
  const [idade2, setIdade2] = useState('40');
  const [primeira2, setPrimeira2] = useState<'s' | 'n'>('n');
  const [residencia, setResidencia] = useState<'pt' | 'fora'>('pt');
  const habitacao = tipo === 'hpp' || tipo === 'sec';
  const naoResidente = habitacao && residencia === 'fora';
  const r = useMemo(
    () => CALC.simularIMT({ tipo, valor: n(valor), compradores: +compradores, idade1: n(idade1), primeira1: primeira1 === 's', idade2: n(idade2), primeira2: primeira2 === 's', naoResidente }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tipo, valor, compradores, idade1, primeira1, idade2, primeira2, naoResidente],
  );
  const notas: Record<string, string> = pt
    ? {
        'jovem-total': 'Com o IMT Jovem, até 35 anos e primeira habitação própria.',
        'jovem-quota': 'IMT Jovem aplicado à quota de quem tem direito.',
        'acima-do-teto': 'O valor passa o teto do IMT Jovem: paga a tabela normal.',
        'sem-beneficio': 'Sem IMT Jovem: só até 35 anos e na primeira habitação própria.',
        'nao-residente': 'Residência fiscal fora de Portugal: taxa única de 7,5 %, sem IMT Jovem. Há exceções, por exemplo para arrendar: fale comigo.',
        normal: '',
      }
    : {
        'jovem-total': 'With IMT Jovem: buyers up to 35 years old, first main home.',
        'jovem-quota': 'IMT Jovem applied to the share of the buyer who qualifies.',
        'acima-do-teto': 'The price is above the IMT Jovem ceiling: the normal table applies.',
        'sem-beneficio': 'No IMT Jovem: it is only for buyers up to 35 years old, on a first main home.',
        'nao-residente': 'Tax residence outside Portugal: a flat 7.5% rate, without IMT Jovem. There are exceptions, for example to rent the home out: talk to me.',
        normal: '',
      };
  const simNao: [string, string][] = pt ? [['s', 'Sim'], ['n', 'Não']] : [['s', 'Yes'], ['n', 'No']];
  const msg = pt
    ? `Olá André, simulei o IMT no seu site: imóvel ${eur(n(valor))}, total de impostos ${eur(r.total)}. Pode ajudar-me com a compra?`
    : `Hello André, I used the IMT calculator on your website: price ${eur(n(valor))}, total taxes ${eur(r.total)}. Can you help me with the purchase?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <label className="campo sim-campo">
          <span>{pt ? 'Tipo de imóvel' : 'Type of property'}</span>
          <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoIMT)}>
            <option value="hpp">{pt ? 'Habitação própria e permanente' : 'Main home (permanent residence)'}</option>
            <option value="sec">{pt ? 'Habitação secundária ou para arrendar' : 'Second home or to rent out'}</option>
            <option value="terreno">{pt ? 'Terreno para construção' : 'Building land'}</option>
            <option value="rustico">{pt ? 'Prédio rústico' : 'Rural land'}</option>
            <option value="outros">{pt ? 'Outros prédios urbanos' : 'Other urban property'}</option>
          </select>
        </label>
        <Campo rotulo={pt ? 'Valor da compra' : 'Purchase price'} valor={valor} muda={setValor} sufixo="€" />
        {habitacao && (
          <Segmentos
            rotulo={pt ? 'Residência fiscal' : 'Tax residence'}
            opcoes={[['pt', pt ? 'Em Portugal' : 'In Portugal'], ['fora', pt ? 'Fora de Portugal' : 'Outside Portugal']]}
            valor={residencia}
            muda={setResidencia}
          />
        )}
        {tipo === 'hpp' && !naoResidente && (
          <>
            <Segmentos rotulo={pt ? 'Compradores' : 'Buyers'} opcoes={[['1', pt ? 'Um' : 'One'], ['2', pt ? 'Dois' : 'Two']]} valor={compradores} muda={setCompradores} />
            <div className="sim-form__par">
              <Campo rotulo={compradores === '2' ? (pt ? 'Idade do 1.º' : 'Age of buyer 1') : pt ? 'Idade' : 'Age'} valor={idade1} muda={setIdade1} sufixo={sufixoAnos(lang)} />
              <Segmentos rotulo={pt ? 'Primeira casa?' : 'First home?'} opcoes={simNao as [('s' | 'n'), string][]} valor={primeira1} muda={setPrimeira1} />
            </div>
            {compradores === '2' && (
              <div className="sim-form__par">
                <Campo rotulo={pt ? 'Idade do 2.º' : 'Age of buyer 2'} valor={idade2} muda={setIdade2} sufixo={sufixoAnos(lang)} />
                <Segmentos rotulo={pt ? 'Primeira casa?' : 'First home?'} opcoes={simNao as [('s' | 'n'), string][]} valor={primeira2} muda={setPrimeira2} />
              </div>
            )}
          </>
        )}
      </div>
      <Resultado
        onde="imt"
        rotulo={pt ? 'Impostos na compra' : 'Taxes on the purchase'}
        principal={eur(r.total)}
        linhas={[
          ['IMT', eur(r.imt)],
          [pt ? 'Imposto do selo (0,8 %)' : 'Stamp duty (0.8%)', eur(r.selo)],
          [pt ? 'Poupança com o IMT Jovem' : 'Saving with IMT Jovem', eur(r.poupanca), !(r.poupanca > 0.5)],
          [pt ? 'Nota' : 'Note', notas[r.estado] || '', !notas[r.estado]],
        ]}
        aviso={
          pt
            ? `Escalões de ${CALC.IMT_ANO} do IMT do Continente. Simulação indicativa, sem valor oficial.`
            : `${CALC.IMT_ANO} IMT brackets for mainland Portugal. An estimate only, with no official value.`
        }
        cta={pt ? 'Quero ajuda com a compra' : 'I want help with the purchase'}
        mensagem={msg}
      />
    </div>
  );
}

/* ---------------- mais-valias ---------------- */
export function SimMaisValias({ lang = 'pt' }: { lang?: Lang }) {
  const { n, eur } = formatos(lang);
  const pt = lang === 'pt';
  const [compra, setCompra] = useState(pt ? '120 000' : '120,000');
  const [venda, setVenda] = useState(pt ? '200 000' : '200,000');
  const [coef, setCoef] = useState(pt ? '1,00' : '1.00');
  const [despesas, setDespesas] = useState(pt ? '5 000' : '5,000');
  const [reinveste, setReinveste] = useState<'s' | 'n'>('n');
  const [amortizacao, setAmortizacao] = useState('0');
  const [reinvestimento, setReinvestimento] = useState('0');
  const [taxa, setTaxa] = useState('32');
  const r = useMemo(
    () => CALC.simularMaisValias({ compra: n(compra), venda: n(venda), coef: n(coef) || 1, despesas: n(despesas), reinveste: reinveste === 's', amortizacao: n(amortizacao), reinvestimento: n(reinvestimento), taxaIRS: Number(taxa) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [compra, venda, coef, despesas, reinveste, amortizacao, reinvestimento, taxa],
  );
  const msg = pt
    ? `Olá André, simulei as mais-valias no seu site: compra ${eur(n(compra))}, venda ${eur(n(venda))}. Imposto estimado ${eur(r.imposto)}. Podemos falar sobre a venda?`
    : `Hello André, I used the capital gains calculator on your website: bought for ${eur(n(compra))}, selling for ${eur(n(venda))}. Estimated tax ${eur(r.imposto)}. Can we talk about the sale?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <div className="sim-form__par">
          <Campo rotulo={pt ? 'Valor de compra' : 'Purchase price'} valor={compra} muda={setCompra} sufixo="€" />
          <Campo rotulo={pt ? 'Valor de venda' : 'Sale price'} valor={venda} muda={setVenda} sufixo="€" />
        </div>
        <div className="sim-form__par">
          <Campo
            rotulo={pt ? 'Coeficiente do ano da compra' : 'Inflation coefficient for the purchase year'}
            valor={coef}
            muda={setCoef}
            ajuda={pt ? 'Portaria anual das Finanças. Na dúvida, 1,00.' : 'Set each year by the Portuguese Tax Authority. If unsure, 1.00.'}
          />
          <Campo
            rotulo={pt ? 'Obras e despesas' : 'Works and expenses'}
            valor={despesas}
            muda={setDespesas}
            sufixo="€"
            ajuda={pt ? 'Dos últimos 12 anos, com fatura.' : 'From the last 12 years, with invoices.'}
          />
        </div>
        <Segmentos
          rotulo={pt ? 'Vai reinvestir noutra casa própria?' : 'Will you reinvest in another main home?'}
          opcoes={pt ? [['s', 'Sim'], ['n', 'Não']] : [['s', 'Yes'], ['n', 'No']]}
          valor={reinveste}
          muda={setReinveste}
        />
        {reinveste === 's' && (
          <div className="sim-form__par">
            <Campo rotulo={pt ? 'Crédito a amortizar na venda' : 'Mortgage paid off at the sale'} valor={amortizacao} muda={setAmortizacao} sufixo="€" />
            <Campo rotulo={pt ? 'Valor a reinvestir' : 'Amount to reinvest'} valor={reinvestimento} muda={setReinvestimento} sufixo="€" />
          </div>
        )}
        <label className="campo sim-campo">
          <span>{pt ? 'A sua taxa marginal de IRS' : 'Your top income tax (IRS) rate'}</span>
          <select value={taxa} onChange={(e) => setTaxa(e.target.value)}>
            {(CALC.ESCALOES_IRS as number[]).map((t) => (
              <option key={t} value={String(t)}>{pt ? `${String(t).replace('.', ',')} %` : `${t}%`}</option>
            ))}
          </select>
        </label>
      </div>
      <Resultado
        onde="mais-valias"
        rotulo={r.semMaisValia ? (pt ? 'Sem mais-valia a pagar' : 'No capital gains tax to pay') : pt ? 'Imposto estimado' : 'Estimated tax'}
        principal={eur(r.imposto)}
        linhas={
          pt
            ? [
                ['Mais-valia bruta', eur(r.bruta)],
                ['Isento por reinvestimento', eur(r.isentoValor), !(r.isentoValor > 0.5)],
                ['Valor tributável (50 %)', eur(r.tributavel)],
              ]
            : [
                ['Gross capital gain', eur(r.bruta)],
                ['Exempt through reinvestment', eur(r.isentoValor), !(r.isentoValor > 0.5)],
                ['Taxable amount (50%)', eur(r.tributavel)],
              ]
        }
        aviso={
          pt
            ? 'Estimativa, não é aconselhamento fiscal. Confirme o coeficiente do ano da compra e fale com o seu contabilista.'
            : 'An estimate, not tax advice. It assumes Portuguese tax residence. Confirm the coefficient for your purchase year and talk to your accountant.'
        }
        cta={pt ? 'Falar comigo sobre a venda' : 'Talk to me about the sale'}
        mensagem={msg}
      />
    </div>
  );
}
