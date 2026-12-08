import { Marca } from './marca';
import { IconeInstagram, IconeTikTok, IconeWhatsApp } from './icones';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { agencia, pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';
import { InterruptorMovimento } from './interruptor-movimento';

/**
 * Rodapé v3 (29/11/2026, «mais pequeno e só com o que importa»): quem é, contactos escritos, redes, e uma linha legal
 * (agência e AMI, privacidade, livro de reclamações). É o fim da página e tira a pílula fixa da frente.
 */
export function Rodape({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const ano = 2026;
  return (
    <footer className="rodape" data-esconde-fixo>
      <div className="contentor">
        <div className="rodape__topo">
          <a href={r.home} className="rodape__quem">
            <Marca claro />
            <span>
              <strong>{pessoa.nome}</strong>
              <span>{t.rodape.linha} · {agencia.nome}</span>
            </span>
          </a>
          <div className="rodape__contactos">
            <a href={`tel:${pessoa.telefoneE164}`} data-cta="rodape-ligar">{pessoa.telefone}</a>
            <a href={`mailto:${pessoa.email}`} data-cta="rodape-email">{pessoa.email}</a>
          </div>
          <div className="rodape__redes">
            <a href={waHref(t.wa.geral)} target="_blank" rel="noopener" aria-label="WhatsApp" data-cta="rodape-whatsapp"><IconeWhatsApp /></a>
            <a href={pessoa.instagram} target="_blank" rel="noopener" aria-label="Instagram"><IconeInstagram /></a>
            <a href={pessoa.tiktok} target="_blank" rel="noopener" aria-label="TikTok"><IconeTikTok /></a>
          </div>
        </div>
        <div className="rodape__base">
          <span className="rodape__legal">
            {agencia.nome} · {agencia.empresa} · {t.rodape.ami} {agencia.ami} · © {ano}
          </span>
          <a href={r.privacidade}>{t.rodape.privacidade}</a>
          <InterruptorMovimento lang={lang} />
          {/* TODO(André): ligar à página da entidade no livro de reclamações, quando houver o endereço dela. */}
          <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener">{t.rodape.livro}</a>
          <a href={`https://imogrow.pt/?utm_source=andrealves&utm_medium=assinatura&utm_campaign=site-feito-pela-imogrow`} target="_blank" rel="noopener">
            {t.rodape.feito}
          </a>
        </div>
      </div>
    </footer>
  );
}
