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

## v2 (29/11/2026, críticas do Tomás à v1)

- **Hero:** foto de estúdio (fato escuro, sofá branco, IG `Dcn2JcmiAQ5`), frase da arte tirada à mão
  (`research/ferramentas/limpar-hero.ts`). Computador: texto no papel, foto à direita a fundir-se. Telemóvel: título no
  papel, foto por baixo de margem a margem; o «Avaliar» vive na barra fixa (nunca dois botões iguais no ecrã).
- **Navbar:** barra limpa como a do Tomás Marques (transparente na home até descer), «Avaliar casa» com ar à volta.
- **Reels:** o componente do Tomás Marques copiado (`components/home/reels-carrossel.tsx`), com os 6 reels dele em mp4
  (yt-dlp das páginas públicas, 540 px, máx. 30 s) em `public/reels`. Som: mudo, um toque liga.
- **Cena VENDIDO:** quadro de letras que viram com o scroll (vazio, VENDE, VENDIDO a vermelho). Substitui a casa desenhada.
- **Imóveis REAIS:** `node scripts/importar-remax.ts` lê as fichas públicas do remax.pt por referência (123532000-N),
  sem tocar em /api (proibido no robots), 2 s entre pedidos. 19 à venda + 2 vendidos a 29/11. Dados em
  `src/content/imoveis.json`, fotos em `public/imoveis/<ref>/`. Títulos limpos de traços e barras (regra da casa).
- **Onde vendo:** mapa sem moldura (costa, serra, estradas e um ponto por imóvel real) + índice das zonas com contagens.
- **Cor:** papel quente de base; azul profundo só no capítulo de vender (cena + avaliação) e no rodapé; vermelho só onde
  algo se vende. Gesto: três riscos finos (vermelho, branco, azul) dos gomos do balão, como marcador.
- **Testes:** `scripts/trava.ts` em todos os scripts que abrem páginas; no site, com `navigator.webdriver`, mailto/tel/
  WhatsApp nunca saem para o sistema. A `porta-conversao` do kit clica em tel: e envia formulários: não correr sem rever.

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
Os imóveis são a carteira real do remax.pt (ver v2).

## Por confirmar (pedir ao André) · tudo marcado no código

1. AMI no rodapé: 9204 (remax.pt) ou 15460 (artes). Hoje diz «AMI a confirmar».
2. Loja nova de Porto de Mós: nome, morada, AMI, data. Trocar `agencia` em `site.ts`.
3. Painel de imóveis (fase 2). Hoje a carteira atualiza-se com `node scripts/importar-remax.ts` e um build.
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

## v3 (29/11/2026, críticas das 5h)

- Hero: a mesma foto (025). O degradé para a secção seguinte é mais suave: o papel é o mesmo em todas as secções claras e a foto desvanece por máscara. No telemóvel a ordem é título, foto e botões, todos no fluxo, por isso «Ver as 19 casas» já não fica cortado.
- Área segura: `viewport-fit=cover` e as variáveis `--sa-*`. A navbar, o menu, o botão fixo e o rodapé respeitam a Dynamic Island e a barra de casa.
- Quem sou: nova foto recortada (post DMSVKq1CAXG, fato azul com pin RE/MAX), sem auréola, verificada a 300%. Os números estão numa régua elegante. A escada de prémios usa os símbolos verdadeiros vetorizados dos posts dele. O Balão de Prata e o Gold foram desenhados por nós (`oficial:false`).
- Cena VENDIDO: motion graphics de tipografia presos ao scroll sem prender a página. VENDE é riscado e passa a VENDIDO, com traço e selo.
- Formulário compacto: chips em grelha e a nota escondida em «+».
- Landing sem lista de imóveis: só o número grande e os botões para /imoveis/. Os cartões novos estão na página de imóveis.
- Rodapé curto e botão fixo discreto em pílula, escondido no hero, no formulário e no rodapé.
- Capturas: `node scripts/capturas-v3.ts <pasta> / /imoveis/ [--ecras]`, com área segura simulada.

## v4 (29/11/2026)
- Sobre mim: três blocos e o fecho. Topo com o André e as letras RE/MAX recortados juntos (Apple Vision para o André, letras traçadas à mão em `research/ferramentas/recorte-letras-remax.py`, limpo com `refinar-recorte.py`), base cortada no limite de baixo da secção. Prémios e primeiros lugares do Grupo INN juntos num bloco. Terra e Instagram. Faixa de CTA.
- Manchas: todas as camadas morrem antes das bordas (cena, avaliação, rodapé incluídos); o azul da avaliação dissolve-se no papel por baixo do cartão.
- Mapa v3: Portugal continental real (Natural Earth 1:10M, `research/ferramentas/gerar-mapa-portugal.ts` gera `src/content/mapa-portugal.ts`) com a caixa Oeste e Leiria e o pormenor com as sete zonas legendadas. Sem leque de linhas nem pontos sem nome.
- /imoveis: as zonas são etiquetas finas com o número de casas (régua de duas colunas no telemóvel).
- Home: título do hero em duas linhas e mais abaixo; mais espaço até ao «quem sou».
- v5 telemóvel (29/11): foto e botões do hero 32 px mais abaixo; prémios numa tabela fina (ano, ícone, prémio e patamar numa linha); zonas da home em régua de duas colunas e mapa mais baixo; cena VENDIDO num ecrã. Home a 390: 7834 px antes, 6751 px depois (`node scripts/medir-alturas.ts 390`).

## v6 (30/11/2026, prints 14 a 21 do Tomás)
- Hero (computador): o bloco do título fica centrado na altura útil com margem em baixo e o título encolhe com a altura (svh). Cabe no primeiro ecrã de 1280x720 a 1920x1080 (medido). Telemóvel sem mudanças.
- Quem sou: o anel passa por trás dele (camada `.quem__anel` com máscara «exclude» feita do próprio PNG do recorte). Fundo azul muito pálido (`--palido`) com entrada e saída em degradé.
- Sobre mim: saiu o recorte das letras RE/MAX. Topo com a foto real dele com o troféu na gala Golden Club 2026 (IG `Ddn6diYiHCV`), inteira, a fundir-se no azul-noite. «Primeiros lugares» com a foto do troféu (IG `DWU2mTjjOeJ`). O outdoor de Turquel é só o painel endireitado (`research/ferramentas/endireitar-outdoor.py`, IG `DSpaNFXgpII`), com cantos redondos, sombra funda e inclinação 3D leve.
- /imoveis no molde do Tomás Marques: título curto, uma linha, pílulas com contagem (Todos, Moradias, Apartamentos, Terrenos, Comércio, Vendidos) e zona, cartões grandes com setas para as fotos (`components/imoveis/carteira.tsx`). Ordem por destaque em `src/content/imoveis.ts` (`porDestaque`): habitação, terrenos, comércio, vendidos no fim; dentro de cada grupo, preço em milhares + 4 por foto (até 30) + 0,5 por m² (até 300; terreno 0,02 por m² até 10 000) + 50 se moradia.
- Onde vendo (home e /imoveis): `components/imoveis/onde-vendo.tsx`. Um mapa só (Portugal em inserção no canto) e um índice de livro com pontilhado, sem pílulas.
- Home «Casas à venda»: leque de 3 fotos das melhores casas (mesmo critério), só com a zona, todas para /imoveis.
- Cena VENDIDO no computador cabe num ecrã: 989 para 669 px a 1440x900, 989 para 743 px a 1920x1080; telemóvel igual (791 px).
- Ritmo de fundos: papel, `--palido` #edf1f8, `--rosa` #f8ede9, azul-noite e o azul RE/MAX da faixa. Passagens por degradé; nas páginas internas cada secção começa na cor da anterior (maré de 72 px em `paginas.css`).

## v7 (30/11/2026)

- **Onde vendo** (terceira recusa do mapa): agora é uma linha de percurso, como uma linha de metro, da Nazaré a Leiria,
  com as sete zonas por ordem geográfica (Nazaré, Alcobaça, Turquel, Benedita, Porto de Mós, Batalha, Leiria). Nome e
  casas à venda em número grande; Turquel a vermelho com «onde nasci»; zona sem casas fica esbatida; Portugal pequeno
  como selo no início. Cada paragem abre `/imoveis/?zona=<slug>` já filtrado (carteira.tsx lê o parâmetro). A linha
  desenha-se com o scroll (view timeline, sem prender); com movimento reduzido fica parada e desenhada. Telemóvel: linha
  vertical à esquerda. Componente `src/components/imoveis/onde-vendo.tsx`; o `Mapa` só fica nas páginas de zona.
- **Fotos e ordem escolhidas à mão** em `src/content/fotos-escolhidas.ts`: `LEQUE` (as 3 casas e a foto de cada uma no
  leque da home), `CAPAS` (capa trocada quando a do anúncio é fraca) e `ORDEM_LUXO` (a ordem de /imoveis, da mais
  luxuosa para a menos; manda sobre o critério automático, que só serve para casas novas; vendidas no fim). Duas das
  fotos do leque são imagens 3D do projeto que vêm no próprio anúncio e o cartão diz «Imagem do projeto».
- **Escada dos prémios** no computador com cerca de metade da altura (516 para 297 px a 1440): ano e ícones na mesma
  linha, prémios em linhas curtas, subida de 14 px por degrau. Telemóvel igual.

## v8 «cores» (02/12/2026, ramo `v8-cores`; a branca fica na tag `v7-branco`)

- **Pedido:** «está muito branco, o fundo podia ter mais cor». Ritmo de fundos na home, nunca duas secções seguidas com
  o mesmo fundo: hero em pedra clara (`--papel` #f5f1ea) · quem sou em azul-cinza (`--palido` #e1e8f1) · reels em areia
  (`--rosa` #eee5d8) · cena VENDIDO e avaliação em azul-noite · casas à venda em azul RE/MAX claro (`--azul-claro`
  #d7e2f3, também por baixo do cartão da avaliação) · onde vendo em areia · rodapé azul-noite. Passagens curtas
  (70 a 170 px) só nas costuras. As páginas internas herdam os mesmos tokens.
- **Linhas:** `--linha` passou a rgba(11,21,48,.15) para se ver em qualquer fundo; sublinhado dos campos a .3.
- **Contraste AA:** texto pequeno a vermelho usa `--vermelho-2` (#b8111f, 5,1:1 no azul claro); «onde nasci» e o preço
  dos vendidos mudaram. O #dc1c2e fica só em letra grande e em fundos.
- **Barra de cima (bug visto pelo Tomás):** o estado transparente era do React; num telemóvel lento a barra ficava
  transparente a descer e o texto passava por baixo. Agora o script do `<head>` (`arranque.tsx`) põe `html.rolou` a
  partir de 24 px, antes do React, e a barra rolada é pedra a 97 % com desfoque e sombra. Sem JS fica sempre sólida.
- **Prévia para comparar:** `scripts/publicar-previa-cores.sh` (repo `tomas476/andre-alves-cores`);
  `scripts/prefixar-previa.mjs` prefixa os caminhos da raiz de um build com BASE_PATH.
- Capturas em `capturas/v8-cores/` (antes em `capturas/v8-antes/`).
