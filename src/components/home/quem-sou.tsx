import { Foto } from '@/components/foto';
import { IconeWhatsApp } from '@/components/icones';
import { Contador } from './contador';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { fotos, marcasPremios, numeros, premios, proximoPremio } from '@/content/site';
import { waHref } from '@/lib/origem';

/**
 * Quem sou v3 (29/11/2026). Três andares, como uma página de revista:
 *  1. Texto à esquerda e o retrato dele à direita (fato azul, recorte limpo, sem auréola) a desvanecer no papel,
 *     com uma mancha vermelha suave por trás (a cor da marca sem a aplicar «a seco»).
 *  2. Os números numa régua: data pequena, número grande, o que quer dizer. No telemóvel, linhas iguais (sem colunas tortas).
 *  3. A escada dos prémios com os símbolos verdadeiros da RE/MAX, ano a ano, a subir.
 */
export function QuemSou({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const marca = (nome: string) => marcasPremios[nome];
  return (
    <section className="quem" id="quem-sou" aria-labelledby="quem-t">
      <div className="contentor quem__grelha">
        <div className="quem__texto">
          <p className="rotulo">
            <span className="riscos"><i /></span>
            {t.sobre.rotulo}
          </p>
          <h2 id="quem-t" className="quem__titulo">
            {lang === 'pt' ? (
              <>Chamo-me <em>André Alves.</em></>
            ) : (
              <>My name is <em>André Alves.</em></>
            )}
          </h2>
          <p className="lead quem__lead">{t.sobre.texto}</p>
          <div className="quem__acoes">
            <a className="btn btn--linha" href={waHref(t.wa.geral)} target="_blank" rel="noopener" data-cta="sobre-whatsapp">
              <IconeWhatsApp className="wa-ico" /> {t.sobre.cta}
            </a>
            <a className="link" href={r.sobre}>
              {t.sobre.historia}
            </a>
          </div>
        </div>
        <figure className="quem__retrato">
          <span className="quem__aura" aria-hidden="true" />
          {/* v6 (30/11): o anel passa POR TRÁS dele. A máscara do anel é o próprio recorte em modo «exclude»: onde há
              corpo (casaco, ombros, cabeça) o anel não se desenha, por isso a cabeça parece sair do círculo. */}
          <span
            className="quem__anel"
            aria-hidden="true"
            style={{ '--recorte': `image-set(url(/fotos/${fotos.recorte.foto}-640.avif) type('image/avif'), url(/fotos/${fotos.recorte.foto}-640.webp) type('image/webp'))` } as React.CSSProperties}
          />
          <Foto nome={fotos.recorte.foto} alt={fotos.recorte.alt} sizes="(min-width: 900px) 520px, 92vw" />
        </figure>
      </div>

      <div className="contentor premios prova" id="premios">
        <div className="premios__cabeca">
          <h3 className="t2">{t.sobre.escadaTitulo}</h3>
          <p className="pequeno">{t.sobre.premiosNota}</p>
        </div>
        <h3 className="so-leitor">{t.sobre.numerosRotulo}</h3>
        <ul className="numeros">
          {numeros.map((n) => (
            <li key={n.pt} className="numero">
              <span className="numero__quando">{n.quando[lang]}</span>
              <strong className="numero__valor">
                {n.formato === 'euro' && lang === 'en' && <small>€</small>}
                <Contador valor={n.valor} formato="int" lang={lang} />
                {n.formato === 'euro' && lang === 'pt' && <small> €</small>}
              </strong>
              <span className="numero__rotulo">{lang === 'pt' ? n.pt : n.en}</span>
            </li>
          ))}
        </ul>
        <ol className="premios__escada" data-esconde-fixo-pc="">
          {premios.map((p, i) => (
            <li key={p.ano} className={`premio${p.nomes.includes('Golden Club') ? ' premio--golden' : ''}`} style={{ '--d': premios.length - i } as React.CSSProperties}>
              <span className="premio__marcas" aria-hidden="true">
                {p.nomes.map((n) => (
                  <img key={n} src={`/premios/${marca(n).icone}.svg`} alt="" width={120} height={75} loading="lazy" decoding="async" data-icone={marca(n).icone} />
                ))}
              </span>
              <span className="premio__ano">{p.ano}</span>
              <ul className="premio__nomes">
                {p.nomes.map((n) => (
                  <li key={n}>
                    <img className="premio__icone" src={`/premios/${marca(n).icone}.svg`} alt="" width={120} height={75} loading="lazy" decoding="async" data-icone={marca(n).icone} />
                    <b>{n}</b>
                    <span>{marca(n).patamar[lang]}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="premio premio--proximo" style={{ '--d': 0 } as React.CSSProperties}>
            <span className="premio__marcas" aria-hidden="true">
              <img src={`/premios/${marca(proximoPremio).icone}.svg`} alt="" width={120} height={75} loading="lazy" decoding="async" data-icone="gold" />
            </span>
            <span className="premio__ano">{proximoPremio}</span>
            <ul className="premio__nomes">
              <li>
                <img className="premio__icone" src={`/premios/${marca(proximoPremio).icone}.svg`} alt="" width={120} height={75} loading="lazy" decoding="async" data-icone="gold" />
                <b>{t.sobre.proximo}</b>
                <span>{marca(proximoPremio).patamar[lang]}</span>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
