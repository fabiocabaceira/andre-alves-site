import { ReelsCarrossel } from './reels-carrossel';
import { dicionarios, type Lang } from '@/content/i18n';
import { pessoa, reels } from '@/content/site';

/**
 * Redes, como no site do Tomás Marques: título, uma frase, o carrossel logo a seguir e o link para o Instagram.
 * Os oito reels são dele: os vídeos de casas mais vistos no Instagram, com os originais que ele mandou, em public/reels.
 */
export function Redes({ lang }: { lang: Lang }) {
  const t = dicionarios[lang].redes;
  return (
    <section className="redes" id="redes" aria-labelledby="redes-t">
      <div className="contentor">
        <div className="redes__cabeca">
          <p className="rotulo">
            <span className="riscos"><i /></span>
            {pessoa.instagramUser}
          </p>
          <h2 id="redes-t" className="t2">{t.titulo}</h2>
          <p className="lead redes__lead">{t.linha}</p>
        </div>
      </div>
      <div className="redes__carrossel">
        <ReelsCarrossel
          reels={reels.map((r) => ({ id: r.id, titulo: lang === 'pt' ? r.pt : r.en }))}
          startIndex={0}
          ownerName={pessoa.nome}
          t={t.carrossel}
        />
      </div>
      <div className="contentor redes__pe">
        <a className="link" href={pessoa.instagram} target="_blank" rel="noopener">
          {t.seguir} {pessoa.instagramUser}
        </a>
      </div>
    </section>
  );
}
