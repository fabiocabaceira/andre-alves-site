'use client';
import { useRef, useState } from 'react';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { LEADS_URL, pessoa, zonas } from '@/content/site';
import { empurrar, lerOrigem, marcarWa, ultimoCta, waHref } from '@/lib/origem';

type Campo = 'tipo' | 'zona' | 'tipologia' | 'prazo' | 'estado' | 'visita' | 'nome' | 'telefone' | 'nota' | 'consentimento';
type Erros = Partial<Record<Campo, string>>;

/** Os campos que travam cada passo (skill formulario-etapas: só os do ecrã atual travam o «Seguinte»). */
const GRUPOS: Campo[][] = [['tipo', 'zona'], ['prazo'], ['nome', 'telefone', 'consentimento']];

/**
 * Avaliação em três passos (molde do Tomás Marques, /vender), com o que lá faltava:
 *  - campos não controlados, lidos do formulário (FormData): o preenchimento automático do telemóvel nunca se perde;
 *  - uma só função de validação, a mesma no «Seguinte» e no envio;
 *  - a lead leva o CTA que a trouxe e o código da visita: no WhatsApp, no dataLayer e no servidor (/api/lead);
 *  - ecrã de sucesso com a mensagem, «Abrir a conversa» (popup bloqueado não perde o pedido) e «Copiar».
 */
export function FormAvaliacao({ lang }: { lang: Lang }) {
  const t = dicionarios[lang].form;
  const [passo, setPasso] = useState(0);
  const [erros, setErros] = useState<Erros>({});
  const [tipo, setTipo] = useState('');
  const [enviado, setEnviado] = useState<{ href: string; mensagem: string } | null>(null);
  const [copiado, setCopiado] = useState(false);
  const raiz = useRef<HTMLFormElement>(null);

  const ler = () => {
    const fd = new FormData(raiz.current!);
    const v = (k: Campo) => String(fd.get(k) ?? '').trim();
    return { v, consentimento: fd.get('consentimento') === 'sim' };
  };

  const validar = (grupo: Campo[]) => {
    const { v, consentimento } = ler();
    const e: Erros = {};
    for (const k of grupo) {
      if ((k === 'tipo' || k === 'zona' || k === 'prazo') && !v(k)) e[k] = t.erroEscolha;
      if (k === 'nome' && v('nome').length < 2) e.nome = t.erroNome;
      if (k === 'telefone' && v('telefone').replace(/\D/g, '').length < 9) e.telefone = t.erroTelefone;
      if (k === 'consentimento' && !consentimento) e.consentimento = t.erroConsentimento;
    }
    setErros(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => (raiz.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus?.());
      return false;
    }
    return true;
  };

  const irPara = (p: number) => {
    setPasso(p);
    requestAnimationFrame(() => (raiz.current?.querySelector(`[data-passo="${p}"] input, [data-passo="${p}"] select`) as HTMLElement | null)?.focus({ preventScroll: true }));
  };

  const seguinte = () => {
    if (validar(GRUPOS[passo])) irPara(Math.min(2, passo + 1));
  };

  const limpaErro = (k: Campo) => setErros((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const enviar = (ev: React.FormEvent) => {
    ev.preventDefault();
    for (let p = 0; p < GRUPOS.length; p++) {
      if (!validar(GRUPOS[p])) {
        if (p !== passo) irPara(p);
        return;
      }
    }
    const { v } = ler();
    const ref = lerOrigem();
    const cta = ultimoCta() || 'formulario-avaliacao';
    const linhas = [
      lang === 'pt' ? 'Olá André, quero saber quanto vale a minha casa.' : 'Hello André, I would like to know what my home is worth.',
      '',
      `${t.tipo} ${v('tipo')}`,
      `${t.zona} ${v('zona')}`,
      tipo !== t.tipos[2] && v('tipologia') && `${t.tipologia}: ${v('tipologia')}`,
      `${t.prazo} ${v('prazo')}`,
      v('estado') && `${t.estado} ${v('estado')}`,
      v('visita') && `${t.visita} ${v('visita')}`,
      '',
      `${t.nome}: ${v('nome')}`,
      `${t.telefone}: ${v('telefone')}`,
      v('nota') && v('nota'),
    ].filter((x): x is string => typeof x === 'string');
    const mensagem = linhas.join('\n').replace(/\n{3,}/g, '\n\n');
    const href = marcarWa(waHref(mensagem), ref, cta);
    const lead = {
      formulario: 'avaliacao',
      tipo: v('tipo'), zona: v('zona'), tipologia: v('tipologia'), prazo: v('prazo'), estado: v('estado'), visita: v('visita'),
      nome: v('nome'), telefone: v('telefone'), nota: v('nota'),
      ref, cta, pagina: location.pathname, lingua: lang, quando: new Date().toISOString(),
    };
    empurrar({ event: 'lead', origem: cta, cta, ref, formulario: 'avaliacao' });
    try {
      fetch(LEADS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true }).catch(() => {});
    } catch {}
    window.open(href, '_blank', 'noopener');
    setEnviado({ href, mensagem });
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(enviado?.mensagem || '');
      setCopiado(true);
    } catch {}
  };

  const chips = (nome: Campo, opcoes: string[], legenda: string, aoMudar?: (v: string) => void, colunas = 4) => (
    <fieldset className="grupo" style={{ '--cols': colunas } as React.CSSProperties} aria-invalid={erros[nome] ? true : undefined} aria-describedby={`erro-${nome}`}>
      <legend>{legenda}</legend>
      <div className="chips" data-n={opcoes.length} data-curtas={opcoes.every((o) => o.length <= 8) ? '' : undefined}>
        {opcoes.map((o) => (
          <label className="chip" key={o}>
            <input
              type="radio"
              name={nome}
              value={o}
              onChange={() => {
                limpaErro(nome);
                aoMudar?.(o);
              }}
              aria-invalid={erros[nome] ? true : undefined}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <p className="erro" id={`erro-${nome}`} role="alert">{erros[nome] || ''}</p>
    </fieldset>
  );

  if (enviado) {
    return (
      <div className="form-ok" role="status">
        <h3 className="t3">{t.okTitulo}</h3>
        <p className="lead">{t.okTexto}</p>
        <pre className="form-ok__mensagem">{enviado.mensagem}</pre>
        <div className="form-ok__acoes">
          <a className="btn" href={enviado.href} target="_blank" rel="noopener" data-sem-registo>{t.abrir}</a>
          <button type="button" className="btn btn--linha" onClick={copiar}>{t.copiar}</button>
          <a className="btn btn--azul" href={`tel:${pessoa.telefoneE164}`} data-cta="formulario-ligar">{t.ligar}</a>
        </div>
        <p className="so-leitor" aria-live="polite">{copiado ? t.copiado : ''}</p>
        {copiado && <p className="pequeno">{t.copiado}</p>}
        <button
          type="button"
          className="link form-ok__outro"
          onClick={() => {
            setEnviado(null);
            setCopiado(false);
            setTipo('');
            setPasso(0);
          }}
        >
          {t.outro}
        </button>
      </div>
    );
  }

  return (
    <form ref={raiz} className="form-av" onSubmit={enviar} noValidate aria-labelledby="avaliar-t">
      <ol className="form-passos">
        {t.passos.map((p, i) => (
          <li key={p} aria-current={i === passo ? 'step' : undefined} data-feito={i < passo}>
            {i + 1}. {p}
          </li>
        ))}
      </ol>
      <p className="so-leitor" role="status">{`${t.passoDe} ${passo + 1} ${t.de} 3: ${t.passos[passo]}`}</p>

      {/* v3 (29/11/2026, «demasiado comprido em altura»): opções em grelha segmentada, duas perguntas curtas por linha
          no computador, e a visita e a nota passam para o último passo (a nota só abre se a pessoa quiser). */}
      <div hidden={passo !== 0} className="form-corpo" data-passo="0">
        {chips('tipo', t.tipos, t.tipo, setTipo)}
        <div className="form-corpo form-corpo--2">
          <label className="campo">
            <span>{t.zona}</span>
            <select name="zona" defaultValue="" onChange={() => limpaErro('zona')} aria-invalid={erros.zona ? true : undefined} aria-describedby="erro-zona" aria-required="true">
              <option value="" disabled>{lang === 'pt' ? 'Escolha a zona' : 'Choose an area'}</option>
              {zonas.map((z) => (
                <option key={z.slug} value={z.nome}>{z.nome}</option>
              ))}
              <option value={t.zonaOutra}>{t.zonaOutra}</option>
            </select>
            <p className="erro" id="erro-zona" role="alert">{erros.zona || ''}</p>
          </label>
          <div hidden={tipo === t.tipos[2]}>{chips('tipologia', t.tipologias, t.tipologia)}</div>
        </div>
      </div>

      <div hidden={passo !== 1} className="form-corpo" data-passo="1">
        {chips('prazo', t.prazos, t.prazo, undefined, 2)}
        {chips('estado', t.estados, t.estado, undefined, 3)}
      </div>

      <div hidden={passo !== 2} className="form-corpo" data-passo="2">
        <div className="form-corpo form-corpo--2">
          <label className="campo">
            <span>{t.nome}</span>
            <input name="nome" autoComplete="name" required aria-required="true" onInput={() => limpaErro('nome')} aria-invalid={erros.nome ? true : undefined} aria-describedby="erro-nome" />
            <p className="erro" id="erro-nome" role="alert">{erros.nome || ''}</p>
          </label>
          <label className="campo">
            <span>{t.telefone}</span>
            <input name="telefone" type="tel" inputMode="tel" autoComplete="tel" required aria-required="true" onInput={() => limpaErro('telefone')} aria-invalid={erros.telefone ? true : undefined} aria-describedby="erro-telefone" />
            <p className="erro" id="erro-telefone" role="alert">{erros.telefone || ''}</p>
          </label>
        </div>
        {chips('visita', t.visitas, t.visita, undefined, 3)}
        <details className="form-nota">
          <summary>{t.nota}</summary>
          <label className="campo">
            <span className="so-leitor">{t.nota}</span>
            <textarea name="nota" rows={2} />
          </label>
        </details>
        <div>
          <label className="visto">
            <input type="checkbox" name="consentimento" value="sim" required aria-required="true" onChange={() => limpaErro('consentimento')} aria-invalid={erros.consentimento ? true : undefined} aria-describedby="erro-consentimento" />
            <span>
              {t.consentimento} <a className="link" href={rotas[lang].privacidade}>{t.privacidade}</a>.
            </span>
          </label>
          <p className="erro" id="erro-consentimento" role="alert">{erros.consentimento || ''}</p>
        </div>
      </div>

      <div className="form-acoes">
        {passo > 0 ? (
          <button type="button" className="btn btn--linha" onClick={() => irPara(passo - 1)} data-anterior>
            {t.anterior}
          </button>
        ) : (
          <span className="pequeno">{t.nota1}</span>
        )}
        {passo < 2 ? (
          <button type="button" className="btn btn--azul" onClick={seguinte} data-seguinte>
            {t.seguinte}
          </button>
        ) : (
          <button type="submit" className="btn" data-cta="formulario-enviar" data-sem-registo>
            {t.enviar}
          </button>
        )}
      </div>
    </form>
  );
}
