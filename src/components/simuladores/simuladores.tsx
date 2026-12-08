'use client';
import { useEffect, useMemo, useState } from 'react';
import { CALC } from '@/lib/calculadoras-nucleo';
import { IconeWhatsApp } from '@/components/icones';
import { waHref } from '@/lib/origem';

/**
 * Os três simuladores do kit realtor-landing (references/calculators.md), com as regras de UX de lá:
 * inputs de texto em formato pt-PT, recálculo em tempo real sem botão, botões segmentados com aria-pressed,
 * painel de resultado aria-live que nunca salta, aviso legal antes do CTA e CTA de WhatsApp com os valores
 * que a própria pessoa escreveu (chega uma conversa já qualificada).
 */

const n = (s: string) => CALC.parseNumPT(s) as number;
const eur = (v: number) => CALC.money(v) as string;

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

/* ---------------- crédito habitação ---------------- */
export function SimCredito() {
  const [valor, setValor] = useState('200 000');
  const [entrada, setEntrada] = useState('20 000');
  const [anos, setAnos] = useState('30');
  const [tipo, setTipo] = useState<'var' | 'fix'>('var');
  const [euribor, setEuribor] = useState('2,31');
  const [spread, setSpread] = useState('1,2');
  const [fixa, setFixa] = useState('3,3');

  // ?valor= vem da ficha do imóvel
  useEffect(() => {
    const v = new URLSearchParams(location.search).get('valor');
    if (v && +v > 0) {
      const fmt = (x: number) => new Intl.NumberFormat('pt-PT').format(Math.round(x));
      setValor(fmt(+v));
      setEntrada(fmt(+v * 0.1));
    }
  }, []);

  const r = useMemo(
    () => CALC.simularCredito({ valor: n(valor), entrada: n(entrada), anos: Math.min(40, Math.max(5, n(anos) || 30)), tipo, euribor: Math.max(0, n(euribor) || 0), spread: Math.max(0, n(spread) || 0), taxaFixa: Math.max(0, n(fixa) || 0) }),
    [valor, entrada, anos, tipo, euribor, spread, fixa],
  );
  const msg = `Olá André, simulei o crédito no seu site: imóvel ${eur(n(valor))}, entrada ${eur(n(entrada))}, ${n(anos)} anos. Prestação estimada ${eur(r.prestacao)}. Pode ajudar-me?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <Campo rotulo="Valor do imóvel" valor={valor} muda={setValor} sufixo="€" />
        <Campo rotulo="Entrada" valor={entrada} muda={setEntrada} sufixo="€" ajuda={
            isFinite(r.ltv) && r.ltv > 90
              ? `Financiamento de ${Math.round(r.ltv)} % do valor. Na habitação própria os bancos financiam no máximo 90 %: a entrada tem de ser de pelo menos ${eur(n(valor) * 0.1)}.`
              : `Financiamento de ${isFinite(r.ltv) ? Math.round(r.ltv) : 0} % do valor.`
          } />
        <Campo rotulo="Prazo" valor={anos} muda={setAnos} sufixo="anos" ajuda="Entre 5 e 40 anos." />
        <Segmentos rotulo="Taxa" opcoes={[['var', 'Variável'], ['fix', 'Fixa']]} valor={tipo} muda={setTipo} />
        {tipo === 'var' ? (
          <div className="sim-form__par">
            <Campo rotulo="Euribor" valor={euribor} muda={setEuribor} sufixo="%" ajuda={n(euribor) < 0 ? 'Mínimo 0 %: conta como 0 %.' : undefined} />
            <Campo rotulo="Spread" valor={spread} muda={setSpread} sufixo="%" ajuda={n(spread) < 0 ? 'Mínimo 0 %: conta como 0 %.' : undefined} />
          </div>
        ) : (
          <Campo rotulo="Taxa fixa proposta" valor={fixa} muda={setFixa} sufixo="%" ajuda={n(fixa) < 0 ? 'Mínimo 0 %: conta como 0 %.' : undefined} />
        )}
      </div>
      <Resultado
        onde="credito"
        rotulo="Prestação mensal estimada"
        principal={eur(r.prestacao)}
        linhas={[
          ['Montante financiado', eur(r.financiado)],
          ['TAN', CALC.pc(r.tan)],
          ['Imposto do selo do crédito', eur(r.selo)],
          ['Dinheiro no início (entrada e selo)', eur(r.dinheiroInicio)],
          ['MTIC (total a pagar ao banco)', eur(r.mtic)],
        ]}
        aviso="Simulação indicativa, sem valor contratual. Não inclui comissões do banco, avaliação, seguros de vida e multirriscos, nem o IMT e o selo da compra: esses estão no simulador de IMT."
        cta="Quero ajuda com o crédito"
        mensagem={msg}
      />
    </div>
  );
}

/* ---------------- IMT ---------------- */
type TipoIMT = 'hpp' | 'sec' | 'terreno' | 'outros' | 'rustico';
export function SimIMT() {
  const [tipo, setTipo] = useState<TipoIMT>('hpp');
  const [valor, setValor] = useState('200 000');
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
    [tipo, valor, compradores, idade1, primeira1, idade2, primeira2, naoResidente],
  );
  const notas: Record<string, string> = {
    'jovem-total': 'Com o IMT Jovem, até 35 anos e primeira habitação própria.',
    'jovem-quota': 'IMT Jovem aplicado à quota de quem tem direito.',
    'acima-do-teto': 'O valor passa o teto do IMT Jovem: paga a tabela normal.',
    'sem-beneficio': 'Sem IMT Jovem: só até 35 anos e na primeira habitação própria.',
    'nao-residente': 'Residência fiscal fora de Portugal: taxa única de 7,5 %, sem IMT Jovem. Há exceções, por exemplo para arrendar: fale comigo.',
    normal: '',
  };
  const msg = `Olá André, simulei o IMT no seu site: imóvel ${eur(n(valor))}, total de impostos ${eur(r.total)}. Pode ajudar-me com a compra?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <label className="campo sim-campo">
          <span>Tipo de imóvel</span>
          <select value={tipo} onChange={(e) => setTipo(e.target.value as TipoIMT)}>
            <option value="hpp">Habitação própria e permanente</option>
            <option value="sec">Habitação secundária ou para arrendar</option>
            <option value="terreno">Terreno para construção</option>
            <option value="rustico">Prédio rústico</option>
            <option value="outros">Outros prédios urbanos</option>
          </select>
        </label>
        <Campo rotulo="Valor da compra" valor={valor} muda={setValor} sufixo="€" />
        {habitacao && (
          <Segmentos rotulo="Residência fiscal" opcoes={[['pt', 'Em Portugal'], ['fora', 'Fora de Portugal']]} valor={residencia} muda={setResidencia} />
        )}
        {tipo === 'hpp' && !naoResidente && (
          <>
            <Segmentos rotulo="Compradores" opcoes={[['1', 'Um'], ['2', 'Dois']]} valor={compradores} muda={setCompradores} />
            <div className="sim-form__par">
              <Campo rotulo={compradores === '2' ? 'Idade do 1.º' : 'Idade'} valor={idade1} muda={setIdade1} sufixo="anos" />
              <Segmentos rotulo="Primeira casa?" opcoes={[['s', 'Sim'], ['n', 'Não']]} valor={primeira1} muda={setPrimeira1} />
            </div>
            {compradores === '2' && (
              <div className="sim-form__par">
                <Campo rotulo="Idade do 2.º" valor={idade2} muda={setIdade2} sufixo="anos" />
                <Segmentos rotulo="Primeira casa?" opcoes={[['s', 'Sim'], ['n', 'Não']]} valor={primeira2} muda={setPrimeira2} />
              </div>
            )}
          </>
        )}
      </div>
      <Resultado
        onde="imt"
        rotulo="Impostos na compra"
        principal={eur(r.total)}
        linhas={[
          ['IMT', eur(r.imt)],
          ['Imposto do selo (0,8 %)', eur(r.selo)],
          ['Poupança com o IMT Jovem', eur(r.poupanca), !(r.poupanca > 0.5)],
          ['Nota', notas[r.estado] || '', !notas[r.estado]],
        ]}
        aviso={`Escalões de ${CALC.IMT_ANO} do IMT do Continente. Simulação indicativa, sem valor oficial.`}
        cta="Quero ajuda com a compra"
        mensagem={msg}
      />
    </div>
  );
}

/* ---------------- mais-valias ---------------- */
export function SimMaisValias() {
  const [compra, setCompra] = useState('120 000');
  const [venda, setVenda] = useState('200 000');
  const [coef, setCoef] = useState('1,00');
  const [despesas, setDespesas] = useState('5 000');
  const [reinveste, setReinveste] = useState<'s' | 'n'>('n');
  const [amortizacao, setAmortizacao] = useState('0');
  const [reinvestimento, setReinvestimento] = useState('0');
  const [taxa, setTaxa] = useState('32');
  const r = useMemo(
    () => CALC.simularMaisValias({ compra: n(compra), venda: n(venda), coef: n(coef) || 1, despesas: n(despesas), reinveste: reinveste === 's', amortizacao: n(amortizacao), reinvestimento: n(reinvestimento), taxaIRS: n(taxa) }),
    [compra, venda, coef, despesas, reinveste, amortizacao, reinvestimento, taxa],
  );
  const msg = `Olá André, simulei as mais-valias no seu site: compra ${eur(n(compra))}, venda ${eur(n(venda))}. Imposto estimado ${eur(r.imposto)}. Podemos falar sobre a venda?`;
  return (
    <div className="sim">
      <div className="sim-form">
        <div className="sim-form__par">
          <Campo rotulo="Valor de compra" valor={compra} muda={setCompra} sufixo="€" />
          <Campo rotulo="Valor de venda" valor={venda} muda={setVenda} sufixo="€" />
        </div>
        <div className="sim-form__par">
          <Campo rotulo="Coeficiente do ano da compra" valor={coef} muda={setCoef} ajuda="Portaria anual das Finanças. Na dúvida, 1,00." />
          <Campo rotulo="Obras e despesas" valor={despesas} muda={setDespesas} sufixo="€" ajuda="Dos últimos 12 anos, com fatura." />
        </div>
        <Segmentos rotulo="Vai reinvestir noutra casa própria?" opcoes={[['s', 'Sim'], ['n', 'Não']]} valor={reinveste} muda={setReinveste} />
        {reinveste === 's' && (
          <div className="sim-form__par">
            <Campo rotulo="Crédito a amortizar na venda" valor={amortizacao} muda={setAmortizacao} sufixo="€" />
            <Campo rotulo="Valor a reinvestir" valor={reinvestimento} muda={setReinvestimento} sufixo="€" />
          </div>
        )}
        <label className="campo sim-campo">
          <span>A sua taxa marginal de IRS</span>
          <select value={taxa} onChange={(e) => setTaxa(e.target.value)}>
            {(CALC.ESCALOES_IRS as number[]).map((t) => (
              <option key={t} value={String(t)}>{String(t).replace('.', ',')} %</option>
            ))}
          </select>
        </label>
      </div>
      <Resultado
        onde="mais-valias"
        rotulo={r.semMaisValia ? 'Sem mais-valia a pagar' : 'Imposto estimado'}
        principal={eur(r.imposto)}
        linhas={[
          ['Mais-valia bruta', eur(r.bruta)],
          ['Isento por reinvestimento', eur(r.isentoValor), !(r.isentoValor > 0.5)],
          ['Valor tributável (50 %)', eur(r.tributavel)],
        ]}
        aviso="Estimativa, não é aconselhamento fiscal. Confirme o coeficiente do ano da compra e fale com o seu contabilista."
        cta="Falar comigo sobre a venda"
        mensagem={msg}
      />
    </div>
  );
}
