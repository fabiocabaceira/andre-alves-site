import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimIMT } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'IMT and stamp duty calculator for Portugal · André Alves RE/MAX',
  descricao: 'How much IMT property transfer tax and stamp duty you pay when you buy a home in Portugal, with the non-resident rate.',
  caminho: '/en/calculators/imt/',
  og: 'sim-imt',
  lang: 'en',
  alternativo: { pt: '/simuladores/imt/', en: '/en/calculators/imt/' },
});

export default function Page() {
  return (
    <PaginaSimulador lang="en" slug="imt" titulo="IMT and stamp duty." lead="The taxes on a purchase in Portugal, with IMT Jovem for buyers up to 35.">
      <SimIMT lang="en" />
    </PaginaSimulador>
  );
}
