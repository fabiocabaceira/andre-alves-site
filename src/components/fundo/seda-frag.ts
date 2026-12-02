/**
 * «Seda» (02/12, Tomás: «muito melhor feitas, mais fixe e com mais vermelhos, mas smooth»): fitas de seda/aurora
 * que ondulam devagar. Cada fita é uma gaussiana à volta de uma linha de senos lentos, por isso não há arestas:
 * tudo é degradé. A cor de cada fita desliza entre dois tons ao longo da largura (azul > vermelho RE/MAX), um brilho
 * suave corre num dos lados (o «sheen» da seda) e um ruído de 1,5/255 desfaz o banding dos degradés.
 */
export const SEDA_FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_bg0;
uniform vec3 u_bg1;
uniform vec3 u_cor[5];
uniform vec3 u_cor2[5];
uniform float u_forca[5];

float ruido(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float x = uv.x * (u_res.x / u_res.y);
  vec3 col = mix(u_bg0, u_bg1, smoothstep(0.0, 1.0, uv.y));
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float t = u_t * (0.055 + 0.011 * fi);
    float base = 0.14 + fi * 0.11 + 0.14 * (uv.x - 0.5);
    float y = base
      + 0.085 * sin(uv.x * (3.1 + 0.35 * fi) + t * 3.0 + fi * 1.7)
      + 0.038 * sin(uv.x * (5.3 - 0.4 * fi) - t * 2.2 + fi * 0.6)
      + 0.014 * sin(x * 3.0 + t * 1.4 + fi * 2.1);
    float w = 0.034 + 0.024 * (0.5 + 0.5 * sin(uv.x * 2.4 + t * 1.1 + fi * 2.3)) + 0.006 * fi;
    float d = (uv.y - y) / w;
    float corpo = exp(-d * d);
    float brilho = exp(-(d - 0.6) * (d - 0.6) * 3.2);
    float a = clamp(corpo * 0.85 + brilho * 0.25, 0.0, 1.0) * u_forca[i];
    vec3 tom = mix(u_cor[i], u_cor2[i], 0.5 + 0.5 * sin(x * 0.55 + t * 1.6 + fi * 1.3));
    tom = mix(tom, vec3(1.0), brilho * 0.22);
    col = mix(col, tom, a);
  }
  col += (ruido(gl_FragCoord.xy + fract(u_t * 0.37) * 97.0) - 0.5) * (1.5 / 255.0);
  gl_FragColor = vec4(col, 1.0);
}
`;
