import { PaginaVender } from '@/components/paginas/pagina-vender';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Sell your home in Portugal’s Leiria region · André Alves RE/MAX',
  descricao: 'Ask André Alves, a RE/MAX homeowner specialist, for a valuation of your home in Alcobaça, Benedita, Porto de Mós and nearby.',
  caminho: '/en/sell/',
  og: 'vender-en',
  lang: 'en',
  alternativo: { pt: '/vender/', en: '/en/sell/' },
});

export default function Page() {
  return <PaginaVender lang="en" />;
}
