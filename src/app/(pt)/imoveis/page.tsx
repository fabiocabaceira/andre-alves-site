import { PaginaImoveis } from '@/components/paginas/pagina-imoveis';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Imóveis à venda · André Alves RE/MAX',
  descricao: 'Moradias, apartamentos e terrenos à venda em Alcobaça, Benedita, Turquel, Porto de Mós, Batalha, Nazaré e Leiria, com o consultor RE/MAX André Alves.',
  caminho: '/imoveis/',
  og: 'imoveis',
  alternativo: { pt: '/imoveis/', en: '/en/properties/' },
});

export default function Page() {
  return <PaginaImoveis lang="pt" />;
}
