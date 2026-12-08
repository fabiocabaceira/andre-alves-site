import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimCredito } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Simulador de crédito habitação · André Alves RE/MAX',
  descricao: 'Calcule a prestação mensal, o MTIC e o dinheiro que precisa no início para comprar casa.',
  caminho: '/simuladores/credito-habitacao/',
  alternativo: { pt: '/simuladores/credito-habitacao/', en: '/en/calculators/mortgage/' },
  og: 'sim-credito',
});

export default function Page() {
  return (
    <PaginaSimulador slug="credito-habitacao" titulo="Crédito habitação." lead="A prestação mensal e o que precisa no início, antes de falar com o banco.">
      <SimCredito />
    </PaginaSimulador>
  );
}
