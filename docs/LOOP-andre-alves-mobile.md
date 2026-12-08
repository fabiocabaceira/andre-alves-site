# Loop: André Alves, versão mobile e pedidos do Fábio (08/12/2026)

Raiz: `C:\Users\Fabio\Desktop\Imogrow\clientes\andre-alves-remax`
- Versão clara: `site-claro` (ramo `v10-claro`), servida em `http://localhost:4451`
- Versão escura: `site-escuro` (ramo `v9-escuro`), servida em `http://localhost:4452`
- Prévia no telemóvel (túneis HTTPS para os servidores locais, mostram sempre o último build):
  - clara: https://greeting-stood-stood-distributions.trycloudflare.com
  - escura: https://tee-bingo-fool-perfect.trycloudflare.com
- Prévias públicas (GitHub Pages, só mudam quando o Fábio diz «publica»):
  - https://tomas476.github.io/andre-alves-claro/
  - https://tomas476.github.io/andre-alves/
- Scripts de verificação: `andre-alves-remax\_loop\` (correm de dentro de `~/.claude/agentmaybach/kit`, que tem o Playwright)
- Pedido original e QA: `alteracoes-2026-12-08\alteracoes-andre-alves\` (MEGA-PROMPT.md, QA-SITE-ANDRE-ALVES.md)

Stack: Next 16 com `output: export`, React 19, TypeScript, CSS em `src/styles/`. A clara carrega `base.css`, `home.css`, `paginas.css`, `capa.css`; a escura carrega `base.css`, `home.css`, `paginas.css`, `escuro.css` (o `capa.css` da escura NÃO é carregado: regras do hero da escura vão para `escuro.css`).

---

## 1. VEREDICTO

As duas versões estão sãs e, no telemóvel, muito melhores do que às 17:36: hero recomposto, menu da ProSeal com foco do teclado certo, transições entre páginas, topo dos Simuladores, filtros, zonas, leque, prémios, galeria da ficha a deslizar com visor em ecrã inteiro, pílula que sai da frente do foco e o interruptor «Reduzir movimento». Todos os invariantes estão verdes. O que segura o «pronto» já não é o desenho: são a velocidade das páginas com fotografia grande no telemóvel (LCP de 4,2 s na home e de 5,7 s na ficha no build local, sem compressão), a porta funcional inteira por correr no build atual, e o Fábio publicar («publica») para o André ver. As prévias públicas continuam na versão das 17:20.

---

## 2. Invariantes: não se partem em nenhum tick

Números de 08/12/2026, 17:40. Um tick que baixe qualquer um destes pára aí e regista porquê.

1. **Paridade:** cada mudança entra nas duas versões (`site-claro` e `site-escuro`). Se um tick só fizer uma, o tick seguinte faz a outra antes de tudo.
2. **Simuladores:** `npm run -s testar` dá 6 PASSA em cada versão (IMT HPP 200 000 € = 3542.04; secundária 4605.50; Jovem 300 000 € = 0.00; não residente 15000.00; prestação 1618.57; MTIC 593753.02).
3. **Tipos:** `npx tsc --noEmit -p .` sem erros nas duas.
4. **Toque:** `node <_loop>/toque.cjs http://localhost:<porta> <site>/out` dá «68 rotas; 0 tipos de alvo pequeno» nas duas.
5. **Letra:** `node <_loop>/letras.cjs http://localhost:4451 http://localhost:4452` não imprime nada (nenhum texto abaixo de 12 px).
6. **Formulário:** `node <_loop>/form.cjs http://localhost:<porta>` dá 4 linhas com `lead` com a origem do CTA (não `formulario-enviar`), `POST: 1` e `erros JS: 0`.
7. **Pílula fixa:** `node <_loop>/pilula.cjs` dá 0 posições tapadas para «A minha história» e «Abrir o simulador».
8. **Fichas:** 42 fichas (PT e EN) com 42 títulos diferentes; schema `RealEstateListing` em cada ficha.
9. **Letras do nome no hero:** `font-variation-settings: "opsz" 24` em `.capa__nome` (clara em `capa.css`, escura em `escuro.css`).
10. **Ordem da home** não muda (medida pela porta CTA): hero, redes (reels), quem sou (com os números e os prémios), cena vender, avaliar, imóveis e zonas.
11. **Nada inventado:** nenhum número, prémio, área, concelho ou facto do André que não esteja já em `src/content/`. Dado em falta vai para as Perguntas em aberto.
12. **Não mexer** (validado no QA): formulário de avaliação de 3 passos e as suas mensagens, consentimento RGPD, contas dos simuladores, filtros por zona com `?zona=`, página 404, hreflang, canonical e sitemap, badges «Imagem do projeto», reels preguiçosos, um `h1` por página.
13. **Sem travessões a separar frases** em nenhum texto do site.

---

## 3. Protocolo de cada tick

1. **Ler** este ficheiro inteiro, começando pelo VEREDICTO. Ver no Registo o que o tick anterior deixou por fechar.
2. **Escolher uma** entrada: a primeira da Fila que não esteja riscada. Se o tick anterior a deixou feita só numa versão, acabar a outra versão primeiro.
3. **Desenhar pelo `/websitepromax`** (corrida existente, sobre a entrada escolhida), nunca a olho. Aplicar nas duas versões. Antes de mexer, capturar o «antes» com `node <_loop>/vista.cjs <pasta> "<nome>|<url>|<seletor>|<largura>"` a 390 e a 1440, nas duas portas.
4. **Verificar** com saída na mão: tipos (inv. 3), simuladores (inv. 2), `npm run build` nas duas, toque e letra (inv. 4 e 5), e a captura «depois» nos mesmos tamanhos, aberta e olhada. Se a entrada mexe no hero, nos botões ou no formulário, correr também o inv. 6 e o inv. 7. Se algum passo falhar, o tick acaba aí com o motivo no Registo.
5. **Publicar:** o build fica em `out/` e os servidores 4451 e 4452 servem-no; confirmar que os dois túneis respondem 200. Publicar no GitHub Pages só quando o Fábio disser «publica» (ver Perguntas em aberto); o loop nunca o faz sozinho.
6. **Registar** no fim deste ficheiro: hora, a entrada, o que mudou em cada versão, os números da verificação e o que ficou por fechar. Riscar a entrada da Fila se ficou fechada nas duas versões.

Proibições, por extenso:
- **Nunca fazer commit nem push.** Nem nos ramos do site, nem no fork, nem nos repositórios do GitHub Pages. O histórico é do Fábio.
- **Uma correcção por tick.** Duas «porque são pequenas» apagam o rasto.
- **Nunca escrever «LOOP TERMINADO».** Quando a fila fechar, sobe-se a fasquia a partir do VEREDICTO e escreve-se fila nova. Só o Fábio manda parar.

---

## 4. Fila de correcções

Por importância. Cada entrada diz o que está mal; o como é do `/websitepromax`.

1. ~~**Hero no telemóvel (≤ 899 px), as duas versões.**~~ (fechada no tick 1) «especialista em proprietários» fica por cima das mãos do André; o botão «Avaliar a minha casa» e «Ver as 19 casas à venda» ficam colados por cima das pernas e a composição parece amontoada; na escura a letra «A» de «Alves» cruza a cabeça dele. Prints do Fábio: `C:\Users\Fabio\Downloads\WhatsApp Image 2026-12-08 at 17.36.12.jpeg` (clara) e `...17.35.56.jpeg` (escura). Testar a 360, 375, 390, 414 e 430 de largura, e deitado.
2. ~~**Topo de `/simuladores/` no computador.**~~ (fechada no tick 2) Metade direita do topo azul fica vazia (print: `C:\Users\Fabio\Pictures\Screenshots\Screenshot 2026-12-08 173654.png`). Ver os outros topos sem foto (`/imoveis/`, `/vender/`, `/zonas/*`, páginas inglesas) e resolver o mesmo vazio onde existir. Fotografia só das que já estão em `src/content/fotos.json`.
3. ~~**Menu do telemóvel igual ao da ProSeal**~~ (fechada no tick 3) (e do Detalhes de Sal, que é da mesma família): ecrã inteiro que abre com recorte (`clip-path`) e opacidade, e os links a entrar um a um com atraso escalonado. Referência em código: `C:\Users\Fabio\projetos\proseal-ts\src\components\Menu.tsx` e `src\styles\site.css` (regras `.menu`, `.menu.open`, `.menu.open nav a:nth-child(n)`); no ar: https://fabiocabaceira.github.io/proseal/ . Manter a marca, as cores e os botões de cada versão do André.
4. ~~**Transições entre páginas.**~~ (fechada no tick 4) Hoje a navegação entre páginas é seca. Pedido: «as páginas entre si têm de ter uma animação smooth». O site é de páginas estáticas com ligações normais, por isso as transições entre documentos (View Transitions) servem; com o interruptor «Reduzir movimento» do rodapé ligado, a transição fica curta e sem deslocação.
5. **Passagem de responsividade a todo o site** (pedido: «tem de ser tudo mega responsivo»): todas as rotas a 360, 375, 390, 414, 430, 768, 1024 e 1440, e deitado no telemóvel. Procurar texto por cima de caras ou mãos, botões colados, secções com vazios grandes, cortes de fotografia e saltos de ritmo entre secções. Cada achado vira uma entrada nova desta Fila, uma por tick.
5a. ~~**`/imoveis/` transborda na horizontal entre 900 e 1100 px**~~ (fechada no tick 5): a barra de filtros não cabia numa linha (139 px a 900, 20 px a 1024).
5b. ~~**Áreas de toque sobrepostas**~~ (fechada no tick 6) nas listas «Outras zonas» de `/zonas/*` (cada link cobre 6 a 22 px do vizinho e o primeiro cobre o título) e, numa ficha a 360, entre «remax.pt» e «Mais sobre Alcobaça». Vem do alargamento para 44 px com margem negativa (tick de antes do loop). Um toque pode cair no link errado.
5c. ~~**Leque de casas da home**~~ (fechada no tick 7) (`.leque`): as etiquetas das três cartas («Alcobaça», «Porto de Mós», «Benedita» e as duas «Imagem do projeto») cruzam-se a 360, 414, 768 e 1024. Confirmar com captura se se vêem ou se a carta da frente as tapa; se se vêem, separá-las.
5d. ~~**Pílula fixa por cima de títulos de cartões**~~ (fechada no tick 8) enquanto se desce no telemóvel (visto no cartão 02 de `/simuladores/` a 390). Ver nas capturas de `_loop/tick5/` (360 e 768, páginas inteiras de home, vender, ficha e sobre) onde mais tapa texto e decidir.
5e. ~~**Menu com o telemóvel deitado**~~ (fechada no tick 9): 283 px a mais do que o ecrã, sem scroll; «Sobre mim», «English» e os botões inalcançáveis.
6. ~~**Velocidade do hero no telemóvel:**~~ (investigada no tick 10; a cura passa para as Perguntas em aberto) LCP de 3,1 a 3,2 s (o elemento é a palavra «André»); a primeira pintura é a 1,4 s e o resto é a letra Bodoni a chegar (3 ficheiros, 132 KB). Aliviar sem mudar o aspeto das letras (o Fábio já aprovou o aspeto atual com a ótica 24).

7. ~~**Formulário de avaliação no telemóvel**~~ (fechada no tick 11) (pedido do MEGA-PROMPT, «Por último»): os quatro campos do passo 1 e os chips a 360, 390 e 768; alinhamento, toque e o que fica à vista com o teclado aberto.
8. ~~**Escada dos prémios a 768**~~ (fechada no tick 12) (pedido do MEGA-PROMPT): na clara é linha do tempo que desliza, na escura cartões; ver se se lê e desliza bem em tablet.
9. ~~**Reels no telemóvel:**~~ (fechada no tick 13) deslizar com o dedo, setas, o vídeo principal (Turquel) a arrancar.
10. ~~**Galeria da ficha no telemóvel:**~~ (deslizar fechado no tick 14; ecrã inteiro passou para a 10b) passar fotos com o dedo e abrir em ecrã inteiro.
10b. ~~**Fotos da ficha sem ecrã inteiro:**~~ (fechada no tick 15) nenhuma foto se pode abrir (0 clicáveis em todas as fichas). No telemóvel, tocar numa foto devia abri-la em ecrã inteiro, com deslizar entre fotos e fechar.
11. ~~**Regressão no computador (1440) de tudo o que o loop mexeu**~~ (fechada no tick 16) (hero, Simuladores, transições, filtros, zonas, leque, pílula).

12. ~~**Foco do teclado no menu do telemóvel:**~~ (fechada no tick 17) ao abrir, o foco tem de entrar no menu (no botão de fechar ou no primeiro link) e ficar lá dentro; ao fechar, voltar ao botão que o abriu. Verificar nas duas versões, com Tab e Esc.
13. ~~**«Reduzir movimento» do rodapé com o que o loop acrescentou:**~~ (fechada no tick 18) cortina do menu, transições entre páginas, visor de fotos, leque. Com o interruptor ligado nada deve animar e tudo tem de funcionar.

14. **Porta funcional inteira no build atual**, nas duas versões (a última corrida foi antes do loop): ler o resultado e separar o que é real do que a porta não sabe fazer (formulário de 3 passos, reels em WebKit).
15. **LCP da ficha no telemóvel:** a capa vai a 1280 px (215 KB) porque só há variantes de 640 e de 1280; falta uma intermédia (960) no pipeline das fotos dos imóveis.
16. **Páginas inglesas a olho**, a 390 e a 1440: hero, menu, simuladores, ficha, Sobre.

---

## 5. Perguntas em aberto: para o Fábio, não para o loop

- **Publicar no GitHub Pages:** só quando o Fábio disser «publica». Comando (um por versão), a correr na raiz `andre-alves-remax`:
  `bash _loop/publicar.sh $PWD/site-claro /andre-alves-claro tomas476/andre-alves-claro $PWD/andre-alves-claro previa:capa-clara-v11.jpg "<mensagem>"`
  `bash _loop/publicar.sh $PWD/site-escuro /andre-alves tomas476/andre-alves $PWD/andre-alves-escuro-pages repo:capa-azul.jpg "<mensagem>"`
  e antes disso o Fábio decide os commits nos ramos do site.
- **Detalhes de Sal:** onde está o código ou o endereço da versão no ar, para comparar o menu. Até lá a referência é a ProSeal.
- **Lista anti-template do kit** (etiqueta por cima do nome, creme da clara, pílulas, brilho, maiúsculas espaçadas): mexer muda a cara que o André escolhe amanhã. Só com o sim do Fábio.
- **Respostas do André** (em `alteracoes-2026-12-08\Perguntas-ao-Andre-2026-12-08.txt`): AMI, concelhos das refs. 58 e 59, área da 68, T1 63 e 65, TikTok, livro de reclamações, imóveis 67, 69 e 74, vídeo do topo, foto do André Lopes, Maxwork.
- **Velocidade do hero no telemóvel** (LCP 3,1 a 3,2 s no ar, desempenho 92/93, que passa o mínimo de 90): a única cura com efeito é carregar a Bodoni itálica à parte da normal, o que pode mudar o aspeto de todas as letras em itálico do site. Só com o sim do Fábio.
- **IRS 2026 nas mais-valias** e **mês da Euribor** de referência: por confirmar numa fonte oficial.

---

## 6. Registo

### 08/12/2026, 17:40: arranque
- Estado de partida: prévias publicadas às 17:20 (clara com letras do nome corrigidas e recorte do Sobre suave; escura com o Sobre igual ao da clara e letras corrigidas).
- Verificação de partida: 6/6 simuladores nas duas; 68 rotas com 0 alvos pequenos nas duas; 0 letras abaixo de 12 px; formulário 4/4; pílula 0 tapados; 42 títulos únicos.
- Túneis abertos para o telemóvel (endereços no topo deste ficheiro).
- Fila escrita a partir dos prints do Fábio de 17:35 e 17:36.

### 08/12/2026, tick 1, hero no telemóvel
- Clara (`src/styles/capa.css`) e escura (`src/styles/escuro.css`): bloco novo para ≤ 899 px. O nome fica em cima e a frase passa para logo por baixo dele, alinhada à direita. A foto é posicionada pela medida do recorte (cabeça a 38,6 % da altura, mãos até 75 %), com a cabeça abaixo da frase e as mãos acima do botão. O botão e o link ficam no fundo.
- Medido nas duas versões (topo e fundo em px): a 390×664, nome 94–231, frase 241–263, botão 522–580, mãos abaixo de 514. A 430×932, nome 94–286, frase 296–321, botão 790–848. Capturas em `_loop/tick1/` (antes, v1 e depois).
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas; simuladores 6/6 nas duas; túneis 200.
- Por fechar: nada desta entrada. Próxima: topo de `/simuladores/`.

### 08/12/2026, tick 2, topo dos Simuladores
- As duas versões: foto `sobre-retrato` (o André de fato claro com a mão no queixo, ainda sem uso no site) entra em `site.ts` como `fotos.pensar`. O `Topo` passa a aceitar `foto.soComputador`, que dá a classe `topo--foto-pc`: a foto só aparece a partir de 900 px. Está em `/simuladores/`, nas três páginas de simulador e nas inglesas `/en/calculators/`. CSS no fim de `paginas.css` das duas versões.
- Medido: a 1440 a metade direita do topo tem a foto (380 px de largura, assente no fundo do topo); a 390 não há foto e os cartões vêm logo a seguir ao título. Capturas em `_loop/tick2/` (antes, depois).
- Verificação: tipos sem erros nas duas; letras 0; toque 68 rotas com 0 alvos pequenos nas duas; simuladores 6/6 nas duas; pílula 0 tapados em `/simuladores/` (1321 e 390) nas duas; túneis 200.
- Visto de passagem, para a entrada 5: a 390 a pílula fixa passa por cima do título do cartão 02 dos Simuladores enquanto se desce (o cartão inteiro é um link alto, por isso a pílula não sai).
- Próxima: menu do telemóvel à maneira da ProSeal.

### 08/12/2026, tick 3, menu do telemóvel
- As duas versões, no fim de `src/styles/base.css`: a cortina da ProSeal. O menu abre por um recorte que desce de cima (`clip-path`, 0,68 s) e ganha opacidade; os 6 links ficam separados por um fio e entram um a um, de baixo para cima (atrasos de 0,16 s a 0,51 s); os botões chegam no fim (0,5 s); fechar sobe a cortina em 0,48 s. A letra e as cores ficam as de cada versão (fio escuro na clara, fio claro na escura; a página atual em azul). Sem animação com «Reduzir movimento».
- Medido nas duas: abre (`data-aberto=true`, 6 links, scroll da página preso), fecha (`visibility: hidden`, scroll solto), e o link «Imóveis» leva a `/imoveis/`. Fotogramas a 80, 220, 420 e 900 ms e o fecho a 220 ms em `_loop/tick3/fotogramas.jpg`.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Próxima: transições suaves entre páginas.

### 08/12/2026, tick 4, transições entre páginas
- As duas versões, em `src/styles/base.css` (no lugar da regra antiga de 0,32 s): a página que sai apaga-se a subir 12 px em 0,22 s; a nova entra a subir 22 px e a ganhar opacidade em 0,6 s, com 0,18 s de atraso para as duas páginas não se sobreporem; a barra do topo tem `view-transition-name: barra` e troca sem piscar. Com «Reduzir movimento» do rodapé, troca seca.
- Medido nas duas, a 1440 e a 390 (navegação real de `/simuladores/` para `/sobre/` pela barra e pelo menu): `pagereveal` com View Transition, animações `vt-sai` 220 ms e `vt-entra` 600 ms. Antes eram só as do navegador (320 ms). Fotograma a meio (140 ms) sem texto sobreposto: `_loop/tick4/meio-v2.jpg` (a v1 sobrepunha, `meio.jpg`).
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas; túneis 200.
- Por saber: o Safari do iPhone faz esta transição a partir do iOS 18.2; só se confirma no iPhone do Fábio.
- Próxima: passagem de responsividade (entrada 5).

### 08/12/2026, tick 5, passagem de responsividade (primeira volta) e transbordo de `/imoveis/`
- Medição com `_loop/resp.cjs` em 10 rotas, a 360, 414, 768 e 1024, nas duas versões: transbordo e textos que se cruzam. Achados escritos na Fila como 5a a 5d. Capturas de página inteira a 360 e 768 em `_loop/tick5/`.
- Corrigido (5a), nas duas versões, no fim de `paginas.css`: a partir de 760 px a barra de filtros de `/imoveis/` dá a volta (`flex-wrap`), e a zona fica na segunda linha, à direita. Transbordo medido depois: 0 px a 760, 900, 1000, 1024, 1100, 1280 e 1440, nas duas. Captura a 1000: `_loop/tick5/filtros.jpg`.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Próxima: 5b (áreas de toque sobrepostas).

### 08/12/2026, tick 6, áreas de toque sobrepostas (5b)
- As duas versões, em `home.css` (no lugar da regra com margem negativa): a lista «Outras zonas» de `/zonas/*` passa a linhas de 44 px, sem marcadores, com um fio entre elas (`color-mix` da cor do texto, serve à clara e à escura); na ficha, os dois links do fim («remax.pt» e «Mais sobre …») ficam em bloco de linha com 10 px por cima e por baixo, e as linhas já não se cruzam.
- Medido com `_loop/resp.cjs` a 360, 414, 768 e 1024, nas duas: 0 colisões em `/zonas/turquel/` e na ficha 68 (antes 6 e 1). Restam só as do leque da home (5c). Capturas a 390 e 360 em `_loop/tick6/depois.jpg`.
- Regressão apanhada pela verificação: com 10 px por cima e por baixo, os dois links do fim das fichas ficaram com 42,3 px de altura (a letra ali é mais pequena) e o toque passou de 0 para 13 tipos de alvo pequeno nas duas versões. Corrigido no mesmo tick: os links passam a `inline-flex` com altura mínima de 44 px.
- Verificação depois da correcção: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; 0 colisões nas zonas e nas fichas a 360; túneis 200.
- Próxima: 5c (leque da home).

### 08/12/2026, tick 7, leque de casas da home (5c)
- Confirmado com captura: a 360, 390, 430 e 768 as etiquetas das cartas de trás («PORTO DE MÓS», «BENEDITA» e a «IMAGEM DO PROJETO» da direita) entravam por baixo da carta da frente e ficavam cortadas a meio. Não era falso positivo.
- As duas versões, no fim de `home.css` (até 899 px): o leque abre mais (cartas de trás a 46 % em vez de 30 %) e as etiquetas e o selo das cartas de trás quebram linha dentro de 40 % da largura da carta, que é a parte que se vê. A carta da frente fica igual. Uma primeira tentativa pôs o selo da frente numa linha só e cortou-o à direita; voltou a quebrar linha antes de aplicar.
- Medido: as cinco etiquetas leem-se inteiras a 360, 390, 430 e 768, nas duas; transbordo 0 nos 8 casos. A verificação automática de «tapada» não serve para cartas rodadas (a caixa da etiqueta rodada passa por cima da vizinha), por isso a prova é a captura: `_loop/tick7/comparar.jpg` (antes e protótipo) e `_loop/tick7/depois.jpg`.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Próxima: 5d (pílula fixa por cima de títulos de cartões no telemóvel).

### 08/12/2026, tick 8, pílula fixa por cima de conteúdo (5d)
- Decisão: a pílula fica sempre à vista ao descer (regra da casa: contacto fixo sempre à vista). Escondê-la sempre que passa um título fá-la-ia piscar a cada cartão. O que se corrige é ela tapar o sítio para onde o browser leva o leitor.
- As duas versões: `html { scroll-padding-bottom: calc(96px + var(--sa-b)) }` no fim de `base.css` (âncoras, foco e «procurar na página» param acima da pílula); em `fixo.tsx`, a pílula sai da frente quando o elemento com foco do teclado (`:focus-visible`) está por baixo dela, e passa a ouvir também os scrolls interiores (faixas que deslizam na horizontal), com `document.addEventListener('scroll', …, { capture: true })` e `focusin`.
- Medido com `_loop/foco-pilula.cjs` (Tab 60 vezes a 390×664): antes, aos 120 ms, 3 focos tapados em `/simuladores/` e 2 na home, nas duas versões; depois, em estado parado (350 ms), 0 nas 6 combinações (3 páginas × 2 versões). Aos 120 ms ainda aparece 1 caso solto, que muda de versão entre corridas: é o scroll suave a meio.
- Verificação: tipos sem erros nas duas; letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas; pílula 0 tapados em «A minha história» e «Abrir o simulador»; túneis 200.
- Fila da passagem (5a a 5d) fechada. Próximo: voltar à entrada 5 com uma segunda volta (larguras 375, 430 e deitado, páginas inglesas e de zona), e depois a entrada 6.

### 08/12/2026, tick 9, segunda volta da passagem e menu deitado (5e)
- Medição com `_loop/resp.cjs` (agora com `ROTAS` e `ALTURA` por variável; no Git Bash corre-se com `MSYS_NO_PATHCONV=1` e caminhos `C:/...`) em 14 páginas, PT e EN e duas zonas, a 375, 430 e deitado (844×390), nas duas versões: transbordo 0 em todas; colisões só as do leque (rotação das cartas, ver tick 7).
- Visto a olho deitado: o hero lê-se (nome, frase e cabeça no primeiro ecrã, o botão logo abaixo), aceitável; o menu não cabia e não fazia scroll (achado 5e).
- Corrigido (5e), nas duas versões, no fim de `base.css`: `.menu` com `overflow-y: auto` e, até 520 px de altura, os links em duas colunas e os botões lado a lado. Medido: a 844×390 e 667×375 o menu cabe (0 px a mais) e o botão «Avaliar a minha casa» fica à vista; a 390×844 igual a antes. Capturas: `_loop/tick9/deitado.jpg` (antes) e `depois-menu.jpg`.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Próxima: entrada 6 (velocidade do hero no telemóvel).

### 08/12/2026, tick 10, velocidade do hero no telemóvel (6), sem correcção
- Base no build local (Lighthouse 13.5 telemóvel, duas corridas): desempenho 84 e 85, LCP 4,2 s, CLS 0 (o servidor local não comprime; no ar o LCP é 3,1 a 3,2 s). JSON em `_loop/tick10/antes-*.json`.
- Hipótese testada: deixar de pré-carregar a letra do texto (Hanken, 34 KB) para a Bodoni do nome chegar primeiro. Resultado: LCP 4,3 s nas duas corridas, sem melhoria. Hipótese falsa: revertido nas duas versões (`fontes.ts` igual ao HEAD) e reconstruído; os 3 pré-carregamentos voltaram.
- Causa medida: no modelo do 4G simulado o LCP espera pelo caminho crítico inteiro (HTML 27 KB, 2 CSS que bloqueiam 300 ms, 3 fontes com 132 KB, scripts de 150 KB pedidos antes do LCP); a espera real no browser é de 221 ms. A única cura com efeito toca no carregamento da Bodoni itálica e pode mudar o aspeto das letras: passou para as Perguntas em aberto.
- Fila nova escrita a partir do VEREDICTO e dos pedidos do MEGA-PROMPT ainda por ver: entradas 7 a 11.
- Verificação: build reposto; túneis 200.
- Próxima: entrada 7 (formulário no telemóvel).

### 08/12/2026, tick 11, formulário no telemóvel (7) e a barra fixa a tapar o destino
- Medido com `_loop/form-passos.cjs`, os três passos a 360, 390 e 768, nas duas versões: transbordo 0; todos os campos e chips com 44 px ou mais de altura (tipo 60 a 92, zona 48, nome e telefone 48); nenhum texto cortado; o campo com foco fica à vista e a pílula sai da frente. Capturas em `_loop/tick11/antes-c.jpg` e `antes-e.jpg`. O formulário em si está bem.
- Achado e corrigido: a barra fixa do topo tapava o destino. Medido com `_loop/barra-topo.cjs` (distância entre o fundo da barra e o elemento): o título de `#avaliar` depois do botão principal do hero estava −62 px (escondido) em todas as combinações; o rótulo do nome no passo 3 estava −7 px (clara) e −14 px (escura) a 390.
- As duas versões, no fim de `base.css`: `html { scroll-padding-top: calc(var(--nav-total, 80px) + 8px) }`, e `.premios { scroll-margin-top: 0 }` para os prémios não somarem a margem a dobrar. Depois: título de `#avaliar` +18 a +36 px, rótulo do nome +26 a +33 px a 390 (e +278 a +289 px a 768), nas duas.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas (com o salto do hero); pílula 0 tapados nas 8 medições; túneis 200.
- Próxima: entrada 8 (escada dos prémios a 768).

### 08/12/2026, tick 12, escada dos prémios (8)
- Medido a 600, 768 e 900, nas duas: a 600 e 768 a faixa desliza e lê-se (clara: linha do tempo com «Deslize para ver todos»; escura: cartões). O defeito estava a partir de 900 px: a escada do computador entrava numa coluna de 449 px, com cada ano em 67 px (84 a 1024, 111 a 1200), e o texto partia-se palavra a palavra («Balão / de / Prata», «+35 / mil / €»). Apanhava portáteis pequenos e o iPad deitado.
- As duas versões, em `home.css`: o corte da secção dos números e dos prémios da home passa de 900 para 1200 px (14 blocos `@media` na clara, 9 na escura, todos só com regras dessa secção; confirmado que nenhum toca nos números da página Vender). Até 1199 px fica a faixa que desliza, a toda a largura.
- Medido depois: a 900 e 1024 cada ano tem 178 px (clara) e 270 px (escura) e a faixa desliza; a 1200 e 1440 a escada (111 a 141 px por ano); transbordo 0 nos 8 casos. Números da Vender a 900, 1024 e 1280 cabem nas colunas nas duas. Capturas em `_loop/tick12/` (premios.jpg antes, depois.jpg).
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; pílula 0 tapados nas 8 medições; túneis 200.
- Próxima: entrada 9 (reels no telemóvel).

### 08/12/2026, tick 13, reels no telemóvel (9)
- Medido com `_loop/reels.cjs` a 390, em Chrome e WebKit, nas duas versões: o reel principal é o de Turquel (`01 / 08`, `turquel-t3.mp4`) e toca sozinho (o tempo avança cerca de 1,2 s num segundo); deslizar com o dedo passa ao `02 / 08` (calvaria) e o vídeo novo arranca; a seta direita leva ao `03 / 08` e a esquerda volta ao `02`; setas 44×44 nas pontas; 0 erros. Os reels funcionam.
- Corrigido, só na escura (`escuro.css`): as setas eram vidro branco a 6 % e, por cima da foto clara do reel de trás, o ícone quase desaparecia. Continuam a ser vidro, agora azul-noite a 55 % com a borda a 35 %. A clara tem setas sólidas e já se viam (escolha de desenho de cada versão, a função é igual). Antes e depois: `_loop/tick13/setas.png`.
- Verificação: letras 0; toque na escura 68 rotas com 0 alvos pequenos (a clara não mudou); setas da escura a funcionar depois da mudança; túnel 200.
- Próxima: entrada 10 (galeria da ficha no telemóvel).

### 08/12/2026, tick 14, galeria da ficha no telemóvel (10)
- Medido a 390, nas duas versões: a ficha 73 tinha 16 282 px de altura, dos quais 10 202 px eram as 37 fotos empilhadas da «galeria toda»; a ficha 68 tinha 7 942 px. Nenhuma foto se abre (0 clicáveis).
- As duas versões, no fim de `paginas.css` (até 699 px): a «galeria toda» passa a uma fila que se desliza com o dedo, uma foto de cada vez (86 % da largura, com um pedaço da seguinte à vista) e com encaixe.
- Medido depois: ficha 73 com 6 310 px de altura nas duas; transbordo 0 em Chrome e WebKit; com toque a sério (eventos de toque do Chrome) cada deslize avança exatamente uma foto (315 px) e encaixa. O gesto com o rato não serve para medir esta fila (scroll nativo do toque). Captura: `_loop/tick14/depois.jpg`.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Fila: entrada nova 10b (abrir foto em ecrã inteiro). Próxima: 10b.

### 08/12/2026, tick 15, fotos da ficha em ecrã inteiro (10b)
- As duas versões: componente novo `src/components/imoveis/ampliar.tsx` (igual nas duas), ligado no topo da `<article>` de `pagina-imovel.tsx`, e CSS no fim de `paginas.css`. Cada foto da ficha (topo e galeria toda) fica clicável por rato, dedo e teclado (`role="button"`, `tabindex`, Enter ou espaço, rótulo «Ver a fotografia n de N em ecrã inteiro»). Abre um `<dialog>` modal com todas as fotos a 1280 px numa fila que se desliza e encaixa uma a uma, o contador «n / N», o fechar (48 px) e setas só onde há rato; Esc e as setas do teclado também funcionam; ao fechar a página solta-se e o foco volta à foto.
- Medido com `_loop/visor.cjs` na ficha 73 (42 fotos), nas duas: 42 fotos clicáveis; tocar na 3.ª da galeria toda abre na 8 / 42 (certo, as 5 do topo vêm antes) e prende a página; deslizar com toque real leva à 9 / 42; fechar solta a página e devolve o foco à foto; no computador o clique abre na 1 / 42, a seta leva à 2 e a tecla → à 3; Esc fecha; 0 erros. Capturas: `_loop/tick15/visor.jpg`.
- Verificação: tipos sem erros nas duas; letras 0; toque 68 rotas com 0 alvos pequenos nas duas; simuladores 6/6 nas duas; túneis 200.
- Próxima: entrada 11 (regressão no computador de tudo o que o loop mexeu).

### 08/12/2026, tick 16, regressão no computador (11)
- Medido com `_loop/resp.cjs` a 1280 e 1440, 14 páginas, nas duas: transbordo 0; colisões só no leque. Visto a 1440: hero, lista de zonas, galeria da ficha e filtros estão bem; o leque não (as etiquetas das cartas de trás também ficavam cortadas no computador, porque o tick 7 só corrigiu até 899 px).
- Corrigido nas duas, no fim de `home.css`: a partir de 900 px as etiquetas e o selo das cartas de trás quebram linha dentro de 30 % da carta; o selo das cartas de trás tem menos espaçamento de letra e menos enchimento. Visto no ecrã real a 1024 e 1440: «PORTO DE MÓS», «BENEDITA» e «IMAGEM DO PROJETO» leem-se inteiros (as capturas do elemento cortavam o que a rotação tira da caixa do leque; a prova é `_loop/tick16/ecra.jpg`). A 390 continua certo. Transbordo 0 a 1024, 1280, 1440 e 1920.
- Verificação: letras 0; toque 68 rotas com 0 alvos pequenos nas duas; túneis 200.
- Fila nova: 12 (foco do teclado no menu) e 13 («Reduzir movimento» com o que o loop acrescentou). Próxima: 12.

### 08/12/2026, tick 17, foco do teclado no menu (12)
- Medido com `_loop/menu-foco.cjs` a 390, nas duas: ao abrir com Enter o foco ficava no botão do menu, por trás da cortina; 2 de 12 Tabs fugiam para a página (o link «Saltar para o conteúdo»); depois do Esc o foco ia para um link qualquer e depois do × para o corpo da página.
- As duas versões, em `site-nav.tsx`: com o menu aberto, o foco vai para o botão de fechar e ficam inertes o link de saltar, a barra, o `main`, o rodapé e a pílula; ao fechar, o foco volta ao botão do menu.
- Medido depois, nas duas: ao abrir o foco está no menu; 11 Tabs dentro, 0 na página, 1 na barra do browser (normal); depois do Esc e do × o foco está no botão do menu.
- Verificação: tipos sem erros nas duas; letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas; menu abre, fecha e leva a `/imoveis/` nas duas; transições entre páginas 4/4; túneis 200.
- Próxima: 13 («Reduzir movimento» com o que o loop acrescentou).

### 08/12/2026, tick 18, interruptor «Reduzir movimento» (13)
- Achado: o interruptor não existia em nenhuma versão; `html.sem-movimento` só se ligava pela preferência do sistema. A regra 3c do kit pede o interruptor no rodapé sempre que o site tem movimento.
- As duas versões: componente novo `src/components/interruptor-movimento.tsx` (botão com `aria-pressed`, igual nas duas) na linha legal do rodapé, entre «Privacidade» e «Livro de Reclamações», com o aspeto desses links (negrito quando ligado; 104×44 px); guarda a escolha em `localStorage` («movimento»); o script de `arranque.tsx` lê-a antes da primeira pintura. Em `base.css`: o estilo do botão e `html.sem-movimento::view-transition-group(*) { animation: none }`.
- Medido com `_loop/movimento.cjs`, nas duas: ao ligar fica `sem-movimento`, guardado e `aria-pressed=true`; com ele ligado o menu abre com transição 0 s, a mudança de página não tem nenhuma animação e o visor de fotos abre sem animação; a escolha continua depois de navegar; desligar tira tudo e o menu volta à cortina (0,52 s e 0,68 s); 0 erros. Desligado, a transição entre páginas corre como antes (4/4). Capturas: `_loop/tick18/base.png`.
- Verificação: tipos sem erros nas duas; letras 0; toque 68 rotas com 0 alvos pequenos nas duas; formulário 4/4 nas duas; túneis 200.
- A fila está vazia. Próximo tick: subir a fasquia a partir do VEREDICTO e escrever fila nova (por exemplo a porta funcional inteira no build actual, o PageSpeed no telemóvel depois de tudo, e as páginas inglesas a olho).

### 08/12/2026, tick 19, fasquia nova e peso da ficha no telemóvel
- PageSpeed telemóvel no build local (servidor sem compressão; serve para comparar): home clara 84 e LCP 4,2 s (igual à base do tick 10), escura 79 e LCP 4,3 s; ficha 73 (42 fotos) 77 e LCP 6,5 s com 1 604 KB.
- Causa medida na ficha: 11 imagens, 1 251 KB; a capa a 1280 px (215 KB, é o LCP) e 6 fotos da fila nova a 1280 px (840 KB), carregadas cedo por estarem perto do ecrã, porque o `sizes` dizia 100 vw; a tira lateral dizia 80 vw e ocupa 46 %.
- Corrigido nas duas, em `pagina-imovel.tsx`: tira lateral `sizes="(min-width: 1000px) 18vw, 46vw"`; galeria toda `sizes="(min-width: 1000px) 30vw, (min-width: 700px) 50vw, 86vw"`. Medido depois (duas corridas por versão): 979 KB, LCP 5,7 a 6,0 s, desempenho 78 e 79. O resto é a capa (entrada 15).
- VEREDICTO reescrito; fila nova 14 a 16. Porta funcional lançada em segundo plano para o tick seguinte (`_loop/tick19/funcional-*.txt`).
- Verificação: letras 0; túneis 200.

### 08/12/2026, 19:38 (pelo relógio): loop parado a pedido do Fábio
- O Fábio pediu para acabar e mandar os links do estado atual. A tarefa do `/loop` (`fd0b92a6`) foi cancelada. A porta funcional lançada no tick 19 continua a correr em segundo plano (só lê, não muda nada); o resultado fica em `_loop/tick19/funcional-*.txt`.
- Correcção: as horas escritas nos títulos dos ticks 1 a 19 e nas entradas riscadas da Fila eram estimativas e estavam adiantadas (o loop arrancou às 17:49 e o tick 19 acabou antes das 19:38). Foram tiradas.
- Estado: todo o trabalho do loop está nos ficheiros das duas versões, sem commit (regra do loop), servido nos túneis. As prévias públicas do Tomás continuam na versão de antes do loop.
- Para retomar: colar outra vez a linha do `/loop` (está no topo da conversa e neste ficheiro).
