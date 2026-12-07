// Gera hero-recorte, hero-estudio e andre-premiado a partir da sessão original (WhatsApp 04/12/2026)
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const site = process.argv[2], ses = process.argv[3], mat = process.argv[4];
const OUT = `${site}/public/fotos`;
const pad = async (img, box) => // extrai uma caixa que pode sair da imagem (preenche transparente)
  sharp(await sharp(img).extend({ top: 1000, bottom: 1000, left: 1000, right: 1000, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer())
    .extract({ left: box[0] + 1000, top: box[1] + 1000, width: box[2] - box[0], height: box[3] - box[1] }).toBuffer();
const alvos = {
  'hero-recorte': { buf: await pad(`${ses}/sofa-31-com-sofa.png`, [-250, 365, 4286, 4901]), larguras: [640, 960, 1440, 2160], alfa: true },
  'hero-estudio': { buf: await sharp(`${mat}/A (31).JPG`).rotate().extract({ left: 0, top: 365, width: 4160, height: 4160 }).toBuffer(), larguras: [640, 960, 1440, 2160], alfa: false },
  'andre-premiado': { buf: await sharp(`${mat}/principal.png`).extract({ left: 273, top: 263, width: 3523, height: 3144 }).toBuffer(), larguras: [480, 640, 791], alfa: true },
};
const man = JSON.parse(readFileSync(`${site}/src/content/fotos.json`, 'utf8'));
for (const [nome, c] of Object.entries(alvos)) {
  const m = await sharp(c.buf).metadata();
  for (const w of c.larguras) {
    const r = sharp(c.buf).resize({ width: w });
    await r.clone().avif({ quality: c.alfa ? 62 : 58, effort: 6 }).toFile(`${OUT}/${nome}-${w}.avif`);
    await r.clone().webp({ quality: c.alfa ? 84 : 82, alphaQuality: 90 }).toFile(`${OUT}/${nome}-${w}.webp`);
    if (c.alfa) await r.clone().png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(`${OUT}/${nome}-${w}.png`);
    else await r.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(`${OUT}/${nome}-${w}.jpg`);
  }
  man[nome] = { larguras: c.larguras, proporcao: +(m.width / m.height).toFixed(4), alfa: c.alfa };
  console.log(nome, m.width, 'x', m.height);
}
writeFileSync(`${site}/src/content/fotos.json`, JSON.stringify(man, null, 2) + '\n');
