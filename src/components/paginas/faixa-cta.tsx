import { IconeTelefone, IconeWhatsApp } from '@/components/icones';
import { rotas, dicionarios, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';
import { Foto } from '@/components/foto';

/** A faixa de fecho de todas as páginas internas: avaliar, WhatsApp e ligar (CTA no fim, regra da casa). */
export function FaixaCta({ lang, onde, foto }: { lang: Lang; onde: string; foto?: { foto: string; alt: string } }) {
  const t = tp(lang).faixa;
  return (
    <section className={foto ? 'faixa-cta faixa-cta--foto' : 'faixa-cta'} aria-labelledby={`faixa-${onde}`}>
      <div className="contentor faixa-cta__grelha">
        {foto && (
          <figure className="faixa-cta__foto">
            <Foto nome={foto.foto} alt={foto.alt} sizes="(min-width: 900px) 320px, 70vw" />
          </figure>
        )}
        <div>
          <h2 id={`faixa-${onde}`} className="t2">
            {t.titulo} <em>{t.tituloEm}</em>
          </h2>
          <p className="lead">{t.lead}</p>
        </div>
        <div className="faixa-cta__acoes">
          <a className="btn" href={`${rotas[lang].vender}#avaliar`} data-cta={`${onde}-faixa-avaliar`}>{t.avaliar}</a>
          <a className="btn btn--branco" href={waHref(dicionarios[lang].wa.geral)} target="_blank" rel="noopener" data-cta={`${onde}-faixa-whatsapp`}>
            <IconeWhatsApp className="wa-ico" /> {t.whatsapp}
          </a>
          <a className="btn btn--linha-clara" href={`tel:${pessoa.telefoneE164}`} data-cta={`${onde}-faixa-ligar`}>
            <IconeTelefone /> {t.ligar}
          </a>
        </div>
      </div>
    </section>
  );
}
