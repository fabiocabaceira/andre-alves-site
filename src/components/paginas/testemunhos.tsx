import { testemunhos } from '@/content/site';

/** Testemunhos que ele publicou no Instagram (aspas grandes, como as artes «Feedback» dele). Falta a autorização. */
export function Testemunhos({ titulo }: { titulo: string }) {
  return (
    <section className="testemunhos" aria-labelledby="testemunhos-t">
      <div className="contentor">
        <h2 id="testemunhos-t" className="t2">{titulo}</h2>
        <ul className="testemunhos__lista">
          {testemunhos.map((t) => (
            <li key={t.nome}>
              <blockquote>
                <p>{t.texto}</p>
              </blockquote>
              <span className="testemunhos__quem">{t.nome}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
