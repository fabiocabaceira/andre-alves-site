import { Marca } from './marca';
import { BotaoMovimento } from './botao-movimento';
import { IconeEmail, IconeInstagram, IconeTelefone, IconeTikTok, IconeWhatsApp } from './icones';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { agencia, pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';

export function Rodape({ lang }: { lang: Lang }) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const ano = 2026;
  return (
    <footer className="rodape">
      <div className="contentor">
        <div className="rodape__linha1">
          <a href={r.home} className="rodape__quem">
            <Marca claro />
            <span>
              <strong>{pessoa.nome}</strong>
              <span>{t.rodape.linha} · {pessoa.assinatura}</span>
            </span>
          </a>
          <div className="rodape__redes">
            <a href={waHref(t.wa.geral)} target="_blank" rel="noopener" aria-label="WhatsApp" data-cta="rodape-whatsapp"><IconeWhatsApp /></a>
            <a href={`tel:${pessoa.telefoneE164}`} aria-label={`${t.fixo.ligar} ${pessoa.telefone}`} data-cta="rodape-ligar"><IconeTelefone /></a>
            <a href={`mailto:${pessoa.email}`} aria-label={`Email ${pessoa.email}`} data-cta="rodape-email"><IconeEmail /></a>
            <a href={pessoa.instagram} target="_blank" rel="noopener" aria-label="Instagram"><IconeInstagram /></a>
            <a href={pessoa.tiktok} target="_blank" rel="noopener" aria-label="TikTok"><IconeTikTok /></a>
          </div>
        </div>
        <div className="rodape__linha2">
          <span className="rodape__legal">
            {t.rodape.agencia}: {agencia.nome}, {agencia.empresa} {t.rodape.ami} {agencia.ami}. © {ano} {pessoa.nome}.
          </span>
          <a href={r.privacidade}>{t.rodape.privacidade}</a>
          <a href="https://www.livroreclamacoes.pt/" target="_blank" rel="noopener">{t.rodape.livro}</a>
          <BotaoMovimento rotulo={t.rodape.movimento} rotuloOn={t.rodape.movimentoOn} />
          <a href={`https://imogrow.pt/?utm_source=andrealves&utm_medium=assinatura&utm_campaign=site-feito-pela-imogrow`} target="_blank" rel="noopener">
            {t.rodape.feito}
          </a>
        </div>
      </div>
    </footer>
  );
}
