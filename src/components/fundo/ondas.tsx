'use client';
import { useEffect, useRef } from 'react';
import { SEDA_FRAG } from './seda-frag';

/**
 * Fundo animado «Seda» (02/12, substitui o «Waves»): fitas de seda em azul e vermelho RE/MAX, só degradés.
 * WebGL1 puro: um triângulo que cobre o ecrã e o shader de seda-frag.ts.
 * - arranca depois do load (em tempo livre), por isso não mexe no LCP;
 * - pára quando o separador está escondido e quando a secção sai do ecrã;
 * - movimento reduzido: desenha uma imagem parada;
 * - se o WebGL falhar, o canvas fica invisível e vê-se o fundo CSS da secção.
 */

// «Seda» clara (02/12): papel e cinco fitas em azul RE/MAX pálido e vermelho RE/MAX (rosado pela transparência),
// cada uma a deslizar entre dois tons ao longo da largura. Força por fita (0 a 1) = quanto cobre o papel.
const FUNDO = ['#faf8f4', '#faf8f4']; // em baixo, em cima
const COR = ['#c9d7f2', '#e98c95', '#9fb6e6', '#dc1c2e', '#dfe7f7'];
const COR2 = ['#9fb6e6', '#dc1c2e', '#6f8fd6', '#f08a93', '#c9d7f2'];
const FORCA = [0.8, 0.66, 0.62, 0.6, 0.65];

const VERT = 'attribute vec2 a_pos; void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }';

function hexParaRgb(h: string): number[] {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function Ondas({ className = 'ondas' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let desligar = () => {};
    let cancelado = false;

    const arrancar = () => {
      if (cancelado) return;
      const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: 'low-power' });
      if (!gl) return;

      const compilar = (tipo: number, src: string) => {
        const s = gl.createShader(tipo)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compilar(gl.VERTEX_SHADER, VERT);
      const fs = compilar(gl.FRAGMENT_SHADER, SEDA_FRAG);
      if (!vs || !fs) return;
      const prog = gl.createProgram()!;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      // triângulo que cobre o ecrã todo
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const u = (n: string) => gl.getUniformLocation(prog, n);
      const vec = (lista: string[]) => { const f = new Float32Array(lista.length * 3); lista.forEach((c, i) => f.set(hexParaRgb(c), i * 3)); return f; };
      gl.uniform3fv(u('u_bg0'), hexParaRgb(FUNDO[0]));
      gl.uniform3fv(u('u_bg1'), hexParaRgb(FUNDO[1]));
      gl.uniform3fv(u('u_cor'), vec(COR));
      gl.uniform3fv(u('u_cor2'), vec(COR2));
      gl.uniform1fv(u('u_forca'), new Float32Array(FORCA));
      const uRes = u('u_res');
      const uT = u('u_t');

      const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('sem-movimento');
      let largura = 0;
      let altura = 0;
      const medir = () => {
        // telemóvel a 0,6 da resolução (desempenho); computador com o DPR limitado a 2
        const escala = window.innerWidth < 900 ? 0.6 : Math.min(window.devicePixelRatio || 1, 2);
        const r = canvas.getBoundingClientRect();
        largura = Math.max(1, Math.round(r.width * escala));
        altura = Math.max(1, Math.round(r.height * escala));
        if (canvas.width !== largura || canvas.height !== altura) {
          canvas.width = largura;
          canvas.height = altura;
          gl.viewport(0, 0, largura, altura);
        }
      };
      const t0 = performance.now();
      const desenhar = (agora: number) => {
        const s = reduzido ? 14 : 14 + (agora - t0) / 1000;
        gl.uniform2f(uRes, largura, altura);
        gl.uniform1f(uT, s);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      medir();
      desenhar(performance.now());
      canvas.dataset.ligado = '';

      let raf = 0;
      let visivel = false;
      const ciclo = (agora: number) => {
        desenhar(agora);
        raf = requestAnimationFrame(ciclo);
      };
      const atualizar = () => {
        const correr = !reduzido && visivel && document.visibilityState === 'visible';
        if (correr && !raf) raf = requestAnimationFrame(ciclo);
        if (!correr && raf) { cancelAnimationFrame(raf); raf = 0; }
      };
      const io = new IntersectionObserver((e) => { visivel = e[0]?.isIntersecting ?? false; atualizar(); });
      io.observe(canvas);
      const ro = new ResizeObserver(() => { medir(); desenhar(performance.now()); });
      ro.observe(canvas);
      document.addEventListener('visibilitychange', atualizar);
      const perdido = (e: Event) => { e.preventDefault(); delete canvas.dataset.ligado; cancelAnimationFrame(raf); raf = 0; };
      canvas.addEventListener('webglcontextlost', perdido);

      desligar = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener('visibilitychange', atualizar);
        canvas.removeEventListener('webglcontextlost', perdido);
      };
    };

    // depois do load e em tempo livre: o LCP fica intacto
    let id = 0;
    const agendar = () => {
      const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) id = ric(arrancar, { timeout: 2500 });
      else id = window.setTimeout(arrancar, 1200);
    };
    if (document.readyState === 'complete') agendar();
    else window.addEventListener('load', agendar, { once: true });

    return () => {
      cancelado = true;
      window.removeEventListener('load', agendar);
      const cic = (window as unknown as { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback;
      if (cic) cic(id); else clearTimeout(id);
      desligar();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
