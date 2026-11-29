'use client';
import { useEffect, useRef, useState } from 'react';
import { dicionarios, type Lang } from '@/content/i18n';
import { numeros } from '@/content/site';

/**
 * Cena v2 (29/11/2026): «Troque o vende por VENDIDO» (o slogan dele de 2023) num quadro de letras que viram,
 * como os das estações. A v1 (casa desenhada + fita) foi chamada «mesmo feia».
 *
 * Presa ao scroll, três passos, tudo anda COM o scroll (rAF, só transform e opacidade):
 *   01 Analiso: as placas vazias viram uma a uma e escrevem VENDE (a casa entra no mercado, bem pensada);
 *   02 Promovo: a palavra ganha palco, as placas sobem um pouco e os três riscos do balão crescem por baixo;
 *   03 Vendo:   o E vira I e as duas placas vazias viram D e O: VENDIDO. As placas ficam vermelhas (o único
 *               sítio grande de vermelho no site) e o «vende» do título fica riscado.
 * Movimento reduzido: sem palco preso, VENDIDO já escrito a vermelho e os passos em lista.
 */
const ESPACO = ' ';

function placas(de: string, para: string) {
  const n = Math.max(de.length, para.length);
  return Array.from({ length: n }, (_, i) => ({ a: de[i] ?? ESPACO, b: para[i] ?? ESPACO }));
}

export function CenaVendido({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].cena;
  const sec = useRef<HTMLElement>(null);
  const [estatica, setEstatica] = useState(false);
  const lista = placas(t.de, t.para);
  const facto = numeros[1];

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const tiles = Array.from(el.querySelectorAll<HTMLElement>('.placa'));
    let raf = 0;
    let ativo = false;
    const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const suave = (x: number) => x * x * (3 - 2 * x);
    const N = tiles.length;
    // placas que mudam no passo 3 (onde a letra de VENDE é diferente da de VENDIDO)
    const mudam = lista.map((p, i) => (p.a !== p.b ? i : -1)).filter((i) => i >= 0);

    const desenhar = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const curso = r.height - innerHeight;
      const p = curso > 0 ? clamp(-r.top / curso) : 1;
      const s2 = suave(clamp((p - 0.36) / 0.22));
      const s3 = clamp((p - 0.64) / 0.24);
      const verm = suave(clamp((p - 0.86) / 0.1));
      tiles.forEach((tile, i) => {
        const inicio = 0.04 + (i / N) * 0.2; // passo 1: uma a uma
        const f1 = lista[i].a === ESPACO ? 0 : suave(clamp((p - inicio) / 0.09));
        const k = mudam.indexOf(i);
        const f3 = k < 0 ? 0 : suave(clamp((s3 - k * 0.22) / 0.34));
        const ang = 180 * f1 + 180 * f3;
        tile.style.setProperty('--ang', `${ang.toFixed(2)}deg`);
        // a face da frente volta a ver-se depois dos 180 graus: aí mostra a letra final
        const frente = ang > 180 ? lista[i].b : ESPACO;
        if (tile.dataset.f !== frente) {
          tile.dataset.f = frente;
          (tile.querySelector('.placa__frente span') as HTMLElement).textContent = frente;
        }
        tile.style.setProperty('--verm', clamp(verm * 1.6 - i * 0.08).toFixed(3));
      });
      const st = el.style;
      st.setProperty('--s2', s2.toFixed(4));
      st.setProperty('--risco', suave(clamp((p - 0.8) / 0.12)).toFixed(4));
      st.setProperty('--facto', suave(clamp((p - 0.9) / 0.08)).toFixed(4));
      const seg = Math.min(p * 3, 2.9999);
      const i = Math.floor(seg);
      st.setProperty('--fita', (i >= 2 ? 2 : i + suave(clamp((seg - i - 0.8) / 0.2))).toFixed(4));
      st.setProperty('--b1', clamp(p / 0.33).toFixed(3));
      st.setProperty('--b2', clamp((p - 0.33) / 0.33).toFixed(3));
      st.setProperty('--b3', clamp((p - 0.66) / 0.3).toFixed(3));
    };
    const pedir = () => {
      if (ativo && !raf) raf = requestAnimationFrame(desenhar);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        ativo = e.isIntersecting;
        if (ativo) pedir();
      },
      { threshold: 0 },
    );
    const aplicar = () => {
      const parado = mq.matches || document.documentElement.classList.contains('sem-movimento');
      setEstatica(parado);
      if (parado) {
        ativo = false;
        io.disconnect();
        removeEventListener('scroll', pedir);
        ['--s2', '--risco', '--facto', '--fita', '--b1', '--b2', '--b3'].forEach((v) => el.style.removeProperty(v));
        tiles.forEach((tile, i) => {
          tile.style.removeProperty('--ang');
          tile.style.removeProperty('--verm');
          tile.dataset.f = lista[i].b;
          (tile.querySelector('.placa__frente span') as HTMLElement).textContent = lista[i].b;
        });
      } else {
        io.observe(el);
        addEventListener('scroll', pedir, { passive: true });
        addEventListener('resize', pedir);
        ativo = true;
        desenhar();
      }
    };
    aplicar();
    mq.addEventListener('change', aplicar);
    addEventListener('aa-movimento', aplicar);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      removeEventListener('aa-movimento', aplicar);
      mq.removeEventListener('change', aplicar);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <section ref={sec} className={`cena${estatica ? ' estatica' : ''}`} id="vender" aria-labelledby="cena-t">
      <div className="cena__palco">
        <div className="contentor cena__grelha">
          <h2 id="cena-t" className="t2 cena__titulo">
            {t.t1} <span className="riscada">{t.risco}</span> {t.t2} <em>{t.t3}</em>
          </h2>

          <div className="quadro" role="img" aria-label={t.para}>
            <div className="quadro__placas">
              {lista.map((p, i) => (
                <span className="placa" key={i} data-f={p.b}>
                  <span className="placa__lamina">
                    <span className="placa__face placa__frente">
                      <span>{p.b}</span>
                    </span>
                    <span className="placa__face placa__verso">
                      {/* as placas vazias de VENDE só viram uma vez (no passo 3): o verso já é a letra final */}
                      <span>{p.a === ESPACO ? p.b : p.a}</span>
                    </span>
                  </span>
                </span>
              ))}
            </div>
            <span className="quadro__riscos" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p className="quadro__facto">
              {lang === 'pt' ? `${facto.quando.pt}: ` : `${facto.quando.en}: `}
              <strong>{facto.valor}</strong> {lang === 'pt' ? facto.pt : facto.en}.
            </p>
          </div>

          <div className="cena__passos">
            <div className="passos">
              <ol className="passos__fita">
                {t.passos.map((p) => (
                  <li className="passo" key={p.n}>
                    <span className="passo__n" aria-hidden="true">{p.n}</span>
                    <h3 className="passo__titulo">{p.titulo}</h3>
                    <p className="passo__texto">{p.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="cena__barra" aria-hidden="true">
              <i style={{ '--b': 'var(--b1, 1)' } as React.CSSProperties} />
              <i style={{ '--b': 'var(--b2, 1)' } as React.CSSProperties} />
              <i style={{ '--b': 'var(--b3, 1)' } as React.CSSProperties} />
            </div>
            <a className="btn btn--branco cena__cta" href={ancora} data-cta="cena-vender">
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
