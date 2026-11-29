import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { meta } from '@/lib/seo';
import { tp } from '@/content/paginas';

export const metadata = meta({
  titulo: 'Simuladores de crédito, IMT e mais-valias · André Alves RE/MAX',
  descricao: 'Simule a prestação do crédito habitação, o IMT e o imposto do selo, e as mais-valias da venda da sua casa.',
  caminho: '/simuladores/',
  og: 'simuladores',
});

export default function Page() {
  const t = tp('pt').simuladores;
  return (
    <PaginaSimulador titulo={t.titulo} lead={t.lead}>
      <ul className="sim-cartoes">
        {t.cartoes.map((c, i) => (
          <li key={c.slug}>
            <a href={`/simuladores/${c.slug}/`}>
              <span className="sim-cartoes__n" aria-hidden="true">0{i + 1}</span>
              <strong>{c.t}</strong>
              <span>{c.x}</span>
              <span className="link">Abrir o simulador</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="pequeno" style={{ marginTop: 22 }}>{t.aviso}</p>
    </PaginaSimulador>
  );
}
