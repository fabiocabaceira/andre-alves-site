import { PaginaSimulador } from '@/components/paginas/pagina-simulador';
import { meta } from '@/lib/seo';
import { tp } from '@/content/paginas';
import { rotas, type SlugSimulador } from '@/content/i18n';

export const metadata = meta({
  titulo: 'Mortgage, IMT and capital gains calculators for Portugal · André Alves RE/MAX',
  descricao: 'Work out a Portuguese mortgage payment, the IMT and stamp duty on a purchase, and the capital gains tax when you sell a home.',
  caminho: '/en/calculators/',
  og: 'simuladores',
  lang: 'en',
  alternativo: { pt: '/simuladores/', en: '/en/calculators/' },
});

export default function Page() {
  const t = tp('en').simuladores;
  return (
    <PaginaSimulador lang="en" titulo={t.titulo} lead={t.lead}>
      <ul className="sim-cartoes">
        {t.cartoes.map((c, i) => (
          <li key={c.slug}>
            <a href={rotas.en.simulador(c.slug as SlugSimulador)}>
              <span className="sim-cartoes__n" aria-hidden="true">0{i + 1}</span>
              <strong>{c.t}</strong>
              <span>{c.x}</span>
              <span className="link">Open the calculator</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="pequeno" style={{ marginTop: 22 }}>{t.aviso}</p>
    </PaginaSimulador>
  );
}
