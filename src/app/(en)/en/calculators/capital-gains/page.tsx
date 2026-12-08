import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimMaisValias } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Capital gains tax calculator for selling a home in Portugal · André Alves RE/MAX',
  descricao: 'Estimate the capital gains tax when you sell your home in Portugal, with reinvestment in a new main home.',
  caminho: '/en/calculators/capital-gains/',
  og: 'sim-mais-valias',
  lang: 'en',
  alternativo: { pt: '/simuladores/mais-valias/', en: '/en/calculators/capital-gains/' },
});

export default function Page() {
  return (
    <PaginaSimulador lang="en" slug="mais-valias" titulo="Capital gains." lead="How much goes to the tax office when you sell your home in Portugal.">
      <SimMaisValias lang="en" />
    </PaginaSimulador>
  );
}
