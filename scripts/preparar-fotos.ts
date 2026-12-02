#!/usr/bin/env node
/**
 * Prepara as fotografias do André para a web.
 *
 *   node scripts/preparar-fotos.ts
 *
 * Lê de research/ (originais do Instagram dele, recortes feitos no Mac com o Apple Vision)
 * e escreve em public/fotos/<nome>-<largura>.<avif|webp|jpg|png> mais o manifesto
 * src/content/fotos.json (larguras e proporção de cada uma, para o <Foto> não saltar).
 *
 * Trocar uma foto = mudar o ficheiro de origem aqui e correr outra vez. Nada é gerado por IA.
 */
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const R = join(raiz, 'research');
const OUT = join(raiz, 'public', 'fotos');
mkdirSync(OUT, { recursive: true });

/** nome -> { src, larguras, alfa?, corte? } ; corte = { top, height } em fração da altura */
type Origem = { src: string; larguras: number[]; alfa?: boolean; corte?: { top: number; height: number } };
type Entrada = { larguras: number[]; proporcao: number; alfa: boolean };
const LISTA: Record<string, Origem> = {
  // hero: o recomendado na pesquisa (post DF1Mk7vCmV1, RE/MAX INN). Troca-se em src/content/site.ts
  // hero v2 (29/11/2026): estúdio, fato escuro, sofá branco (IG Dcn2JcmiAQ5), com a frase da arte tirada à mão
  // (research/ferramentas/limpar-hero.ts, sem IA). Quadrada: o computador corta à direita, o telemóvel ao centro.
  'hero-estudio': { src: 'fotos/editadas/hero-estudio-quadrada-hq.jpg', larguras: [640, 960, 1440, 2160] },
  // v9 escuro (02/12/2026): o André + o sofá recortados (sem a parede branca), para o hero escuro
  'hero-recorte': { src: 'fotos/recortes/hero-estudio-sofa-recorte.png', larguras: [640, 960, 1440, 2160], alfa: true },
  'hero-andre': { src: 'fotos/originais/220_retrato-escritorio-remax-inn-sorriso_DF1Mk7vCmV1.jpg', larguras: [640, 960, 1440] },
  // quem sou v3 (29/11/2026): fato azul do post DMSVKq1CAXG, recortado no Mac e limpo com research/ferramentas/refinar-recorte.py
  'andre-premiado': { src: 'fotos/recortes/141_premiado-limpo.png', larguras: [480, 640, 791], alfa: true },
  'andre-recorte': { src: 'fotos/recortes/220_retrato-escritorio-remax-inn-sorriso_DF1Mk7vCmV1.png', larguras: [400, 600, 803], alfa: true },
  'andre-estudio': { src: 'fotos/originais/007_estudio-sentado-fato-claro_De73nuZCB8_.jpg', larguras: [640, 960, 1440], corte: { top: 0.16, height: 0.84 } },
  'andre-trofeu': { src: 'fotos/originais/068_premio-trofeu-evento-remax_DWU2mTjjOeJ.jpg', larguras: [640, 960, 1440] },
  'andre-montra': { src: 'fotos/originais/053_retrato-bracos-cruzados-montra-remax_DYM64DHCNVe.jpg', larguras: [640, 960, 1152], corte: { top: 0, height: 0.7 } },
  // sobre v4 (29/11/2026): o André e as letras RE/MAX juntos, sem chão nem edifício. Máscara do André pelo Apple Vision
  // (VNGenerateForegroundInstanceMaskRequest, research/ferramentas/instancias-vision.swift) + letras traçadas à mão
  // (research/ferramentas/recorte-letras-remax.py), limpa com refinar-recorte.py e cortada a direito em baixo.
  'andre-letras-recorte': { src: 'fotos/recortes/177_letras-remax-recorte-limpo.png', larguras: [640, 960, 1205], alfa: true },
  'andre-remax-letras': { src: 'fotos/originais/177_retrato-letras-remax-bracos-cruzados_DI3IL38Co66.jpg', larguras: [640, 960, 1440] },
  'golden-club-2026': { src: 'fotos/originais/019_premio-golden-club-2026-estoril_Ddn6diYiHCV.jpg', larguras: [640, 960, 1440] },
  // v6 (30/11): só o painel, endireitado em perspetiva (research/ferramentas/endireitar-outdoor.py), 1006 px nativos
  'outdoor-turquel-painel': { src: 'fotos/editadas/outdoor-turquel-painel.jpg', larguras: [640, 1006] },
  'outdoor-turquel': { src: 'dados/imagens-texto/093_outdoor-1_DSpaNFXgpII.jpg', larguras: [640, 960] },
  'outdoor-proprietarios': { src: 'dados/imagens-texto/094_outdoor-2_DSpZjnGAofA.jpg', larguras: [640, 960] },
  'certificados-2026': { src: 'dados/imagens-texto/050_certificados-2026_DYjVqgPigQr.jpg', larguras: [640, 960] },
  // capas dos reels (grelha do Instagram, 360 px: é o que há até virem os .mp4)
  'reel-vendido-turquel': { src: 'fotos/miniaturas/032.jpg', larguras: [360] },
  'reel-remax-pessoas': { src: 'fotos/miniaturas/073.jpg', larguras: [360] },
  'reel-comprador-ideal': { src: 'fotos/miniaturas/067.jpg', larguras: [360] },
  'reel-moradia-vendida': { src: 'fotos/miniaturas/037.jpg', larguras: [360] },
  'reel-visibilidade': { src: 'fotos/miniaturas/020.jpg', larguras: [360] },
  'reel-sinais': { src: 'fotos/miniaturas/041.jpg', larguras: [360] },
};

const manifesto: Record<string, Entrada> = {};
for (const [nome, cfg] of Object.entries(LISTA)) {
  const origem = join(R, cfg.src);
  if (!existsSync(origem)) {
    console.warn('falta', origem);
    continue;
  }
  let base = sharp(origem).rotate();
  const meta = await base.metadata();
  let w0 = meta.width;
  let h0 = meta.height;
  if (cfg.corte) {
    const top = Math.round(h0 * cfg.corte.top);
    const height = Math.round(h0 * cfg.corte.height);
    base = sharp(await base.extract({ left: 0, top, width: w0, height }).toBuffer());
    h0 = height;
  }
  const buf = await base.toBuffer();
  const larguras = cfg.larguras.filter((w) => w <= w0);
  if (!larguras.includes(Math.min(...cfg.larguras)) && larguras.length === 0) larguras.push(w0);
  for (const w of larguras) {
    const r = sharp(buf).resize({ width: w, withoutEnlargement: true });
    await r.clone().avif({ quality: cfg.alfa ? 62 : 58, effort: 6 }).toFile(join(OUT, `${nome}-${w}.avif`));
    await r.clone().webp({ quality: cfg.alfa ? 84 : 82, alphaQuality: 90 }).toFile(join(OUT, `${nome}-${w}.webp`));
    if (cfg.alfa) await r.clone().png({ compressionLevel: 9, palette: false }).toFile(join(OUT, `${nome}-${w}.png`));
    else await r.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(join(OUT, `${nome}-${w}.jpg`));
  }
  manifesto[nome] = { larguras, proporcao: +(w0 / h0).toFixed(4), alfa: !!cfg.alfa };
  console.log(nome, larguras.join('/'), `${w0}x${h0}`);
}
writeFileSync(join(raiz, 'src', 'content', 'fotos.json'), JSON.stringify(manifesto, null, 2) + '\n');
console.log('manifesto: src/content/fotos.json');
