import { Foto } from '@/components/foto';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos } from '@/content/site';
import { aVenda } from '@/content/imoveis';

/**
 * Hero v2 (29/11/2026). A foto mais premium dele: estúdio, fato escuro, sofá branco (IG Dcn2JcmiAQ5).
 * Computador: papel quente à esquerda com o texto, a foto à direita a fundir-se no papel (sem moldura).
 * Telemóvel (estrutura própria, não encolhida): a foto em cima, de margem a margem, com o título na parede
 * clara por cima da cabeça dele; os botões logo por baixo, ainda no primeiro ecrã.
 * O título pinta no primeiro fotograma (é o LCP): nada de máscaras nem opacidade a entrar.
 */
export function Hero({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].hero;
  const r = rotas[lang];
  return (
    <section className="hero" aria-labelledby="hero-t" data-esconde-fixo-pc>
      <div className="hero__foto">
        <Foto nome={fotos.hero.foto} alt={fotos.hero.alt} sizes="(min-width: 900px) 60vw, 100vw" prioridade />
      </div>
      <div className="contentor hero__grelha">
        <div className="hero__texto">
          <p className="rotulo">
            <span className="riscos"><i /></span>
            {t.rotulo}
          </p>
          <h1 id="hero-t" className="t1 hero__titulo">
            {t.l1} <em>{t.l2}</em>
          </h1>
          <p className="hero__linha">{t.linha}</p>
          <div className="hero__acoes">
            <a className="btn" href={ancora} data-cta="hero-avaliar">
              {t.cta}
            </a>
            <a className="link hero__ver" href={r.imoveis}>
              {t.ver(aVenda.length)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
