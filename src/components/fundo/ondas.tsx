'use client';
import { useEffect, useRef } from 'react';
import { WAVES_FRAG } from './waves-frag';

/**
 * Fundo animado «Waves» (shader do 21st.dev) com as cores da RE/MAX, só na versão escura (v9b, 02/12).
 * WebGL1 puro: um triângulo que cobre o ecrã e o fragment shader tal como veio.
 * - arranca depois do load (em tempo livre), por isso não mexe no LCP;
 * - pára quando o separador está escondido e quando a secção sai do ecrã;
 * - movimento reduzido: desenha uma imagem parada;
 * - se o WebGL falhar, o canvas fica invisível e vê-se o fundo CSS da secção.
 */

// Rampa de baixo para cima no shader (o canvas é virado ao contrário no CSS: o vermelho nasce por baixo do formulário).
const CORES = ['#040a18', '#08183a', '#0e3486', '#c8192b']; // tinta, azul-noite, azul RE/MAX apagado, vermelho RE/MAX (afinado: o #003da5 puro gritava a toda a largura)

// Uniformes empacotados (spec do Tomás). Mudanças nossas, para as cores RE/MAX ficarem verdadeiras:
// hue 2.27 -> 0 (rodava o azul e o vermelho), brilho 0.07 -> 0, saturação 2.00 -> 1.05, grão 0.35 -> 0.04 (grão visível é
// «luxo genérico», regra da casa).
const SHAPE = [1.32, 0.49, 0.84, 0.01];
const SURFACE = [1.73, 1.08, 0.0, 1.05];
const FINISH = [0.0, 0.0, 0.04, 0.04];
const TRANSFORM = [4984.0, 3.37, 0.4, 1.0];
const SPACE = [-0.13, 0.05, 0, 0];
const CURSOR = [0, 3.0, 0.54, 0.56]; // cursor desligado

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
      const fs = compilar(gl.FRAGMENT_SHADER, WAVES_FRAG);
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
      const cores = new Float32Array(24);
      CORES.forEach((c, i) => cores.set(hexParaRgb(c), i * 3));
      gl.uniform3fv(u('u_colors'), cores);
      gl.uniform4fv(u('u_shape'), SHAPE);
      gl.uniform4fv(u('u_surface'), SURFACE);
      gl.uniform4fv(u('u_finish'), FINISH);
      gl.uniform4fv(u('u_transform'), TRANSFORM);
      gl.uniform4fv(u('u_space'), SPACE);
      gl.uniform4fv(u('u_cursor'), CURSOR);
      const uScene = u('u_scene');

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
        const s = reduzido ? 6 : (agora - t0) / 1000;
        gl.uniform4f(uScene, largura, altura, s * -0.67, 4.0);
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
