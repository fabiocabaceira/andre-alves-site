'use client';
import { useEffect, useRef, useState } from 'react';
import { dicionarios, type Lang } from '@/content/i18n';

/**
 * A cena-assinatura: «Troque o vende por vendido» (o slogan dele de 2023) com a fita VENDIDO dos outdoors
 * de Turquel («Especialista em proprietários», casas com a fita vermelha). Presa ao scroll, três passos:
 *   01 Analiso: a casa desenha-se, com as cotas;
 *   02 Promovo: a mira de câmara fecha-se sobre a casa e acende o REC;
 *   03 Vendo: a fita VENDIDO atravessa a casa e o «vende» do título fica riscado.
 * Tudo anda COM o scroll (scrub em rAF, só transform e o traço do SVG), nada por relógio. Scroll nativo.
 * Movimento reduzido (sistema ou interruptor do rodapé): sem palco preso, estado final, passos em lista.
 */
export function CenaVendido({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].cena;
  const sec = useRef<HTMLElement>(null);
  const [estatica, setEstatica] = useState(false);

  useEffect(() => {
    const el = sec.current;
    if (!el) return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let ativo = false;
    const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const suave = (x: number) => x * x * (3 - 2 * x);

    const desenhar = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const curso = r.height - innerHeight;
      const p = curso > 0 ? clamp(-r.top / curso) : 1;
      const s1 = suave(clamp(p / 0.28));
      const s2 = suave(clamp((p - 0.34) / 0.26));
      const s3 = suave(clamp((p - 0.67) / 0.22));
      // a fita dos textos pára em cada passo e só muda no fim do terço (patamares), sempre presa ao scroll
      const seg = Math.min(p * 3, 2.9999);
      const i = Math.floor(seg);
      const fita = i >= 2 ? 2 : i + suave(clamp((seg - i - 0.8) / 0.2));
      const st = el.style;
      st.setProperty('--s1', s1.toFixed(4));
      st.setProperty('--s2', s2.toFixed(4));
      st.setProperty('--s3', s3.toFixed(4));
      st.setProperty('--fita', fita.toFixed(4));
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
    const limpar = () => {
      ['--s1', '--s2', '--s3', '--fita', '--b1', '--b2', '--b3'].forEach((v) => el.style.removeProperty(v));
    };
    const aplicar = () => {
      const parado = mq.matches || document.documentElement.classList.contains('sem-movimento');
      setEstatica(parado);
      if (parado) {
        ativo = false;
        io.disconnect();
        removeEventListener('scroll', pedir);
        limpar();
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
  }, []);

  return (
    <section ref={sec} className={`cena${estatica ? ' estatica' : ''}`} id="vender" aria-labelledby="cena-t">
      <div className="cena__palco">
        <div className="contentor cena__grelha">
          <div className="cena__texto">
            <h2 id="cena-t" className="t2 cena__titulo">
              {t.t1} <span className="riscada">{t.risco}</span>
              <br />
              <em>{t.t2}</em>
            </h2>
            <div className="passos">
              <ol className="passos__fita" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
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
            <div className="cena__cta">
              <a className="btn" href={ancora} data-cta="cena-vender">{t.cta}</a>
            </div>
          </div>
          <div className="cena__desenho" aria-hidden="true">
            <CasaCena selo={t.selo} />
          </div>
        </div>
      </div>
    </section>
  );
}

function CasaCena({ selo }: { selo: string }) {
  return (
    <svg className="casa-cena" viewBox="0 0 560 440">
      <line className="chao" x1="24" y1="360" x2="536" y2="360" strokeWidth="2" />
      <path className="preenche" d="M150 360 V205 L280 104 L410 205 V360 Z" />
      {/* 01: a casa desenha-se, com as cotas de quem a estuda */}
      <path className="traco" pathLength={1} d="M126 214 L280 94 L434 214" />
      <path className="traco" pathLength={1} d="M150 196 V360 H410 V196" />
      <path className="traco" pathLength={1} d="M352 150 V112 H380 V172" />
      <path className="traco fino" pathLength={1} d="M256 360 V288 H304 V360" />
      <path className="traco fino" pathLength={1} d="M178 232 H232 V280 H178 Z M205 232 V280" />
      <path className="traco fino" pathLength={1} d="M328 232 H382 V280 H328 Z M355 232 V280" />
      <path className="cota" d="M150 388 H410 M150 380 V396 M410 380 V396 M104 196 V360 M96 196 H112 M96 360 H112" />
      {/* 02: a mira da câmara fecha-se sobre a casa e acende o REC */}
      <path className="mira" d="M108 112 V72 H148 M412 72 H452 V112 M452 340 V380 H412 M148 380 H108 V340" />
      <circle className="rec" cx="470" cy="56" r="8" />
      {/* 03: a fita VENDIDO dos outdoors dele atravessa a casa */}
      <g className="fita-vendido">
        <g transform="rotate(-13 280 262)">
          <rect x="44" y="230" width="472" height="64" rx="3" />
          <text x="280" y="274" textAnchor="middle">{selo}</text>
        </g>
      </g>
    </svg>
  );
}
