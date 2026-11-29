import { Foto } from '@/components/foto';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos } from '@/content/site';

/**
 * Hero (regra realtor-landing): ecrã inteiro, texto em baixo, fica no sítio e funde-se no azul-noite do «quem sou».
 * Hoje com a fotografia dele à porta da RE/MAX Inn. Quando houver vídeo, `fotos.heroVideo` liga-o sem mexer aqui.
 * O título pinta logo no primeiro fotograma: é o LCP, nunca entra por máscara nem por opacidade.
 */
export function Hero({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].hero;
  const r = rotas[lang];
  const estilo = { '--foco-tel': fotos.hero.focoTelemovel, '--foco-pc': fotos.hero.focoComputador } as React.CSSProperties;
  return (
    <section className="hero" style={estilo} aria-labelledby="hero-t">
      <div className="hero__media">
        {fotos.heroVideo ? (
          <video src={fotos.heroVideo} muted loop playsInline autoPlay preload="metadata" poster={`/fotos/${fotos.hero.foto}-960.jpg`} aria-hidden="true" />
        ) : (
          <Foto nome={fotos.hero.foto} alt={fotos.hero.alt} sizes="100vw" prioridade />
        )}
      </div>
      <div className="hero__veu" />
      <div className="hero__texto">
        <div className="contentor">
          <h1 id="hero-t" className="t1">
            <span>{t.l1}</span> <span className="l2">{t.l2}</span>
          </h1>
          <p className="hero__linha">{t.linha}</p>
          <div className="hero__acoes">
            <a className="btn btn--hero" href={ancora} data-cta="hero-avaliar">
              {t.cta}
            </a>
            <a className="link hero__ver" href={r.imoveis}>
              {t.ver}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
