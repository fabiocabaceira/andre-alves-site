import { Moldura } from '@/components/moldura';
import { Hero } from '@/components/home/hero';
import { QuemSou } from '@/components/home/quem-sou';
import { Redes } from '@/components/home/redes';
import { CenaVendido } from '@/components/home/cena-vendido';
import { Avaliar } from '@/components/avaliacao/avaliar';
import { BlocoImoveis } from '@/components/imoveis/bloco-imoveis';
import { JsonLd, jsonLdAgente } from '@/lib/seo';
import { rotas, type Lang } from '@/content/i18n';

/** A home pela ordem do género (realtor-landing): hero · quem sou · redes · vender (cena + formulário) · imóveis. */
export function PaginaHome({ lang }: { lang: Lang }) {
  return (
    <Moldura lang={lang} abrir atual={rotas[lang].home} alternativa={lang === 'pt' ? rotas.en.home : rotas.pt.home}>
      <JsonLd dados={jsonLdAgente()} />
      <Hero lang={lang} />
      <QuemSou lang={lang} />
      <Redes lang={lang} />
      <CenaVendido lang={lang} />
      <Avaliar lang={lang} />
      <BlocoImoveis lang={lang} />
    </Moldura>
  );
}
