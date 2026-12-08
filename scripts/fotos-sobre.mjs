// Fotos da página «Sobre» a partir da sessão original (WhatsApp 04/12/2026): retrato no topo e o entregar das chaves no fecho
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const [site, mat] = process.argv.slice(2);
const OUT = `${site}/public/fotos`;
const alvos = {
  'sobre-retrato': { f: 'A (44).JPG', box: { left: 0, top: 520, width: 4160, height: 5200 } },
  'sobre-chaves': { f: 'A (37).JPG', box: { left: 0, top: 260, width: 4160, height: 5200 } },
};
const man = JSON.parse(readFileSync(`${site}/src/content/fotos.json`, 'utf8'));
for (const [nome, c] of Object.entries(alvos)) {
  const buf = await sharp(`${mat}/${c.f}`).rotate().extract(c.box).toBuffer();
  const larguras = [480, 720, 1080];
  for (const w of larguras) {
    const r = sharp(buf).resize({ width: w });
    await r.clone().avif({ quality: 56, effort: 6 }).toFile(`${OUT}/${nome}-${w}.avif`);
    await r.clone().webp({ quality: 80 }).toFile(`${OUT}/${nome}-${w}.webp`);
    await r.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/${nome}-${w}.jpg`);
  }
  man[nome] = { larguras, proporcao: 0.8, alfa: false };
}
writeFileSync(`${site}/src/content/fotos.json`, JSON.stringify(man, null, 2) + '\n');
console.log('ok');
