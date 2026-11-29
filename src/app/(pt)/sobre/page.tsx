import { PaginaSobre } from '@/components/paginas/pagina-sobre';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Sobre o André Alves · Consultor RE/MAX premiado',
  descricao: 'Nascido e criado em Turquel, entrou no imobiliário aos 18 anos. Prémios RE/MAX de 2022 a 2026 e três anos seguidos no Golden Club.',
  caminho: '/sobre/',
  og: 'sobre',
  alternativo: { pt: '/sobre/', en: '/en/about/' },
});

export default function Page() {
  return <PaginaSobre lang="pt" />;
}
