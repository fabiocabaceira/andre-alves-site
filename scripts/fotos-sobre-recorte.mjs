// Recorte do topo do Sobre: A (55) da sessão original, fundo tirado com rembg birefnet-general (research/fotos/sessao-2026-12/a55-birefnet.png)
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const [site, png] = process.argv.slice(2);
const OUT = `${site}/public/fotos`, nome = 'sobre-recorte', larguras = [460, 690, 920];
const buf = await sharp(png).extract({ left: 200, top: 340, width: 920, height: 1360 }).toBuffer();
for (const w of larguras) {
  const r = sharp(buf).resize({ width: w });
  await r.clone().avif({ quality: 60, effort: 6 }).toFile(`${OUT}/${nome}-${w}.avif`);
  await r.clone().webp({ quality: 84, alphaQuality: 90 }).toFile(`${OUT}/${nome}-${w}.webp`);
  await r.clone().png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(`${OUT}/${nome}-${w}.png`);
}
const man = JSON.parse(readFileSync(`${site}/src/content/fotos.json`, 'utf8'));
man[nome] = { larguras, proporcao: +(920 / 1360).toFixed(4), alfa: true };
writeFileSync(`${site}/src/content/fotos.json`, JSON.stringify(man, null, 2) + '\n');
console.log('ok');
