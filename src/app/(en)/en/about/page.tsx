import { PaginaSobre } from '@/components/paginas/pagina-sobre';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'About André Alves · Award-winning RE/MAX consultant',
  descricao: 'Born and raised in Turquel, he started in real estate at 18. RE/MAX awards from 2022 to 2026 and three years in a row in the Golden Club.',
  caminho: '/en/about/',
  og: 'sobre-en',
  lang: 'en',
  alternativo: { pt: '/sobre/', en: '/en/about/' },
});

export default function Page() {
  return <PaginaSobre lang="en" />;
}
