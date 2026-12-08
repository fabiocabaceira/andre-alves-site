import { PaginaHome } from '@/components/paginas/pagina-home';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'André Alves · RE/MAX consultant in Alcobaça, Benedita and Porto de Mós, Portugal',
  descricao: 'André Alves, Consultor RE/MAX: award-winning homeowner specialist in Portugal’s Leiria region. Alcobaça, Benedita, Turquel, Porto de Mós, Batalha and Nazaré.',
  caminho: '/en/',
  og: 'home-en',
  lang: 'en',
  alternativo: { pt: '/', en: '/en/' },
});

export default function Page() {
  return <PaginaHome lang="en" />;
}
