import { PaginaPrivacidade } from '@/components/paginas/pagina-privacidade';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Privacidade · André Alves RE/MAX',
  descricao: 'Como o André Alves trata os dados que deixa no formulário de avaliação.',
  caminho: '/privacidade/',
  og: 'home',
  alternativo: { pt: '/privacidade/', en: '/en/privacy/' },
});

export default function Page() {
  return <PaginaPrivacidade lang="pt" />;
}
