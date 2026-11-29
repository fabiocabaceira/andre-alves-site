import { Foto } from '@/components/foto';
import { IconeWhatsApp } from '@/components/icones';
import { Contador } from './contador';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos, numeros, premios, proximoPremio } from '@/content/site';
import { waHref } from '@/lib/origem';

/** Quem sou: o recorte dele no azul-noite das artes do Instagram, três números verdadeiros e a escada dos prémios. */
export function QuemSou({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  return (
    <section className="quem" id="quem-sou" aria-labelledby="quem-t">
      <div className="contentor quem__grelha">
        <div className="quem__titulo">
          <h2 id="quem-t" className="t2">
            {lang === 'pt' ? (
              <>Chamo-me <em>André Alves.</em></>
            ) : (
              <>My name is <em>André Alves.</em></>
            )}
          </h2>
          <p className="lead">{t.sobre.texto}</p>
        </div>
        <div className="quem__recorte">
          <Foto nome={fotos.recorte.foto} alt={fotos.recorte.alt} sizes="(min-width: 900px) 470px, 86vw" />
        </div>
        <div className="quem__dados">
          <ul className="numeros">
            {numeros.map((n) => (
              <li key={n.pt}>
                <strong>
                  <Contador valor={n.valor} formato={n.formato} lang={lang} />
                </strong>
                <span>
                  {lang === 'pt' ? n.pt : n.en}
                  <small>{n.quando[lang]}</small>
                </span>
              </li>
            ))}
          </ul>
          <div className="quem__acoes">
            <a className="btn btn--branco" href={waHref(t.wa.geral)} target="_blank" rel="noopener" data-cta="sobre-whatsapp">
              <IconeWhatsApp className="wa-ico" /> {t.sobre.cta}
            </a>
            <a className="link" href={r.sobre}>
              {t.sobre.historia}
            </a>
          </div>
        </div>
      </div>

      <div className="contentor escada">
        <h3 className="t3 escada__titulo">{t.sobre.escadaTitulo}</h3>
        <ol className="escada__lista">
          {premios.map((p, i) => (
            <li
              key={p.ano}
              className={`degrau${p.nomes.includes('Golden Club') ? ' degrau--golden' : ''}`}
              style={{ '--f': (0.24 + i * 0.15).toFixed(2), '--fim': `${26 + i * 5}%` } as React.CSSProperties}
            >
              <span className="degrau__ano">{p.ano}</span>
              <span className="degrau__nomes">{p.nomes.join(' · ')}</span>
              <span className="degrau__barra" aria-hidden="true" />
            </li>
          ))}
          <li className="degrau degrau--proximo" style={{ '--f': '1', '--fim': '52%' } as React.CSSProperties}>
            <span className="degrau__ano">{proximoPremio}</span>
            <span className="degrau__nomes">{t.sobre.proximo}</span>
            <span className="degrau__barra" aria-hidden="true" />
          </li>
        </ol>
      </div>
    </section>
  );
}
