import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google';

/** Títulos: Bodoni Moda (contraste alto, ar de gala do Golden Club). Texto: Hanken Grotesk. */
export const display = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--f-display',
  display: 'swap',
});
export const texto = Hanken_Grotesk({ subsets: ['latin'], variable: '--f-texto', display: 'swap' });
