import { PaginaHome } from '@/components/paginas/pagina-home';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'André Alves · RE/MAX consultant in Alcobaça, Benedita and Porto de Mós, Portugal',
  descricao: 'André Alves, award-winning RE/MAX consultant in Portugal’s Leiria region: Alcobaça, Benedita, Turquel, Porto de Mós, Batalha, Nazaré and Leiria.',
  caminho: '/en/',
  og: 'home-en',
  lang: 'en',
  alternativo: { pt: '/', en: '/en/' },
});

export default function Page() {
  return <PaginaHome lang="en" />;
}
