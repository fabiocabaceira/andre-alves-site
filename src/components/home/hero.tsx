import { Foto } from '@/components/foto';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos } from '@/content/site';
import { aVenda } from '@/content/imoveis';

/**
 * Hero «capa de revista» (02/12/2026, Tomás: «mete aquele que eu tinha escolhido, tipo capa de revista com um nome
 * de cada lado, mas muda para o fundo azul escuro»). É o cartão A da prévia de partilha (previa-partilha/
 * cartao-A-capa-v3.jpg) feito hero: «André» e «Alves» enormes, um de cada lado da cabeça e POR TRÁS do recorte;
 * por baixo, à esquerda, «especialista em proprietários.» e, à direita, os botões. Fundo azul-noite com um foco frio.
 * Telemóvel: o nome em duas linhas desencontradas por cima da cabeça, o André a ocupar o ecrã e os botões no fundo.
 * O h1 continua a ser «André Alves, especialista em proprietários.» para leitores de ecrã e para o Google.
 */
export function Hero({ lang, ancora = '#avaliar' }: { lang: Lang; ancora?: string }) {
  const t = dicionarios[lang].hero;
  const r = rotas[lang];
  const [nome, apelido] = t.l1.replace(/,\s*$/, '').split(' ');
  return (
    <section className="hero capa" aria-labelledby="hero-t" data-esconde-fixo>
      <p className="capa__topo contentor" aria-hidden="true">
        <span>{t.rotulo}</span>
        <span>Golden Club 2024 – 2026</span>
      </p>
      <h1 id="hero-t" className="capa__nome">
        <span className="capa__n1">{nome}</span> <span className="capa__n2">{apelido}</span>
        <span className="so-leitor">, {t.l2}</span>
      </h1>
      <div className="capa__foto">
        <Foto nome="hero-recorte" alt={fotos.hero.alt} sizes="(min-width: 900px) 92vw, 170vw" prioridade />
      </div>
      <div className="contentor capa__base">
        <div className="capa__lema">
          <p className="capa__frase" aria-hidden="true">{t.l2}</p>
          <span className="capa__risco" aria-hidden="true" />
        </div>
        <div className="capa__acoes">
          <a className="btn" href={ancora} data-cta="hero-avaliar">
            {t.cta} <span aria-hidden="true">→</span>
          </a>
          <a className="link hero__ver" href={r.imoveis}>
            {t.ver(aVenda.length)}
          </a>
        </div>
      </div>
    </section>
  );
}
