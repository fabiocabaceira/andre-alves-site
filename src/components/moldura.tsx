import { SiteNav } from './site-nav';
import { Rodape } from './rodape';
import { Fixo } from './fixo';
import type { Lang } from '@/content/i18n';

type Props = {
  lang: Lang;
  children: React.ReactNode;
  abrir?: boolean;
  atual?: string;
  alternativa?: string;
  visita?: { texto: string };
};

/** Pílula de navegação, conteúdo, rodapé e contacto fixo: igual em todas as páginas. */
export function Moldura({ lang, children, abrir, atual, alternativa, visita }: Props) {
  return (
    <>
      <SiteNav lang={lang} abrir={abrir} atual={atual} alternativa={alternativa} />
      <main id="conteudo">{children}</main>
      <Rodape lang={lang} />
      <Fixo lang={lang} visita={visita} />
    </>
  );
}
