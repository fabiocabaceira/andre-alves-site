// Ícones a partir do monograma AA (provisório): favicon.ico (PNG dentro do ICO), icon.svg, apple-touch-icon.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
const aa = (fundo: string, tinta: string, pad = 0.2): string => {
  const s = 512, w = s * (1 - pad * 2), h = w * 44 / 66, x = s * pad, y = (s - h) / 2, k = w / 66;
  const L = (x1: number, y1: number, x2: number, y2: number, sw: number): string => `<path d="M${x + x1 * k} ${y + y1 * k} L${x + x2 * k} ${y + y2 * k}" stroke="${tinta}" stroke-width="${sw * k}" fill="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}"><rect width="${s}" height="${s}" rx="${s * 0.22}" fill="${fundo}"/>${L(3, 41.5, 17, 2.5, 1.9)}${L(16.2, 2.5, 30.6, 41.5, 5.2)}${L(35, 41.5, 49, 2.5, 1.9)}${L(48.2, 2.5, 62.6, 41.5, 5.2)}<rect x="${x + 7.5 * k}" y="${y + 26.4 * k}" width="${51 * k}" height="${3.6 * k}" fill="#DC1C2E"/></svg>`;
};
const svg = aa('#003DA5', '#ffffff');
writeFileSync('public/icon.svg', svg);
await sharp(Buffer.from(aa('#003DA5', '#ffffff', 0.16))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
const png48 = await sharp(Buffer.from(svg)).resize(48, 48).png().toBuffer();
const cab = Buffer.alloc(22); cab.writeUInt16LE(0, 0); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(1, 4);
cab.writeUInt8(48, 6); cab.writeUInt8(48, 7); cab.writeUInt8(0, 8); cab.writeUInt8(0, 9); cab.writeUInt16LE(1, 10); cab.writeUInt16LE(32, 12);
cab.writeUInt32LE(png48.length, 14); cab.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([cab, png48]));
for (const n of [192, 512]) await sharp(Buffer.from(svg)).resize(n, n).png().toFile(`public/icon-${n}.png`);
console.log('ícones ok');
