/**
 * Tudo o que é facto do André vive aqui, com a fonte ao lado.
 * Regra: nada se inventa. O que falta está marcado com `A_CONFIRMAR` e listado em docs/CONTEXTO.md.
 */

export const A_CONFIRMAR = 'a confirmar';

/** Endereço público (a prévia fica em noindex até ao «publica»). */
export const SITE_URL = (process.env.SITE_URL || 'https://andrealves.imogrow.pt').replace(/\/$/, '');
export const NOINDEX = process.env.NOINDEX !== '0';
/** Para onde vai a cópia da lead (POST JSON, no mesmo domínio). Na VPS, /api/lead encaminha para o CRM. */
export const LEADS_URL = process.env.NEXT_PUBLIC_LEADS_URL || '/api/lead';

export const pessoa = {
  nome: 'André Alves',
  cargo: 'Consultor RE/MAX',
  assinatura: 'Respiro Imobiliário', // assinatura das legendas e bio do IG
  telefone: '916 848 943',
  telefoneE164: '+351916848943',
  whatsapp: '351916848943',
  email: 'af.alves@remax.pt',
  instagram: 'https://www.instagram.com/andre_alves_remax/',
  instagramUser: '@andre_alves_remax',
  // TODO(André): o TikTok é @andr.alves.remax e o Instagram é andre_alves_remax. Confirmar qual é o TikTok real.
  tiktok: 'https://www.tiktok.com/@andr.alves.remax',
  remax: 'https://remax.pt/pt/agente/andre-alves/123532000',
  // Facebook: o remax.pt tem um link mas não o abrimos (pede sessão). Entra quando ele confirmar.
  facebook: '',
  seguidores: 'mais de 8 700', // IG a 29/11/2026: 8 701
};

/** A agência de hoje. Ele vai mudar para a RE/MAX nova de Porto de Mós (folha da reunião): trocar aqui. */
export const agencia = {
  nome: 'RE/MAX Inn',
  empresa: "Pessoas D'Êxito Mediação Imobiliária, Lda.",
  ami: A_CONFIRMAR, // 9204 (remax.pt) ou 15460 (rodapés das artes). Não se deduz.
  morada: 'Av. Marquês de Pombal 24, R/c Esq., 2410-152 Leiria',
};

/**
 * As fotografias. Trocar a do hero = mudar `hero.foto` para outro nome de src/content/fotos.json
 * (gerado por `npm run fotos` a partir de research/). Opções na página research/opcoes-fotos.html.
 */
export const fotos = {
  hero: { foto: 'hero-estudio', focoTelemovel: '52% 100%', focoComputador: '46% 100%', alt: 'André Alves, consultor RE/MAX, sentado num sofá branco em estúdio' },
  /** Quando houver vídeo do hero (horizontal, 7 a 8 s, sem texto), pôr aqui o caminho em /public. */
  heroVideo: '' as string,
  // v3: o retrato do fato azul (post DMSVKq1CAXG), recorte limpo sem auréola. O antigo (andre-recorte) fica de reserva.
  recorte: { foto: 'andre-premiado', alt: 'André Alves, consultor RE/MAX, de fato azul com o pin do balão RE/MAX' },
  // andre-estudio ainda traz a frase da arte no topo: não usar até chegar o original da sessão
  // v6 (30/11): o topo do Sobre deixou o recorte das letras RE/MAX. Foto real dele com o troféu na gala Golden & Silver
  // Club RE/MAX 2026, Casino Estoril (IG Ddn6diYiHCV, 23/09/2026), inteira, a fundir-se no azul da secção.
  // 07/12 (Tomás: «o hero está penumbroso»): o topo do Sobre passa à foto clara da sessão original (A (44), WhatsApp 04/12)
  sobre: { foto: 'sobre-recorte', alt: 'André Alves, consultor RE/MAX, de braços cruzados e a sorrir, de fato claro' },
  chaves: { foto: 'sobre-chaves', alt: 'André Alves a estender as chaves de uma casa' },
  montra: { foto: 'andre-montra', alt: 'André Alves à montra da agência' },
  pensar: { foto: 'sobre-retrato', alt: 'André Alves, de fato claro, sentado e com a mão no queixo, a sorrir' },
  trofeu: { foto: 'andre-trofeu', alt: 'André Alves com um troféu da RE/MAX Portugal' },
  goldenClub: { foto: 'golden-club-2026', alt: 'André Alves na gala Golden Club RE/MAX 2026' },
  // painel do outdoor de Turquel (IG DSpaNFXgpII) endireitado em perspetiva: research/ferramentas/endireitar-outdoor.py
  outdoorPainel: { foto: 'outdoor-turquel-painel', alt: 'Outdoor do André Alves em Turquel: especialista em proprietários, quatro casas vendidas' },
  outdoor: { foto: 'outdoor-proprietarios', alt: 'Outdoor do André Alves: especialista em proprietários' },
  outdoorTurquel: { foto: 'outdoor-turquel', alt: 'Outdoor do André Alves em Turquel' },
  certificados: { foto: 'certificados-2026', alt: 'Certificados de primeiro lugar do Grupo INN, abril de 2026' },
};

/** Prémios RE/MAX, ano a ano. Fonte: remax.pt (2022 a 2025) e Instagram (2026). */
export const premios: { ano: number; nomes: string[]; fonte: string }[] = [
  { ano: 2022, nomes: ['Estrela'], fonte: 'remax.pt' },
  { ano: 2023, nomes: ['Presidente'], fonte: 'remax.pt' },
  { ano: 2024, nomes: ['Executive', 'Golden Club'], fonte: 'remax.pt' },
  { ano: 2025, nomes: ['Balão de Prata', '100%', 'Golden Club'], fonte: 'remax.pt' },
  { ano: 2026, nomes: ['Executive', 'Golden Club'], fonte: 'IG DZVKlZuiXjg e DbJYDnzikoO' },
];
/** O degrau seguinte, nas palavras dele (IG DZVKlZuiXjg, 08/06/2026). */
export const proximoPremio = 'Gold';

/**
 * Símbolo e patamar de cada prémio (v3, 29/11/2026). Os símbolos são os VERDADEIROS da RE/MAX Portugal, tirados das
 * artes dele no Instagram e vetorizados (research/ferramentas/icones-premios.py): Estrela, Presidente e Executive
 * (DZVKlZuiXjg), 100% (Da54cYLi3zP), Golden Club (DMSVKq1CAXG). O Balão de Prata não aparece em nenhuma arte: é um
 * desenho nosso no mesmo traço (balao.svg), sem fingir ser o símbolo oficial. Patamares: remax.pt e as legendas dele.
 */
export const marcasPremios: Record<string, { icone: string; oficial: boolean; patamar: { pt: string; en: string } }> = {
  Estrela: { icone: 'estrela', oficial: true, patamar: { pt: '+35 mil €', en: '€35k+' } },
  Presidente: { icone: 'presidente', oficial: true, patamar: { pt: '+50 mil €', en: '€50k+' } },
  Executive: { icone: 'executive', oficial: true, patamar: { pt: '+75 mil €', en: '€75k+' } },
  '100%': { icone: 'cem', oficial: true, patamar: { pt: '+100 mil €', en: '€100k+' } },
  'Balão de Prata': { icone: 'balao', oficial: false, patamar: { pt: '+250 mil € na carreira', en: '€250k+ career' } },
  'Golden Club': { icone: 'golden', oficial: true, patamar: { pt: '+40 mil € em 3 meses', en: '€40k+ in 3 months' } },
  Gold: { icone: 'gold', oficial: false, patamar: { pt: '+175 mil €', en: '€175k+' } },
};

/** Números publicados por ele. Cada um com fonte; confirmar com o André quais quer à vista. */
export const numeros = [
  { valor: 1188000, formato: 'euro', pt: 'em imóveis transacionados em 30 dias', en: 'in property sold in 30 days', quando: { pt: 'agosto de 2025', en: 'August 2025' }, fonte: 'IG DOJVHSngkaX' },
  { valor: 9, formato: 'int', pt: 'imóveis vendidos em 31 dias', en: 'homes sold in 31 days', quando: { pt: 'agosto de 2025', en: 'August 2025' }, fonte: 'IG DOJVHSngkaX' },
  { valor: 3, formato: 'int', pt: 'anos seguidos no Golden Club RE/MAX', en: 'years in a row in the RE/MAX Golden Club', quando: { pt: '2024 a 2026', en: '2024 to 2026' }, fonte: 'remax.pt + IG Ddn6diYiHCV' },
] as const;

/** Primeiros lugares no Grupo INN (certificados publicados no IG). */
export const certificados = [
  { pt: '1.º lugar em faturação, abril de 2026', en: '1st in revenue, April 2026', fonte: 'IG DYjVqgPigQr' },
  { pt: '1.º lugar em angariações, abril de 2026', en: '1st in listings, April 2026', fonte: 'IG DYjVqgPigQr' },
  { pt: '1.º lugar em angariações acumuladas de 2026', en: '1st in listings, 2026 to date', fonte: 'IG DYjVqgPigQr' },
  { pt: '2.º lugar em faturação acumulada de 2026', en: '2nd in revenue, 2026 to date', fonte: 'IG DYjVqgPigQr' },
  { pt: '1.º lugar em angariação acumulada de 2024', en: '1st in listings, 2024', fonte: 'IG C5mDQ1WMLeN' },
  { pt: '1.º lugar em faturação acumulada de 2023', en: '1st in revenue, 2023', fonte: 'IG CzeZsBQtOfP' },
  { pt: '1.º no Ranking do Centro Sul, 2.º trimestre de 2022', en: '1st in the Centro Sul ranking, Q2 2022', fonte: 'IG CqVy6S6tw8B' },
];

/** Testemunhos publicados por ele no IG. Falta a autorização de cada pessoa para o site. */
export const testemunhos = [
  { nome: 'Albertina', texto: 'Sempre com simpatia, muito profissionalismo e acima de tudo honestidade e clareza em todo o processo.', fonte: 'IG DHnfbH_icpC' },
  { nome: 'Cristiana', texto: 'O André é quem merece a medalha neste processo!', fonte: 'IG DHnfQlmicP3' },
  { nome: 'Maria Lucinda', texto: 'Fácil trato para com as pessoas e extrema competência.', fonte: 'IG C_QzMvMMx-c' },
  { nome: 'Patrícia Dos Santos', texto: 'Disponibilizei o meu apartamento para visitas durante apenas 1 tarde.', fonte: 'IG C505E_BsNCJ' },
];

/**
 * Reels (07/12/2026): os vídeos de casas mais vistos no Instagram dele, por ordem de visualizações. Onde o André mandou
 * o original (grupo do WhatsApp, 04/12, 1080p) usa-se o original; os outros vêm do IG em 1080p. O «Assalto» (T3 na
 * Nazaré) e o T1 de Casais de Chão foram os dois que ele destacou. Codificação: scratchpad reels.sh (720p, 30 s).
 * 08/12: o principal (o primeiro) passa a ser o da passadeira em Turquel; o da Nazaré troca de lugar com ele.
 */
export const reels = [
  { id: 'turquel-t3', origem: 'original (IG De310SpCxbD, 34,1 mil)', pt: 'Apartamento T3 no centro de Turquel', en: '3-bed flat in central Turquel' },
  { id: 'calvaria', origem: 'IG Cvw0GiuNqFn, 126 mil', pt: 'Moradia em Calvaria de Baixo', en: 'House in Calvaria de Baixo' },
  { id: 'vestiaria', origem: 'original (IG DX-OJUpCQok, 49,5 mil)', pt: 'Moradias novas na Vestiaria, Alcobaça', en: 'New houses in Vestiaria, Alcobaça' },
  { id: 'salir-do-porto', origem: 'IG DN1b9glxO2z, 69 mil', pt: 'Moradia T3 com piscina, Salir do Porto', en: '3-bed house with pool, Salir do Porto' },
  { id: 'porto-de-mos-t3', origem: 'original (IG DXMcIDvAldE, 41,8 mil)', pt: 'Moradia T3 em Porto de Mós', en: '3-bed house in Porto de Mós' },
  { id: 'pedra-redonda', origem: 'IG DRDWLO_go8U, 62,4 mil', pt: 'Moradia T2 renovada, Benedita', en: 'Renovated 2-bed house, Benedita' },
  { id: 'nazare-t3', origem: 'original (IG DcjLgu2C8XI, 105 mil)', pt: 'O «assalto» ao T3 na Nazaré', en: 'The "heist" of a Nazaré flat' },
  { id: 'casais-de-chao', origem: 'original, escolha do André', pt: 'T1 em Casais de Chão, Porto de Mós', en: '1-bed home in Casais de Chão' },
];

export type Zona = {
  slug: string;
  nome: string;
  /** coordenadas reais (graus) para o mapa desenhado */
  lat: number;
  lon: number;
  /** localidades onde ele já teve imóveis (legendas do IG, DOSSIER linha 121) */
  locais: string[];
  principal?: boolean;
};

export const zonas: Zona[] = [
  { slug: 'turquel', nome: 'Turquel', lat: 39.4672, lon: -8.9878, locais: ['Centro de Turquel'], principal: true },
  { slug: 'benedita', nome: 'Benedita', lat: 39.4236, lon: -8.9681, locais: ['Pedra Redonda', 'Centro da Benedita'], principal: true },
  { slug: 'alcobaca', nome: 'Alcobaça', lat: 39.5521, lon: -8.9775, locais: ['Vestiaria', 'Évora de Alcobaça', 'Aljubarrota', 'Chiqueda', 'Montes'], principal: true },
  { slug: 'porto-de-mos', nome: 'Porto de Mós', lat: 39.6019, lon: -8.8183, locais: ['Serro Ventoso', 'Casais do Chão', 'Carqueijal', 'Corredoura', 'São Jorge', 'Tojal', 'Codaçal', 'Ribeira de Cima', 'Mira de Aire', 'Juncal', 'Calvaria de Cima'], principal: true },
  { slug: 'batalha', nome: 'Batalha', lat: 39.6603, lon: -8.8247, locais: ['Torre', 'Reguengo do Fetal', 'Jardoeira', 'Vale de Ourém', 'Mouratos', 'Calvaria de Baixo'] },
  { slug: 'nazare', nome: 'Nazaré', lat: 39.6012, lon: -9.0700, locais: ['Valado dos Frades', 'Calhau'] },
  { slug: 'leiria', nome: 'Leiria', lat: 39.7436, lon: -8.8071, locais: ['Sismaria', 'Marrazes', 'Parceiros', 'Azoia'] },
];

export const zonasTexto = zonas.map((z) => z.nome);
