/**
 * Fotos escolhidas à mão (30/11/2026, Tomás: «estas casas estão uma merda, não há mais luxuosas?»).
 * Escolha feita a olhar para as folhas de contacto das 19 casas à venda, sem critério automático.
 * O número é o da foto no anúncio do remax.pt (o nome do ficheiro em public/imoveis/<ref>/<n>-1280.webp).
 * `projeto: true` quer dizer que a foto é a imagem 3D do projeto que vem no próprio anúncio, não uma fotografia;
 * o cartão diz isso por escrito.
 */

/** As três casas do leque da home, pela ordem do leque (a primeira fica à frente). */
export const LEQUE: { slug: string; foto: number; projeto?: boolean }[] = [
  { slug: 'moradia-t3-alcobaca-e-vestiaria-68', foto: 2, projeto: true }, // fachada moderna ao fim da tarde
  { slug: 'moradia-t3-ribeira-de-baixo-73', foto: 3 }, // moradia grande ao sol, com o chafariz à entrada
  { slug: 'terreno-candeeiros-59', foto: 3, projeto: true }, // a piscina do projeto aprovado
];

/**
 * Capa de cada casa em /imoveis e na ficha, quando a capa do anúncio é fraca (rua, muro, cozinha antiga).
 * As casas que não estão aqui ficam com a capa do anúncio (foto 0).
 */
export const CAPAS: Record<string, number> = {
  'moradia-t3-ribeira-de-baixo-73': 3, // era a rua com o muro
  'apartamento-t2-nazare-71': 1, // era a rua; agora a sala com o soalho
  'apartamento-t3-turquel-70': 5, // era a cozinha de madeira; agora a sala
  'moradia-t3-alcobaca-e-vestiaria-68': 2, // a fachada ao fim da tarde
  'terreno-candeeiros-59': 3, // a piscina do projeto
  'moradia-t5-a-do-barbas-57': 1, // era a cozinha antiga; agora a fachada
  'moradia-t3-torre-67': 19, // era a fachada com o muro de pedra caído; agora a vista do terraço
  'moradia-t2-azoia-75': 15, // era o corredor estragado; agora o quintal com as laranjeiras
};

/**
 * Ordem de luxo, a olho (30/11/2026, Tomás: «da casa mais luxuosa para a menos luxuosa»). Manda sobre o critério
 * automático de imoveis.ts: estas vêm primeiro, por esta ordem; as três do leque à cabeça, as casas a precisar de obras,
 * os terrenos e o comércio no fim. Uma casa nova que não esteja aqui entra a seguir, pelo critério automático; as
 * vendidas ficam sempre no fim de tudo.
 */
export const ORDEM_LUXO: string[] = [
  'moradia-t3-alcobaca-e-vestiaria-68', // moradia nova, fachada moderna (projeto)
  'moradia-t3-ribeira-de-baixo-73', // moradia grande com terreno e chafariz
  'terreno-candeeiros-59', // projeto aprovado com piscina
  'apartamento-t3-valado-dos-frades-72', // T3 moderno com terraço coberto
  'moradia-t2-alcobaca-e-vestiaria-52', // moradia térrea renovada
  'moradia-t1-serro-ventoso-64', // renovada, cozinha nova, pátio com vista
  'moradia-t1-serro-ventoso-63', // renovada, pátio grande
  'apartamento-t3-turquel-70', // T3 arrumado no centro de Turquel
  'apartamento-t3-alcobaca-e-vestiaria-74', // T3 com vista verde
  'apartamento-t2-nazare-71', // T2 com sótão por arranjar
  'moradia-t5-a-do-barbas-57', // T5 a precisar de obras
  'moradia-t3-torre-67', // moradia antiga
  'moradia-t2-azoia-75', // para renovar
  'terreno-batalha-66',
  'terreno-souto-da-carpalhosa-e-ortigosa-40',
  'loja-batalha-34',
  'armazem-batalha-48',
  'armazem-mouratos-55',
  'arrecadacao-bom-sucesso-58',
];
