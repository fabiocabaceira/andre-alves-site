import { Marca } from '@/components/marca';
import { FormAvaliacao } from './form-avaliacao';
import { Ondas } from '@/components/fundo/ondas';
import { dicionarios, type Lang } from '@/content/i18n';

/** Faixa azul RE/MAX com o AA dentro de um anel que roda devagar (ambiente) e o cartão branco por cima. */
export function Avaliar({ lang, titulo = 'h2' }: { lang: Lang; titulo?: 'h1' | 'h2' }) {
  const t = dicionarios[lang].form;
  const T = titulo;
  return (
    <section className="avaliar" id="avaliar" aria-labelledby="avaliar-t">
      <Ondas />
      <div className="avaliar__faixa">
        <div className="contentor avaliar__cabeca">
          <Selo texto={t.anel} />
          <div>
            <T id="avaliar-t" className={titulo === 'h1' ? 't1' : 't2'}>{t.titulo}</T>
            <p className="lead">{t.sub}</p>
          </div>
        </div>
      </div>
      <div className="contentor">
        <div className="avaliar__cartao" data-esconde-fixo>
          <FormAvaliacao lang={lang} />
        </div>
      </div>
    </section>
  );
}

function Selo({ texto }: { texto: string }) {
  return (
    <div className="selo" aria-hidden="true">
      <svg viewBox="0 0 132 132">
        <defs>
          <path id="anel-caminho" d="M66 66 m-52 0 a52 52 0 1 1 104 0 a52 52 0 1 1 -104 0" />
        </defs>
        <circle cx="66" cy="66" r="64" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="1" />
        <g className="selo__anel">
          <text>
            <textPath href="#anel-caminho" textLength="320">{texto}</textPath>
          </text>
        </g>
      </svg>
      <div className="selo__aa">
        <Marca claro />
      </div>
    </div>
  );
}
