'use client';
/**
 * Carrossel de reels: o MESMO componente do site do Tomás Marques (_molde-tomas-marques/src/components/ui/
 * feature-carousel.tsx), pedido do Tomás a 29/11/2026: o reel da frente destacado ao centro, os outros por trás,
 * mais pequenos e desfocados, setas redondas finas dos lados e o botão de som no canto do reel.
 *
 * Igual ao molde: geometria (translateX 45 % por posição, escala 1 menos 0,15 por camada, rotateY 10 graus,
 * opacidade 1 / 0,4 / 0,16, desfoque 0 / 4 / 7 px), duas camadas no computador e uma no telemóvel, avanço
 * sozinho a cada 9 s só com rato e com o carrossel à vista, arrasto horizontal com eixo decidido aos 10 px e
 * passo aos 44 px, teclado com as setas, o seguinte pré-carregado em parte quando o browser está parado.
 *
 * Diferenças (e porquê):
 *  - Ícones desenhados aqui em traço fino (o molde usa lucide-react, que este projeto não tem).
 *  - O som segue a regra da casa (som-reels-mudo-um-toque, 14/11/2026): começa mudo, o botão desenha-se pelo
 *    estado REAL do vídeo (volumechange) e um toque tira o mudo e chama play() dentro do próprio toque.
 *  - Um indicador discreto por baixo (número e pontos), pedido nesta ronda.
 */
import * as React from 'react';

export type Reel = { id: string; titulo: string };

type Textos = {
  regiao: string;
  carrossel: string;
  reel: string;
  anterior: string;
  seguinte: string;
  ligarSom: string;
  desligarSom: string;
  /** «Reel {n} de {total}» (texto, porque funções não passam do servidor para o cliente) */
  posicao: string;
};

type Props = { reels: readonly Reel[]; startIndex: number; ownerName: string; t: Textos };

const INTERVALO_MS = 9000;
const EIXO_PX = 10;
const LIMIAR_PX = 44;

type Gesto = { id: number; x0: number; y0: number; eixo: 'indeciso' | 'horizontal'; gasto: boolean };

const Seta = ({ lado }: { lado: 'esq' | 'dir' }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={lado === 'esq' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);
const Som = ({ ligado }: { ligado: boolean }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H2v6h4l5 4V5Z" />
    {ligado ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
  </svg>
);

export function ReelsCarrossel({ reels, startIndex, ownerName, t }: Props) {
  const total = reels.length;
  const [currentIndex, setCurrentIndex] = React.useState(startIndex);
  const [hovered, setHovered] = React.useState(false);
  const [focado, setFocado] = React.useState(false);
  const [visivel, setVisivel] = React.useState(false);
  // o vídeo só entra quando o carrossel aparece pela primeira vez: nada de MB de vídeo no arranque da página
  const [jaVisto, setJaVisto] = React.useState(false);
  React.useEffect(() => { if (visivel) setJaVisto(true); }, [visivel]);
  const [autoDesligado, setAutoDesligado] = React.useState(false);
  const [movimentoOk, setMovimentoOk] = React.useState(false);
  const palcoRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  /** o que o vídeo está MESMO a fazer (lido dos eventos), nunca a intenção */
  const [mudo, setMudo] = React.useState(true);
  const querSom = React.useRef(false);
  const [aTocar, setATocar] = React.useState(false);
  const gestoRef = React.useRef<Gesto | null>(null);

  React.useEffect(() => {
    setATocar(false);
  }, [currentIndex]);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const aplicar = () => {
      const leve = mq.matches || document.documentElement.classList.contains('sem-movimento');
      setMovimentoOk(!leve);
      if (leve) setAutoDesligado(true);
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) setAutoDesligado(true);
    };
    aplicar();
    mq.addEventListener('change', aplicar);
    return () => {
      mq.removeEventListener('change', aplicar);
    };
  }, []);

  React.useEffect(() => {
    const node = palcoRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisivel(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const avancar = React.useCallback((passo: 1 | -1) => setCurrentIndex((prev) => (prev + passo + total) % total), [total]);
  const navegar = React.useCallback(
    (passo: 1 | -1) => {
      setAutoDesligado(true);
      avancar(passo);
    },
    [avancar],
  );

  const aCorrer = movimentoOk && visivel && !hovered && !focado && !autoDesligado;
  React.useEffect(() => {
    if (!aCorrer) return;
    const timer = window.setInterval(() => setCurrentIndex((prev) => (prev + 1) % total), INTERVALO_MS);
    return () => window.clearInterval(timer);
  }, [aCorrer, total]);

  const prepararVideo = React.useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (!node) return;
    // reel novo: começa mudo; só fica com som se a pessoa já o tinha ligado com um toque
    node.muted = !querSom.current;
    if (node.muted) node.setAttribute('muted', '');
    else node.removeAttribute('muted');
    setMudo(node.muted);
  }, []);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let tentativas = 0;
    const sincronizar = () => {
      const alvo = videoRef.current;
      if (!alvo) return;
      if (visivel && document.visibilityState === 'visible') {
        void alvo.play().catch(() => {
          // o browser recusou com som: volta a mudo e tenta outra vez (o botão diz mudo)
          if (!alvo.muted) {
            alvo.muted = true;
            querSom.current = false;
          }
          if (tentativas >= 6) return;
          tentativas += 1;
          requestAnimationFrame(() => {
            if (videoRef.current === alvo) sincronizar();
          });
        });
      } else alvo.pause();
    };
    sincronizar();
    document.addEventListener('visibilitychange', sincronizar);
    return () => {
      document.removeEventListener('visibilitychange', sincronizar);
      video.pause();
    };
  }, [visivel, currentIndex, movimentoOk]);

  React.useEffect(() => {
    if (!movimentoOk || !visivel || total < 2) return;
    const conexao = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conexao?.saveData) return;
    const seguinte = reels[(currentIndex + 1) % total];
    if (!seguinte) return;
    const controlo = new AbortController();
    const puxar = () => {
      void fetch(`/reels/${seguinte.id}.mp4`, { headers: { Range: 'bytes=0-262143' }, signal: controlo.signal }).catch(() => undefined);
    };
    const janela = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
    const id = janela.requestIdleCallback ? janela.requestIdleCallback(puxar) : window.setTimeout(puxar, 500);
    return () => {
      controlo.abort();
      if (janela.cancelIdleCallback) janela.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [currentIndex, movimentoOk, visivel, reels, total]);

  /** um toque: muda o mudo e chama play() DENTRO do próprio toque (iOS só deixa assim) */
  function tocarSom() {
    const v = videoRef.current;
    if (!v) return;
    const ligar = v.muted;
    v.muted = !ligar;
    querSom.current = ligar;
    if (ligar) {
      v.removeAttribute('muted');
      void v.play().catch(() => {
        v.muted = true;
        querSom.current = false;
      });
    } else v.setAttribute('muted', '');
  }

  function aoTeclar(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navegar(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navegar(1);
    }
  }
  function aoPressionar(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (gestoRef.current) return;
    gestoRef.current = { id: event.pointerId, x0: event.clientX, y0: event.clientY, eixo: 'indeciso', gasto: false };
  }
  function aoArrastar(event: React.PointerEvent<HTMLDivElement>) {
    const gesto = gestoRef.current;
    if (!gesto || gesto.id !== event.pointerId || gesto.gasto) return;
    const dx = event.clientX - gesto.x0;
    const dy = event.clientY - gesto.y0;
    if (gesto.eixo === 'indeciso') {
      if (Math.abs(dx) < EIXO_PX && Math.abs(dy) < EIXO_PX) return;
      if (Math.abs(dy) >= Math.abs(dx)) {
        gestoRef.current = null;
        return;
      }
      gesto.eixo = 'horizontal';
      event.currentTarget.setPointerCapture(gesto.id);
    }
    if (Math.abs(dx) < LIMIAR_PX) return;
    navegar(dx < 0 ? 1 : -1);
    gesto.gasto = true;
  }
  function largarGesto(event: React.PointerEvent<HTMLDivElement>) {
    const gesto = gestoRef.current;
    if (!gesto || gesto.id !== event.pointerId) return;
    if (gesto.eixo === 'horizontal' && event.currentTarget.hasPointerCapture(gesto.id)) event.currentTarget.releasePointerCapture(gesto.id);
    gestoRef.current = null;
  }

  return (
    <div
      role="region"
      aria-roledescription={t.carrossel}
      aria-label={`${t.regiao} ${ownerName}`}
      tabIndex={0}
      onKeyDown={aoTeclar}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocado(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocado(false);
      }}
      className="cf"
    >
      <div
        ref={palcoRef}
        onPointerDown={aoPressionar}
        onPointerMove={aoArrastar}
        onPointerUp={largarGesto}
        onPointerCancel={largarGesto}
        onDragStart={(event) => event.preventDefault()}
        style={{ touchAction: 'pan-y pinch-zoom' }}
        className="cf__palco"
      >
        {reels.map((reel, index) => {
          const offset = index - currentIndex;
          let pos = (offset + total) % total;
          if (pos > Math.floor(total / 2)) pos = pos - total;
          const isCenter = pos === 0;
          const CAMADAS = 2;
          const dist = Math.abs(pos);
          const escondido = dist > CAMADAS;
          const escala = 1 - dist * 0.15;
          const opacidade = dist === 0 ? 1 : dist === 1 ? 0.4 : 0.16;
          const desfoque = dist === 0 ? 0 : dist === 1 ? 4 : 7;
          return (
            <div
              key={reel.id}
              className="cf-card"
              style={
                {
                  transform: `translateX(${pos * 45}%) scale(${escala}) rotateY(${pos * -10}deg)`,
                  zIndex: 10 - dist,
                  '--pos-opacidade': escondido ? 0 : opacidade,
                  '--pos-desfoque': `${desfoque}px`,
                } as React.CSSProperties
              }
              data-dist={dist}
              aria-hidden={escondido || undefined}
            >
              <div role="group" aria-roledescription={t.reel} aria-label={`${t.posicao.replace('{n}', String(index + 1)).replace('{total}', String(total))}: ${reel.titulo}.`} className="cf-card__moldura" data-centro={isCenter}>
                <img src={`/reels/${reel.id}.webp`} alt="" width={360} height={640} loading={dist <= 1 ? 'eager' : 'lazy'} decoding="async" draggable={false} className="cf-card__img" />
                {isCenter && movimentoOk && jaVisto ? (
                  <video
                    ref={prepararVideo}
                    src={`/reels/${reel.id}.mp4`}
                    poster={`/reels/${reel.id}.webp`}
                    preload="metadata"
                    muted
                    loop
                    playsInline
                    draggable={false}
                    tabIndex={-1}
                    disablePictureInPicture
                    disableRemotePlayback
                    aria-hidden="true"
                    data-tocar={aTocar ? 'true' : 'false'}
                    className="cf-video"
                    onPlaying={() => setATocar(true)}
                    onEmptied={() => setATocar(false)}
                    onVolumeChange={(e) => setMudo(e.currentTarget.muted)}
                    onCanPlay={(e) => {
                      const v = e.currentTarget;
                      if (v === videoRef.current) void v.play().catch(() => undefined);
                    }}
                    onStalled={(e) => {
                      const v = e.currentTarget;
                      if (v === videoRef.current) void v.play().catch(() => undefined);
                    }}
                  />
                ) : null}
                {isCenter && movimentoOk && (
                  <button
                    type="button"
                    className="cf-som"
                    aria-label={mudo ? t.ligarSom : t.desligarSom}
                    aria-pressed={!mudo}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={tocarSom}
                  >
                    <Som ligado={!mudo} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" aria-label={t.anterior} onClick={() => navegar(-1)} className="cf-seta cf-seta--esq">
        <Seta lado="esq" />
      </button>
      <button type="button" aria-label={t.seguinte} onClick={() => navegar(1)} className="cf-seta cf-seta--dir">
        <Seta lado="dir" />
      </button>

      <div className="cf-indicador" aria-hidden="true">
        <span className="cf-indicador__n">
          {String(currentIndex + 1).padStart(2, '0')} <i>/</i> {String(total).padStart(2, '0')}
        </span>
        <span className="cf-indicador__pontos">
          {reels.map((r, i) => (
            <b key={r.id} data-atual={i === currentIndex} />
          ))}
        </span>
      </div>
    </div>
  );
}
