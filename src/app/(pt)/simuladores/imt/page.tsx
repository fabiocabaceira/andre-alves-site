import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimIMT } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Simulador de IMT e imposto do selo · André Alves RE/MAX',
  descricao: 'Quanto paga de IMT e imposto do selo na compra de casa, com o IMT Jovem até aos 35 anos.',
  caminho: '/simuladores/imt/',
  alternativo: { pt: '/simuladores/imt/', en: '/en/calculators/imt/' },
  og: 'sim-imt',
});

export default function Page() {
  return (
    <PaginaSimulador slug="imt" titulo="IMT e imposto do selo." lead="Os impostos da compra, com o IMT Jovem para quem tem até 35 anos.">
      <SimIMT />
    </PaginaSimulador>
  );
}
