import { Moldura } from '@/components/moldura';
import { Topo } from './topo';
import { FaixaCta } from './faixa-cta';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { tp } from '@/content/paginas';
import { agencia, pessoa } from '@/content/site';

/**
 * Política de privacidade fiel ao que o site faz: formulário que abre o WhatsApp e manda uma cópia para /api/lead,
 * toques em WhatsApp e Ligar registados em /api/evento, origem da visita (30 dias) e preferência de movimento no
 * próprio browser, nenhum cookie e nenhuma análise de terceiros.
 * Quando entrar o código de rastreio do CRM (só depois do contrato), este texto muda no mesmo commit.
 */
export function PaginaPrivacidade({ lang }: { lang: Lang }) {
  const t = tp(lang).privacidade;
  const d = dicionarios[lang];
  const r = rotas[lang];
  const pt = lang === 'pt';
  const blocos: [string, string][] = pt
    ? [
        ['Quem trata os seus dados', `${pessoa.nome}, consultor imobiliário da ${agencia.nome} (${agencia.empresa}, AMI ${agencia.ami}). Contacto: ${pessoa.email}.`],
        ['Que dados recolho', 'Só o que escreve no formulário de avaliação: o tipo e a zona do imóvel, o momento da venda, o seu nome, o seu telemóvel e a nota opcional.'],
        ['Para quê', 'Para responder ao seu pedido e marcar a avaliação ou a visita. Não envio publicidade sem o seu pedido.'],
        ['Por onde seguem', 'O pedido segue pelo WhatsApp, a partir do seu telemóvel, para o meu número, e uma cópia fica no meu registo de contactos para lhe responder. O WhatsApp é um serviço da Meta, com a política de privacidade dele.'],
        ['O que fica no seu browser', 'O site guarda no seu próprio browser, durante 30 dias, a origem da visita (por exemplo, o anúncio ou a publicação de onde veio) e a sua escolha de reduzir o movimento. Quando toca em WhatsApp ou em Ligar, regista esse toque com a origem, para eu saber que canal funciona. Não usa cookies nem ferramentas de análise de terceiros.'],
        ['Durante quanto tempo', 'Enquanto o seu pedido estiver em curso e, depois, apenas o tempo exigido por lei.'],
        ['Os seus direitos', `Pode pedir acesso, correção ou apagamento dos seus dados, ou opor-se ao tratamento, pelo email ${pessoa.email}. Pode também apresentar queixa à CNPD (cnpd.pt).`],
      ]
    : [
        ['Who handles your data', `${pessoa.nome}, real estate consultant at ${agencia.nome} (${agencia.empresa}, AMI licence ${agencia.ami}). Contact: ${pessoa.email}.`],
        ['What I collect', 'Only what you type in the valuation form: the type and area of the property, your timing, your name, your phone number and the optional note.'],
        ['Why', 'To answer your request and book the valuation or viewing. I do not send advertising you did not ask for.'],
        ['How it travels', 'Your request goes through WhatsApp, from your phone, to my number, and a copy is kept in my contact records so I can reply. WhatsApp is a Meta service with its own privacy policy.'],
        ['What stays in your browser', 'The site stores in your own browser, for 30 days, where your visit came from (for example the ad or post) and your reduced motion choice. When you tap WhatsApp or Call, it records that tap with the source, so I know which channel works. It uses no cookies and no third party analytics.'],
        ['How long', 'While your request is open and, after that, only for the time the law requires.'],
        ['Your rights', `You can ask to access, correct or delete your data, or object to its use, at ${pessoa.email}. You can also complain to the Portuguese data authority, CNPD (cnpd.pt).`],
      ];
  return (
    <Moldura lang={lang} alternativa={pt ? rotas.en.privacidade : rotas.pt.privacidade}>
      <Topo migalhas={[{ nome: d.nav.inicio, href: r.home }, { nome: t.migalha }]} titulo={t.titulo} lead={pt ? 'Atualizada a 29 de novembro de 2026.' : 'Updated on 29 November 2026.'} />
      <section className="pagina-bloco">
        <div className="contentor texto-legal">
          {blocos.map(([h, p]) => (
            <section key={h}>
              <h2 className="t3">{h}</h2>
              <p>{p}</p>
            </section>
          ))}
        </div>
      </section>
      <FaixaCta lang={lang} onde="privacidade" />
    </Moldura>
  );
}
