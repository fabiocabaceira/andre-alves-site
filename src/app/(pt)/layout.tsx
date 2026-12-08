import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { display, texto } from '@/lib/fontes';
import { Arranque } from '@/components/arranque';
import { Medicao } from '@/components/medicao';
import { SITE_URL } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: '#071a45', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${display.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <Arranque />
      </head>
      <body>
        {children}
        <Medicao />
      </body>
    </html>
  );
}
