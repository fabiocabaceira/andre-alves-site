'use client';
import { useEffect, useState } from 'react';
import { FotoImovel, altImovel, contagem, euros } from './cartao-montra';
import { fotoImovel, type Imovel } from '@/content/imoveis';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { zonas } from '@/content/site';
import { IconeArea, IconeBanho, IconeLocal, IconeQuarto, IconeSeta, IconeFotos } from '@/components/icones';

/**
 * Carteira v6 (30/11/2026), no molde da página de imóveis do Tomás Marques: entra-se e vêem-se logo as casas.
 * Filtros em pílulas com contagem (Todos, Moradias, Apartamentos, Terrenos, Comércio, Vendidos) e a zona ao lado;
 * por baixo, cartões grandes com a fotografia a 3/2 e setas para passar as fotos sem abrir a ficha.
 * A lista chega já ordenada por destaque (`montra` em src/content/imoveis.ts, critério escrito lá).
 * O cartão não é um <a>: o link vive no título e estica-se pelo cartão (::after); as setas ficam por cima (z-index 2),
 * porque botão dentro de link é HTML inválido. Sem JS vê-se a lista inteira e a primeira foto de cada casa.
 */
type Filtro = 'todos' | 'moradia' | 'apartamento' | 'terreno' | 'outro' | 'vendidos';

export function Carteira({ imoveis, lang }: { imoveis: Imovel[]; lang: Lang }) {
  const t = tp(lang).imoveis;
  const [filtro, setFiltro] = useState<Filtro>('todos');
  const [zona, setZona] = useState('');
  // v7: as paragens do «Onde vendo» abrem esta página com ?zona=slug; o filtro de zona arranca daí
  useEffect(() => {
    const z = new URLSearchParams(window.location.search).get('zona');
    if (z && imoveis.some((i) => i.zona === z)) setZona(z);
  }, [imoveis]);
  const mudarZona = (z: string) => {
    setZona(z);
    const u = new URL(window.location.href);
    if (z) u.searchParams.set('zona', z);
    else u.searchParams.delete('zona');
    window.history.replaceState(null, '', u);
  };
  const disponiveis = imoveis.filter((i) => i.estado === 'disponivel');
  const contar = (f: Filtro) =>
    f === 'todos' ? disponiveis.length : f === 'vendidos' ? imoveis.length - disponiveis.length : disponiveis.filter((i) => i.tipo === f).length;
  const passa = (i: Imovel) =>
    filtro === 'todos' ? i.estado === 'disponivel' : filtro === 'vendidos' ? i.estado === 'vendido' : i.estado === 'disponivel' && i.tipo === filtro;
  const lista = imoveis.filter((i) => passa(i) && (!zona || i.zona === zona));
  const opcoes: [Filtro, string][] = (
    [
      ['todos', t.todos],
      ['moradia', t.tipos.moradia],
      ['apartamento', t.tipos.apartamento],
      ['terreno', t.tipos.terreno],
      ['outro', t.tipos.outroCurto],
      ['vendidos', t.vendidos],
    ] as [Filtro, string][]
  ).filter(([f]) => contar(f) > 0);
  return (
    <>
      <div className="carteira__filtros" role="group" aria-label={lang === 'pt' ? 'Filtrar imóveis' : 'Filter homes'}>
        <div className="carteira__pilulas">
          {opcoes.map(([f, nome]) => (
            <button key={f} type="button" className="pilula" aria-pressed={filtro === f} onClick={() => setFiltro(f)} data-filtro={f}>
              {nome} <span className="pilula__n">{contar(f)}</span>
            </button>
          ))}
          <label className="pilula pilula--zona">
            <span className="so-leitor">{t.zona}</span>
            <select value={zona} onChange={(e) => mudarZona(e.target.value)}>
              <option value="">{t.todasZonas}</option>
              {zonas
                .filter((z) => imoveis.some((i) => i.zona === z.slug))
                .map((z) => (
                  <option key={z.slug} value={z.slug}>
                    {z.nome}
                  </option>
                ))}
            </select>
          </label>
        </div>
      </div>
      <p className="so-leitor" aria-live="polite">
        {lista.length}
      </p>
      {lista.length ? (
        <ul className="carteira__lista">
          {lista.map((i, n) => (
            <CartaoCasa key={i.slug} imovel={i} lang={lang} prioridade={n < 2} />
          ))}
        </ul>
      ) : (
        <p className="vazio">{t.vazio}</p>
      )}
    </>
  );
}

/** Quantas fotos o cartão deixa passar: a amostra que dá vontade de abrir; a galeria inteira é o trabalho da ficha. */
const NO_CARTAO = 8;
const SIZES = '(min-width: 1100px) 600px, (min-width: 760px) 46vw, 100vw';

function CartaoCasa({ imovel: i, lang, prioridade }: { imovel: Imovel; lang: Lang; prioridade: boolean }) {
  const d = dicionarios[lang].imoveis;
  const [idx, setIdx] = useState(0);
  const total = Math.min(i.fotos.length, NO_CARTAO);
  const vendido = i.estado === 'vendido';
  const tipo = i.tipologia ? `${i.tipoNome[lang]} ${i.tipologia}` : i.tipoNome[lang];
  const area = i.area ? i.area : i.terreno;
  const nf = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB');
  const href = rotas[lang].imovel(i.slug);
  return (
    <li className="casa" data-estado={i.estado}>
      <div className="casa__foto">
        <div className="casa__clip">
          <div className="casa__fita" style={{ transform: `translateX(-${idx * 100}%)` }}>
            <FotoImovel imovel={i} sizes={SIZES} prioridade={prioridade} lang={lang} />
            {i.fotos.slice(1, total).map((f) => (
              <img
                key={f}
                src={fotoImovel(i, f, 640)}
                srcSet={`${fotoImovel(i, f, 640)} 640w, ${fotoImovel(i, f, 1280)} 1280w`}
                sizes={SIZES}
                alt={altImovel(i, lang, f)}
                loading="lazy"
                decoding="async"
                width={1280}
                height={Math.round(1280 / (i.proporcoes[f] || 1.5))}
              />
            ))}
          </div>
        </div>
        <span className="casa__tipo">{tipo}</span>
        {vendido && <span className="carimbo">{d.vendido}</span>}
        {total > 1 && (
          <>
            <button type="button" className="casa__seta casa__seta--e" aria-label={lang === 'pt' ? 'Fotografia anterior' : 'Previous photo'} onClick={() => setIdx((v) => (v - 1 + total) % total)}>
              <Chevron lado="e" />
            </button>
            <button type="button" className="casa__seta casa__seta--d" aria-label={lang === 'pt' ? 'Fotografia seguinte' : 'Next photo'} onClick={() => setIdx((v) => (v + 1) % total)}>
              <Chevron lado="d" />
            </button>
            <span className="casa__conta" aria-label={lang === 'pt' ? `${i.fotos.length} fotografias` : `${i.fotos.length} photos`}>
              <IconeFotos /> {i.fotos.length}
            </span>
          </>
        )}
      </div>
      <div className="casa__corpo">
        <span className="casa__local">
          <IconeLocal /> {i.local.includes(i.concelho) ? i.local : `${i.local}, ${i.concelho}`}
        </span>
        <h2 className="casa__titulo">
          <a className="casa__link" href={href}>
            {i.titulo[lang]}
          </a>
        </h2>
        <span className="casa__specs">
          {!!i.quartos && (
            <span title={lang === 'pt' ? 'Quartos' : 'Bedrooms'}>
              <IconeQuarto /> {i.quartos}
              <span className="so-leitor"> {lang === 'pt' ? contagem(i.quartos, 'quarto', 'quartos') : contagem(i.quartos, 'bedroom', 'bedrooms')}</span>
            </span>
          )}
          {!!i.wc && (
            <span title={lang === 'pt' ? 'Casas de banho' : 'Bathrooms'}>
              <IconeBanho /> {i.wc}
              <span className="so-leitor"> {lang === 'pt' ? contagem(i.wc, 'casa de banho', 'casas de banho') : contagem(i.wc, 'bathroom', 'bathrooms')}</span>
            </span>
          )}
          {!!area && (
            <span title={lang === 'pt' ? 'Área' : 'Area'}>
              <IconeArea /> {nf.format(area)} m²
            </span>
          )}
        </span>
        <span className="casa__base">
          <span className="casa__preco">{vendido ? d.vendido : i.preco ? euros(i.preco, lang) : d.sobConsulta}</span>
          <span className="casa__ver" aria-hidden="true">
            {d.detalhes} <IconeSeta />
          </span>
        </span>
      </div>
    </li>
  );
}

function Chevron({ lado }: { lado: 'e' | 'd' }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={lado === 'e' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}
