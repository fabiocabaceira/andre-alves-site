import { Foto } from '@/components/foto';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos } from '@/content/site';
import { aVenda } from '@/content/imoveis';

/**
 * Hero v3 (29/11/2026). A foto de estúdio dele (fato escuro, sofá branco, IG Dcn2JcmiAQ5) a fundir-se no papel:
 * no computador desvanece para a esquerda E para baixo, por isso o hero acaba sem aresta e a secção seguinte
 * (o mesmo papel, as mesmas manchas de cor) começa sem corte. No telemóvel a ordem é própria: título, foto de
 * margem a margem a desvanecer em cima e em baixo, e os dois botões por baixo, no fluxo (nada posicionado à mão,
 * por isso «Ver as N casas» nunca fica cortado pela secção seguinte). Tem os seus botões: a pílula fixa sai da frente.
 * O título pinta no primeiro fotograma (é o LCP): nada de máscaras nem opacidade a entrar.
 */
export function Hero({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].hero;
  const r = rotas[lang];
  return (
    <section className="hero" aria-labelledby="hero-t" data-esconde-fixo>
      <div className="hero__foto">
        <Foto nome={fotos.hero.foto} alt={fotos.hero.alt} sizes="(min-width: 900px) 64vw, 150vw" prioridade />
      </div>
      <div className="contentor hero__grelha">
        <div className="hero__texto">
          <div className="hero__cabeca">
            <p className="rotulo">
              <span className="riscos"><i /></span>
              {t.rotulo}
            </p>
            <h1 id="hero-t" className="t1 hero__titulo">
              {t.l1} <em>{t.l2}</em>
            </h1>
            <p className="hero__linha">{t.linha}</p>
          </div>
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
