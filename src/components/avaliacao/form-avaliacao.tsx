'use client';
import { useRef, useState } from 'react';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { LEADS_URL, pessoa, zonas } from '@/content/site';
import { empurrar, lerOrigem, ultimoCta, waHref } from '@/lib/origem';

type Dados = {
  tipo: string;
  zona: string;
  tipologia: string;
  prazo: string;
  estado: string;
  visita: string;
  nome: string;
  telefone: string;
  nota: string;
  consentimento: boolean;
};

const vazio: Dados = { tipo: '', zona: '', tipologia: '', prazo: '', estado: '', visita: '', nome: '', telefone: '', nota: '', consentimento: false };

/**
 * Avaliação em três passos (molde do Tomás Marques, /vender), com o que lá faltava:
 *  - telefone obrigatório e validado;
 *  - a lead leva a origem (CTA tocado + ?o= / utm) no WhatsApp, no evento `lead` e no envio ao CRM;
 *  - se NEXT_PUBLIC_LEADS_URL existir, grava também no CRM (POST JSON), sem segurar o WhatsApp.
 */
export function FormAvaliacao({ lang }: { lang: Lang }) {
  const t = dicionarios[lang].form;
  const [passo, setPasso] = useState(0);
  const [d, setD] = useState<Dados>(vazio);
  const [erros, setErros] = useState<Partial<Record<keyof Dados, string>>>({});
  const [enviado, setEnviado] = useState(false);
  const raiz = useRef<HTMLFormElement>(null);

  const muda = <K extends keyof Dados>(k: K, v: Dados[K]) => {
    setD((x) => ({ ...x, [k]: v }));
    setErros((e) => ({ ...e, [k]: undefined }));
  };

  const validar = (p: number) => {
    const e: Partial<Record<keyof Dados, string>> = {};
    if (p === 0) {
      if (!d.tipo) e.tipo = t.erroEscolha;
      if (!d.zona) e.zona = t.erroEscolha;
    }
    if (p === 1 && !d.prazo) e.prazo = t.erroEscolha;
    if (p === 2) {
      if (d.nome.trim().length < 2) e.nome = t.erroNome;
      if (d.telefone.replace(/\D/g, '').length < 9) e.telefone = t.erroTelefone;
      if (!d.consentimento) e.consentimento = t.erroConsentimento;
    }
    setErros(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => (raiz.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus?.());
      return false;
    }
    return true;
  };

  const seguinte = () => {
    if (!validar(passo)) return;
    setPasso((p) => Math.min(2, p + 1));
    requestAnimationFrame(() => (raiz.current?.querySelector('fieldset input, fieldset select') as HTMLElement | null)?.focus());
  };

  const enviar = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validar(2)) return;
    const origem = lerOrigem();
    const cta = ultimoCta() || 'formulario-avaliacao';
    const linhas = [
      lang === 'pt' ? 'Olá André, quero saber quanto vale a minha casa.' : 'Hello André, I would like to know what my home is worth.',
      '',
      `${t.tipo} ${d.tipo}`,
      `${t.zona} ${d.zona}`,
      d.tipologia && `${t.tipologia}: ${d.tipologia}`,
      `${t.prazo} ${d.prazo}`,
      d.estado && `${t.estado} ${d.estado}`,
      d.visita && `${t.visita} ${d.visita}`,
      '',
      `${t.nome}: ${d.nome.trim()}`,
      `${t.telefone}: ${d.telefone.trim()}`,
      d.nota.trim() && `${d.nota.trim()}`,
      '',
      `(${[origem && `ref. ${origem}`, `via ${cta}`].filter(Boolean).join(', ')})`,
    ].filter((x): x is string => typeof x === 'string');
    const mensagem = linhas.join('\n');
    const lead = { formulario: 'avaliacao', ...d, telefone: d.telefone.trim(), origem, cta, pagina: location.pathname, lingua: lang, quando: new Date().toISOString() };
    empurrar({ event: 'lead', cta, origem, formulario: 'avaliacao' });
    if (LEADS_URL) {
      try {
        fetch(LEADS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true }).catch(() => {});
      } catch {}
    }
    window.open(waHref(mensagem), '_blank', 'noopener');
    setEnviado(true);
  };

  const chips = (nome: keyof Dados, opcoes: string[], legenda: string) => (
    <fieldset className="grupo" aria-invalid={erros[nome] ? true : undefined}>
      <legend>{legenda}</legend>
      <div className="chips">
        {opcoes.map((o) => (
          <label className="chip" key={o}>
            <input type="radio" name={nome} value={o} checked={d[nome] === o} onChange={() => muda(nome, o as never)} aria-invalid={erros[nome] ? true : undefined} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <p className="erro" role="alert">{erros[nome] || ''}</p>
    </fieldset>
  );

  if (enviado) {
    return (
      <div className="form-ok" role="status">
        <h3 className="t3">{t.okTitulo}</h3>
        <p className="lead">{t.okTexto}</p>
        <a className="btn btn--azul" href={`tel:${pessoa.telefoneE164}`} data-cta="formulario-ligar">{t.ligar}</a>
      </div>
    );
  }

  return (
    <form ref={raiz} onSubmit={enviar} noValidate aria-labelledby="avaliar-t">
      <ol className="form-passos">
        {t.passos.map((p, i) => (
          <li key={p} aria-current={i === passo ? 'step' : undefined} data-feito={i < passo}>
            {i + 1}. {p}
          </li>
        ))}
      </ol>

      <div hidden={passo !== 0} className="form-corpo">
        {chips('tipo', t.tipos, t.tipo)}
        <div className="form-corpo form-corpo--2">
          <label className="campo">
            <span>{t.zona}</span>
            <select name="zona" value={d.zona} onChange={(e) => muda('zona', e.target.value)} aria-invalid={erros.zona ? true : undefined}>
              <option value="" disabled>{lang === 'pt' ? 'Escolha a zona' : 'Choose an area'}</option>
              {zonas.map((z) => (
                <option key={z.slug} value={z.nome}>{z.nome}</option>
              ))}
              <option value={t.zonaOutra}>{t.zonaOutra}</option>
            </select>
            <p className="erro" role="alert">{erros.zona || ''}</p>
          </label>
          {d.tipo !== t.tipos[2] && chips('tipologia', t.tipologias, t.tipologia)}
        </div>
      </div>

      <div hidden={passo !== 1} className="form-corpo">
        {chips('prazo', t.prazos, t.prazo)}
        {chips('estado', t.estados, t.estado)}
        {chips('visita', t.visitas, t.visita)}
      </div>

      <div hidden={passo !== 2} className="form-corpo">
        <div className="form-corpo form-corpo--2">
          <label className="campo">
            <span>{t.nome}</span>
            <input name="nome" autoComplete="name" value={d.nome} onChange={(e) => muda('nome', e.target.value)} aria-invalid={erros.nome ? true : undefined} />
            <p className="erro" role="alert">{erros.nome || ''}</p>
          </label>
          <label className="campo">
            <span>{t.telefone}</span>
            <input name="telefone" type="tel" inputMode="tel" autoComplete="tel" value={d.telefone} onChange={(e) => muda('telefone', e.target.value)} aria-invalid={erros.telefone ? true : undefined} />
            <p className="erro" role="alert">{erros.telefone || ''}</p>
          </label>
        </div>
        <label className="campo">
          <span>{t.nota}</span>
          <textarea name="nota" value={d.nota} onChange={(e) => muda('nota', e.target.value)} />
        </label>
        <div>
          <label className="visto">
            <input type="checkbox" name="consentimento" checked={d.consentimento} onChange={(e) => muda('consentimento', e.target.checked)} aria-invalid={erros.consentimento ? true : undefined} />
            <span>
              {t.consentimento} <a className="link" href={rotas[lang].privacidade}>{t.privacidade}</a>.
            </span>
          </label>
          <p className="erro" role="alert">{erros.consentimento || ''}</p>
        </div>
      </div>

      <div className="form-acoes">
        {passo > 0 ? (
          <button type="button" className="btn btn--linha" onClick={() => setPasso((p) => p - 1)} data-anterior>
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
