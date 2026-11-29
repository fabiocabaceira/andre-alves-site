/**
 * Carteira. HOJE SÓ TEM EXEMPLOS (`exemplo: true`): a carteira real do André (19 imóveis no remax.pt,
 * 165 000 € a 330 000 € a 29/11/2026) entra pelo painel ou à mão, com as fotografias dele.
 * Os exemplos usam ilustrações em código, nunca fotografias de casas reais de outros clientes.
 */
export type Imovel = {
  slug: string;
  ref: string;
  exemplo: boolean;
  negocio: 'venda' | 'arrendamento';
  estado: 'disponivel' | 'reservado' | 'vendido';
  tipo: 'moradia' | 'apartamento' | 'terreno';
  ilustracao: 'moradia' | 'apartamento' | 'terreno';
  zona: string; // slug de zonas
  local: string;
  titulo: { pt: string; en: string };
  preco: number | null;
  quartos?: number;
  wc?: number;
  area?: number; // m2 úteis
  terreno?: number; // m2
  ano?: number;
  energia?: string;
  destaques: { pt: string[]; en: string[] };
  descricao: { pt: string; en: string };
};

export const imoveis: Imovel[] = [
  {
    slug: 'exemplo-moradia-t3-benedita',
    ref: 'EX-01',
    exemplo: true,
    negocio: 'venda',
    estado: 'disponivel',
    tipo: 'moradia',
    ilustracao: 'moradia',
    zona: 'benedita',
    local: 'Benedita, Alcobaça',
    titulo: { pt: 'Moradia T3 térrea com logradouro', en: 'Single-storey 3-bedroom house with garden' },
    preco: 245000,
    quartos: 3,
    wc: 2,
    area: 142,
    terreno: 620,
    ano: 2008,
    energia: 'B',
    destaques: { pt: ['Garagem', 'Logradouro', 'Cozinha equipada'], en: ['Garage', 'Garden', 'Fitted kitchen'] },
    descricao: {
      pt: 'Ficha de exemplo para mostrar o desenho. A descrição real entra com o imóvel, escrita pelo André.',
      en: 'Example listing to show the layout. The real description comes with each property.',
    },
  },
  {
    slug: 'exemplo-apartamento-t2-alcobaca',
    ref: 'EX-02',
    exemplo: true,
    negocio: 'venda',
    estado: 'disponivel',
    tipo: 'apartamento',
    ilustracao: 'apartamento',
    zona: 'alcobaca',
    local: 'Centro de Alcobaça',
    titulo: { pt: 'Apartamento T2 no centro, com varanda', en: '2-bedroom flat in the centre, with balcony' },
    preco: 189000,
    quartos: 2,
    wc: 1,
    area: 96,
    ano: 2002,
    energia: 'C',
    destaques: { pt: ['Varanda', 'Elevador', 'Arrecadação'], en: ['Balcony', 'Lift', 'Storage room'] },
    descricao: {
      pt: 'Ficha de exemplo para mostrar o desenho. A descrição real entra com o imóvel, escrita pelo André.',
      en: 'Example listing to show the layout. The real description comes with each property.',
    },
  },
  {
    slug: 'exemplo-terreno-porto-de-mos',
    ref: 'EX-03',
    exemplo: true,
    negocio: 'venda',
    estado: 'reservado',
    tipo: 'terreno',
    ilustracao: 'terreno',
    zona: 'porto-de-mos',
    local: 'Porto de Mós',
    titulo: { pt: 'Terreno com projeto aprovado para moradia', en: 'Plot with approved project for a house' },
    preco: 69000,
    terreno: 1150,
    destaques: { pt: ['Projeto aprovado', 'Vista aberta'], en: ['Approved project', 'Open views'] },
    descricao: {
      pt: 'Ficha de exemplo para mostrar o desenho. A descrição real entra com o imóvel, escrita pelo André.',
      en: 'Example listing to show the layout. The real description comes with each property.',
    },
  },
];

export const imovelPorSlug = (slug: string) => imoveis.find((i) => i.slug === slug);
