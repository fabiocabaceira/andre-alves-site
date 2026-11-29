import { Foto } from '@/components/foto';
import { IconeInstagram, IconePlay } from '@/components/icones';
import { dicionarios, type Lang } from '@/content/i18n';
import { pessoa, reels } from '@/content/site';

/**
 * Redes: seis reels verdadeiros dele numa fila desencontrada (no telemóvel, tira que se arrasta).
 * Hoje com as capas da grelha e link para o Instagram; quando chegarem os .mp4, o do centro toca sozinho sem som.
 */
export function Redes({ lang }: { lang: Lang }) {
  const t = dicionarios[lang].redes;
  return (
    <section className="redes" id="redes" aria-labelledby="redes-t">
      <div className="contentor">
        <div className="redes__cabeca">
          <div>
            <h2 id="redes-t" className="t2">{t.titulo}</h2>
            <p className="lead" style={{ marginTop: 12 }}>
              {lang === 'pt' ? 'Mais de ' : 'Over '}
              <strong>8 700</strong> {t.linha}
            </p>
          </div>
          <a className="btn btn--linha" href={pessoa.instagram} target="_blank" rel="noopener">
            <IconeInstagram /> {t.seguir}
          </a>
        </div>
        <ul className="reels">
          {reels.map((r) => (
            <li className="reel" key={r.id}>
              <a href={`https://www.instagram.com/reel/${r.id}/`} target="_blank" rel="noopener">
                <span className="reel__capa">
                  <Foto nome={r.capa} alt={lang === 'pt' ? r.pt : r.en} sizes="(min-width: 900px) 200px, 62vw" />
                  <span className="reel__play"><IconePlay /></span>
                </span>
                <span className="reel__titulo">{lang === 'pt' ? r.pt : r.en}</span>
                <span className="reel__onde">{t.ver}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
