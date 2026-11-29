'use client';
import { useState } from 'react';
import { CartaoMontra } from './cartao-montra';
import type { Imovel } from '@/content/imoveis';
import type { Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { zonas } from '@/content/site';

type Tipo = 'todos' | 'moradia' | 'apartamento' | 'terreno' | 'outro';

/** Montra com filtro por tipo e zona. Sem JS mostra tudo (o HTML já traz a lista inteira). */
export function FiltroImoveis({ imoveis, lang }: { imoveis: Imovel[]; lang: Lang }) {
  const t = tp(lang).imoveis;
  const [tipo, setTipo] = useState<Tipo>('todos');
  const [zona, setZona] = useState('');
  const lista = imoveis.filter((i) => (tipo === 'todos' || i.tipo === tipo) && (!zona || i.zona === zona));
  const opcoes: [Tipo, string][] = [['todos', t.todos], ['moradia', t.tipos.moradia], ['apartamento', t.tipos.apartamento], ['terreno', t.tipos.terreno], ['outro', t.tipos.outro]];
  return (
    <>
      <div className="filtro" role="group" aria-label={lang === 'pt' ? 'Filtrar imóveis' : 'Filter homes'}>
        <div className="chips">
          {opcoes.map(([v, nome]) => (
            <button key={v} type="button" className="chip chip--botao" aria-pressed={tipo === v} onClick={() => setTipo(v)}>
              <span>{nome}</span>
            </button>
          ))}
        </div>
        <label className="campo filtro__zona">
          <span className="so-leitor">{t.zona}</span>
          <select value={zona} onChange={(e) => setZona(e.target.value)}>
            <option value="">{t.todasZonas}</option>
            {zonas.filter((z) => imoveis.some((i) => i.zona === z.slug)).map((z) => (
              <option key={z.slug} value={z.slug}>{z.nome}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="so-leitor" aria-live="polite">{lista.length}</p>
      {lista.length ? (
        <ul className="grelha-imoveis">
          {lista.map((i) => (
            <CartaoMontra key={i.slug} imovel={i} lang={lang} nivel="h2" />
          ))}
        </ul>
      ) : (
        <p className="vazio">{t.vazio}</p>
      )}
    </>
  );
}
