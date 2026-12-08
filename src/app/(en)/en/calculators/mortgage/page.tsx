import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimCredito } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Mortgage calculator for Portugal · André Alves RE/MAX',
  descricao: 'Work out the monthly payment, the total cost and the cash you need upfront to buy a home in Portugal.',
  caminho: '/en/calculators/mortgage/',
  og: 'sim-credito',
  lang: 'en',
  alternativo: { pt: '/simuladores/credito-habitacao/', en: '/en/calculators/mortgage/' },
});

export default function Page() {
  return (
    <PaginaSimulador lang="en" slug="credito-habitacao" titulo="Mortgage." lead="The monthly payment and the cash you need upfront, before you talk to the bank.">
      <SimCredito lang="en" />
    </PaginaSimulador>
  );
}
