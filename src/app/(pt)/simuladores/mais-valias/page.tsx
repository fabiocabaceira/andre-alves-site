import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { SimMaisValias } from '@/components/simuladores/simuladores';
import { meta } from '@/lib/seo';

export const metadata = meta({
  titulo: 'Simulador de mais-valias na venda de casa · André Alves RE/MAX',
  descricao: 'Estime o imposto sobre as mais-valias quando vende a sua casa, com reinvestimento em habitação própria.',
  caminho: '/simuladores/mais-valias/',
  og: 'sim-mais-valias',
});

export default function Page() {
  return (
    <PaginaSimulador slug="mais-valias" titulo="Mais-valias." lead="Quanto fica para as Finanças quando vende a sua casa.">
      <SimMaisValias />
    </PaginaSimulador>
  );
}
