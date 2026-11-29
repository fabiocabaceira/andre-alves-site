import { PaginaVender } from '@/components/paginas/pagina-vender';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Vender casa em Alcobaça, Benedita e Porto de Mós · André Alves RE/MAX',
  descricao: 'Peça a avaliação da sua casa ao André Alves, consultor RE/MAX especialista em proprietários. Três perguntas e ele entra em contacto consigo.',
  caminho: '/vender/',
  og: 'vender',
  alternativo: { pt: '/vender/', en: '/en/sell/' },
});

export default function Page() {
  return <PaginaVender lang="pt" />;
}
