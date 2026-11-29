import { PaginaPrivacidade } from '@/components/paginas/pagina-privacidade';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Privacy · André Alves RE/MAX',
  descricao: 'How André Alves handles the data you leave in the valuation form.',
  caminho: '/en/privacy/',
  og: 'home-en',
  lang: 'en',
  alternativo: { pt: '/privacidade/', en: '/en/privacy/' },
});

export default function Page() {
  return <PaginaPrivacidade lang="en" />;
}
