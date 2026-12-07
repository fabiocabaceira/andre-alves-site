import type { Metadata } from 'next';
import './globals.css';
import { display, texto } from '@/lib/fontes';
import { Arranque } from '@/components/arranque';
import { Medicao } from '@/components/medicao';
import { Moldura } from '@/components/moldura';
import { Topo } from '@/components/paginas/topo';
import { tp } from '@/content/paginas';
import { rotas } from '@/content/i18n';

export const metadata: Metadata = {
  title: 'Página não encontrada · André Alves RE/MAX',
  robots: { index: false, follow: true },
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.svg', type: 'image/svg+xml' }] },
};

/** 404 de todo o site (há duas raízes, PT e EN, por isso é global). Mesmo com erro, há caminho para a lead. */
export default function GlobalNotFound() {
  const t = tp('pt').erro;
  return (
    <html lang="pt-PT" className={`${display.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <Arranque />
      </head>
      <body>
        <Moldura lang="pt">
          <Topo
            migalhas={[{ nome: 'Início', href: '/' }, { nome: '404' }]}
            titulo={t.titulo}
            lead={t.lead}
            acoes={
              <>
                <a className="btn" href={`${rotas.pt.vender}#avaliar`} data-cta="404-avaliar">Avaliar a minha casa</a>
                <a className="btn btn--branco" href={rotas.pt.imoveis}>{t.imoveis}</a>
                <a className="btn btn--linha-clara" href="/">{t.inicio}</a>
              </>
            }
          />
        </Moldura>
        <Medicao />
      </body>
    </html>
  );
}
