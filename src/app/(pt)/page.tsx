import { PaginaHome } from '@/components/paginas/pagina-home';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'André Alves · Consultor RE/MAX em Alcobaça, Benedita e Porto de Mós',
  descricao: 'André Alves, consultor RE/MAX premiado a nível nacional e especialista em proprietários. Vende casas em Alcobaça, Benedita, Turquel, Porto de Mós, Batalha, Nazaré e Leiria.',
  caminho: '/',
  og: 'home',
  alternativo: { pt: '/', en: '/en/' },
});

export default function Page() {
  return <PaginaHome lang="pt" />;
}
