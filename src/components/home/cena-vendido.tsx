'use client';
import { useEffect, useRef } from 'react';
import { dicionarios, type Lang } from '@/content/i18n';

/**
 * Cena VENDIDO v3 (29/11/2026). O lema dele, «Troque o vende por VENDIDO!», em motion graphics de tipografia,
 * como um genérico de After Effects, SEM prender o scroll (a v2 prendia a página e tinha placas a parecer cartas).
 *
 * Cada peça tem o seu progresso (--p, de 0 a 1) medido pela posição dela no ecrã enquanto a página corre:
 *   VENDE entra letra a letra; um risco vermelho atravessa o fim da palavra; essas letras caem e as novas sobem
 *   (VEND + IDO = VENDIDO, a vermelho); um traço sublinha a palavra; e um selo redondo desenha-se e roda até assentar,
 *   com um balão de linhas no centro. Os três passos (analiso, promovo, vendo) entram com uma linha que se desenha.
 * Só transform, opacidade e stroke-dashoffset. Sem JavaScript, ou com movimento reduzido, fica tudo no estado final.
 */
function partir(de: string, para: string) {
  let k = 0;
  while (k < de.length && k < para.length && de[k] === para[k]) k++;
  return { prefixo: de.slice(0, k), sai: de.slice(k), entra: para.slice(k) };
}

export function CenaVendido({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].cena;
  const sec = useRef<HTMLElement>(null);
  const { prefixo, sai, entra } = partir(t.de, t.para);
  const anel = `${t.selo} · ANDRÉ ALVES · RE/MAX · ${t.selo} · ANDRÉ ALVES · RE/MAX · `;

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const parado = () =>
      matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('sem-movimento');
    if (parado()) return;
    const pecas = Array.from(el.querySelectorAll<HTMLElement>('[data-mg]'));
    const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    let raf = 0;
    const desenhar = () => {
      raf = 0;
      const vh = innerHeight;
      for (const p of pecas) {
        const a = Number(p.dataset.ini || 0.92);
        const b = Number(p.dataset.fim || 0.4);
        const top = p.getBoundingClientRect().top;
        p.style.setProperty('--p', clamp((vh * a - top) / (vh * (a - b))).toFixed(4));
      }
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(desenhar);
    };
    let ligado = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ligado) {
        ligado = true;
        addEventListener('scroll', pedir, { passive: true });
        addEventListener('resize', pedir);
        pedir();
      } else if (!e.isIntersecting && ligado) {
        ligado = false;
        removeEventListener('scroll', pedir);
        removeEventListener('resize', pedir);
        desenhar(); // fica no estado certo de quem sai por cima (1) ou por baixo (0)
      }
    });
    desenhar();
    el.classList.add('cena--viva');
    io.observe(el);
    return () => {
      io.disconnect();
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      cancelAnimationFrame(raf);
    };
  }, []);

  const letras = (s: string, base: number) =>
    Array.from(s).map((c, i) => (
      <span key={i} className="mg-l" style={{ '--i': base + i } as React.CSSProperties}>
        {c}
      </span>
    ));

  return (
    <section ref={sec} className="cena" id="cena-vender" aria-labelledby="cena-t">
      <span className="cena__luz" aria-hidden="true" />
      <div className="contentor cena__grelha">
        <p className="rotulo rotulo--claro">
          <span className="riscos"><i /></span>
          {t.rotulo}
        </p>
        <h2 id="cena-t" className="cena__frase" data-mg data-ini="0.9" data-fim="0.45">
          {t.t1}{' '}
          <span className="cena__riscada">
            {t.risco}
            <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2 12 C 30 8, 60 14, 98 9" pathLength={1} />
            </svg>
          </span>{' '}
          {t.t2} <em>{t.t3}</em>
        </h2>

        <div className="palavra" data-mg data-ini="0.98" data-fim="0.5" aria-hidden="true" data-nosnippet>
          <span className="palavra__linha">
            <span className="palavra__prefixo">{letras(prefixo, 0)}</span>
            <span className="palavra__troca">
              <span className="palavra__sai">{letras(sai, prefixo.length)}</span>
              <span className="palavra__entra">{letras(entra, 0)}</span>
              <svg className="palavra__risco" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M-4 13 C 25 7, 60 15, 104 8" pathLength={1} />
              </svg>
            </span>
          </span>
          <svg className="palavra__traco" viewBox="0 0 600 40" preserveAspectRatio="none">
            <path d="M6 26 C 140 8, 330 34, 594 14" pathLength={1} />
          </svg>
          <span className="selo-v">
            <svg viewBox="0 0 200 200">
              <defs>
                <path id="selo-v-c" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
              </defs>
              <circle className="selo-v__aro" cx="100" cy="100" r="96" pathLength={1} />
              <circle className="selo-v__aro selo-v__aro--dentro" cx="100" cy="100" r="58" pathLength={1} />
              <g className="selo-v__texto">
                <text>
                  <textPath href="#selo-v-c" textLength="458">{anel}</textPath>
                </text>
              </g>
              <g className="selo-v__balao">
                <path d="M100 66c17 0 25 12 24 25-1 12-14 21-19 27h-10c-5-6-18-15-19-27-1-13 7-25 24-25z" pathLength={1} />
                <path className="selo-v__gomo" d="M100 67c-6 12-7 34-3 51" pathLength={1} />
                <path className="selo-v__gomo selo-v__gomo--r" d="M100 67c6 12 7 34 3 51" pathLength={1} />
                <path d="M95 118h10v9H95z" pathLength={1} />
              </g>
            </svg>
          </span>
        </div>
        <p className="so-leitor">{t.para}</p>

        <ol className="passos-v">
          {t.passos.map((p, i) => (
            <li key={p.n} data-mg data-ini="0.98" data-fim="0.62" style={{ '--k': i } as React.CSSProperties}>
              <span className="passos-v__n">{p.n}</span>
              <h3 className="passos-v__titulo">{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
        <a className="btn btn--branco cena__cta" href={ancora} data-cta="cena-vender">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
