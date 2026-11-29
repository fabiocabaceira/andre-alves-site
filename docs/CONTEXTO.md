# André Alves · site (contexto para quem pega no projeto)

Consultor RE/MAX (hoje RE/MAX Inn, Leiria; vai mudar para a RE/MAX nova de Porto de Mós). Instagram
@andre_alves_remax, 916 848 943, af.alves@remax.pt. Cliente Imogrow: pack Completo (ver «Por confirmar»).
A pesquisa toda, com fontes, está em `research/DOSSIER.md` (fora do git ficam as fotos originais e a grelha de 22 MB).

## O que é o site

Cópia melhorada do site do Tomás Marques (molde em `_molde-tomas-marques/`, fora do git), nas cores RE/MAX:
azul #003DA5, vermelho #DC1C2E, azul-noite #071A45. Bodoni Moda nos títulos, Hanken Grotesk no texto.
Next 16 + TypeScript + Tailwind v4, `output: export` (HTML estático servido pela VPS).

Home pela ordem do género (skill realtor-landing): hero com a foto dele à porta da agência · quem sou (recorte,
três números que contam com o scroll, escada dos prémios) · redes (6 reels) · **cena VENDIDO** (o slogan dele de
2023, «Troque o vende por VENDIDO!», e a fita vermelha dos outdoors: a casa desenha-se, a mira da câmara fecha-se,
a fita atravessa; presa ao scroll, a única cena presa da página) · avaliação em 3 passos · imóveis (montra como a
da agência + mapa desenhado com as estradas a sair de Turquel).

Páginas: /imoveis (filtro), /imoveis/<slug> (ficha), /vender, /sobre, /simuladores (crédito, IMT, mais-valias),
/zonas/<zona> (7 zonas, SEO local), /privacidade, 404. Em inglês: /en, /en/properties, /en/sell, /en/about,
/en/privacy.

## CTA e origem das leads

- Fixo no fundo do ecrã (telemóvel) ou canto (computador): WhatsApp + «Avaliar a minha casa»; na ficha, Ligar +
  Marcar visita. Esconde-se quando o formulário está à vista.
- Cada CTA tem `data-cta`. Uma visita com `?o=REF` (ou utm) guarda o código 30 dias.
- WhatsApp: «(Ref REF, via <cta>)» no fim do texto. Toques em WhatsApp e Ligar → `POST /api/evento`.
  Formulário → `POST /api/lead` (JSON com nome, telemóvel, respostas, ref, cta) + abre o WhatsApp.
- **Na VPS falta encaminhar `/api/lead` e `/api/evento` para o CRM.** Isto e o código de rastreio do CRM entram só
  depois do contrato assinado (regra da casa). Até lá os POST dão 404 sem efeito; o pedido chega na mesma pelo WhatsApp.

## Fotografias (trocar = uma linha)

`src/content/site.ts` → `fotos`. Trocar a do hero: `fotos.hero.foto = '<nome>'` (nomes em `src/content/fotos.json`,
gerados por `npm run fotos` a partir de `research/fotos/originais`). Vídeo do hero: `fotos.heroVideo = '/video/hero.mp4'`.
`andre-estudio` ainda tem a frase da arte do Instagram no topo: não usar até chegar o original da sessão.

## Factos (todos com fonte em `src/content/site.ts`)

Prémios 2022 a 2026, Golden Club 2024 a 2026, 1 188 000 € em 30 dias e 9 vendidos em 31 dias (agosto de 2025),
7 primeiros lugares do Grupo INN, 4 testemunhos do Instagram, localidades das zonas tiradas das legendas dele.
Os imóveis são **três exemplos desenhados** (`exemplo: true`, ilustrações em código), com aviso na ficha e fora do
mapa do site. Nada de fotos de casas reais.

## Por confirmar (pedir ao André) · tudo marcado no código

1. AMI no rodapé: 9204 (remax.pt) ou 15460 (artes). Hoje diz «AMI a confirmar».
2. Loja nova de Porto de Mós: nome, morada, AMI, data. Trocar `agencia` em `site.ts`.
3. Carteira real (19 imóveis no remax.pt) e o painel de imóveis (o do Marques tem servidor; aqui é a fase 2).
4. Autorização dos 4 testemunhos e dos números que quer à vista.
5. Se quer mesmo a versão inglesa (não há prova pública de clientes estrangeiros).
6. Logótipo pessoal: o AA é provisório (feito em código).
7. Vídeo do hero (horizontal, 7 a 8 s, sem texto) e os .mp4 dos reels.
8. Tabelas do IMT de 2026 (o simulador usa as de 2025, dito no aviso). Euribor 2,31 % + spread 1,2 % são os
   valores por defeito do kit, não uma cotação de hoje.
9. Facebook e YouTube (não encontrados).
10. Grafia Neuza/Neusa (não aparece no site).
11. Preço: a reunião de 17/11 fala no pack Completo de 120 €/mês; a proposta IG-2026-002 diz 450 € + 100 €/mês.

## Publicar (só depois do «publica» do Tomás)

`NOINDEX=0 SITE_URL=https://<domínio> npm run build`, `npm run og` se mudarem os cartões (e subir `OG_VERSAO`),
copiar `out/` para a VPS atrás do caddy_proxy, encaminhar `/api/*` para o CRM, confirmar o og:image com curl.
