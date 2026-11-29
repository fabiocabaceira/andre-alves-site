import { PaginaImoveis } from '@/components/paginas/pagina-imoveis';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Homes for sale in Alcobaça, Benedita and Porto de Mós · André Alves RE/MAX',
  descricao: 'Houses, apartments and land for sale in Portugal’s Leiria region with RE/MAX consultant André Alves.',
  caminho: '/en/properties/',
  og: 'imoveis-en',
  lang: 'en',
  alternativo: { pt: '/imoveis/', en: '/en/properties/' },
});

export default function Page() {
  return <PaginaImoveis lang="en" />;
}
