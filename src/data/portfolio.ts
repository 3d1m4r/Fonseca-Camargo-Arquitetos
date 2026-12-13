export type ProjectCategory = 'Todos' | 'Residencial' | 'Lazer & Paisagismo' | 'Interiores';

export interface ArchitecturalProject {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  summary: string;
  materials: string;
  aspect: 'wide' | 'tall' | 'square';
  images: {
    src: string;
    caption: string;
  }[];
}

export const STUDIO_INFO = {
  brandName: 'Fonseca Camargo',
  fullBrandName: 'Fonseca Camargo Arquitetos',
  discipline: 'Arquitetura e Interiores',
  tagline: 'Projetos atemporais para vidas extraordinárias.',
  whatsappNumber: '5563992974025',
  whatsappDisplay: '(63) 99297-4025',
  whatsappBaseUrl: 'https://wa.me/5563992974025',
  instagramUrl: 'https://www.instagram.com/fonsecacamargoarquitetos/',
  instagramHandle: '@fonsecacamargoarquitetos',
  emblemImage: './assets/aistudio/imagem_dos_arquitetos_imagem_principal_3025f594.jpeg',
  teamPortraitImage: './assets/aistudio/IMG_Wiltton_E_Carleane_Juntos_a00a87c0.jpg',
  architects: [
    {
      name: 'Wiltton Fonseca',
      role: 'Arquiteto e Urbanista',
      handle: '@arqwilttonfonseca',
      instagram: 'https://www.instagram.com/arqwilttonfonseca/',
    },
    {
      name: 'Carleane Camargo Fonseca',
      role: 'Arquiteta e Designer de Interiores',
      handle: '@arqcarleanecamargo',
      instagram: 'https://www.instagram.com/arqcarleanecamargo/',
    },
  ],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    'Olá! Gostaria de agendar uma reunião com a Fonseca Camargo Arquitetos.';
  return `${STUDIO_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  {
    src: './assets/aistudio/655681452_18084627953603093_7659966117603794118_n_9a0a6223.jpg',
    title: 'Residência Travertino & Brise',
    category: 'Arquitetura Residencial',
  },
  {
    src: './assets/aistudio/655464692_18069317921278236_1119286652467381619_n_dd42c58a.jpg',
    title: 'Residência Muxarabi & Concreto',
    category: 'Arquitetura Residencial',
  },
  {
    src: './assets/aistudio/643553684_17987744099783104_4920452976947923977_n_3bb24dca.jpg',
    title: 'Pavilhão Madeira & Piscina',
    category: 'Lazer & Paisagismo',
  },
  {
    src: './assets/aistudio/631678023_18399301327182303_2629933953692679273_n_0c6a0f72.jpg',
    title: 'Residência Reflexo Noturno',
    category: 'Obra Executada',
  },
  {
    src: './assets/aistudio/650916513_17971061093862453_3222728915045243113_n_5d09b220.jpg',
    title: 'Casa Mirante Subterrâneo',
    category: 'Arquitetura Residencial',
  },
  {
    src: './assets/aistudio/649477299_18002922683902761_5291132690316796850_n_7abebb9d.jpg',
    title: 'Residência Pórtico Imperial',
    category: 'Arquitetura Residencial',
  },
];

export const PORTFOLIO_PROJECTS: ArchitecturalProject[] = [
  {
    id: 'travertino-brise',
    index: '01',
    title: 'Residência Travertino & Brise',
    category: 'Residencial',
    summary:
      'Volumetria horizontal marcada por grandes panos de vidro, lâminas de travertino natural e muxarabis articulados que filtram a luz do entardecer.',
    materials: 'Travertino Romano · Madeira Cumaru · Vidro Temperado',
    aspect: 'wide',
    images: [
      {
        src: './assets/aistudio/655681452_18084627953603093_7659966117603794118_n_9a0a6223.jpg',
        caption: 'Fachada ao crepúsculo com iluminação cênica nos degraus e muxarabis',
      },
      {
        src: './assets/aistudio/655077760_18100524460937140_6546503971801851715_n_4f5b4353.jpg',
        caption: 'Perspectiva diurna destacando a pureza dos planos em pedra natural',
      },
    ],
  },
  {
    id: 'pedra-balanco',
    index: '02',
    title: 'Casa Pedra & Balanço',
    category: 'Residencial',
    summary:
      'Cobertura em balanço generoso com pergolado vazado que desenha sombras geométricas sobre a pedra rústica e os jardins suspensos.',
    materials: 'Pedra Moledo · Concreto Aparente · Ripado em Madeira',
    aspect: 'tall',
    images: [
      {
        src: './assets/aistudio/650874557_18074135906545600_6681777622131540720_n_bbd03534.jpg',
        caption: 'Composição frontal em dois pavimentos com jardim suspenso',
      },
      {
        src: './assets/aistudio/496024432_4002381243360965_6551316630563653398_n_caa27a4a.jpg',
        caption: 'Detalhe construtivo da laje vazada e encontro com a pedra natural',
      },
    ],
  },
  {
    id: 'pavilhao-madeira',
    index: '03',
    title: 'Pavilhão Madeira & Piscina',
    category: 'Lazer & Paisagismo',
    summary:
      'Residência térrea em L abraçando o espelho d’água, com beirais contínuos revestidos em madeira quente e integração plena entre gourmet e jardim.',
    materials: 'Forro em Madeira · Pedra Natural · Deck Térmico',
    aspect: 'wide',
    images: [
      {
        src: './assets/aistudio/643553684_17987744099783104_4920452976947923977_n_3bb24dca.jpg',
        caption: 'Área de lazer integrada ao deck e à piscina de borda contínua',
      },
      {
        src: './assets/aistudio/619897558_18047765483705380_8291310007352513455_n_b1afae92.jpg',
        caption: 'Fachada principal térrea com amplo beiral amadeirado',
      },
    ],
  },
  {
    id: 'muxarabi-concreto',
    index: '04',
    title: 'Residência Muxarabi & Concreto',
    category: 'Residencial',
    summary:
      'Equilíbrio entre a sobriedade do concreto aparente e a leveza da trama em madeira, garantindo privacidade, ventilação cruzada e acolhimento.',
    materials: 'Concreto Aparente · Muxarabi · Iluminação Linear',
    aspect: 'square',
    images: [
      {
        src: './assets/aistudio/655464692_18069317921278236_1119286652467381619_n_dd42c58a.jpg',
        caption: 'Fachada iluminada com degraus flutuantes em LED quente',
      },
      {
        src: './assets/aistudio/621561099_18084701953920301_565670902499553500_n_cabd698f.jpg',
        caption: 'Envoltória completa em muxarabi voltada para o paisagismo',
      },
    ],
  },
  {
    id: 'mirante-subterraneo',
    index: '05',
    title: 'Casa Mirante Subterrâneo',
    category: 'Residencial',
    summary:
      'Garagem escavada em pedra natural sustenta um volume social envidraçado que flutua sobre o terreno com iluminação intimista.',
    materials: 'Vidro Panorâmico · Madeira Ripada · Pedra Rústica',
    aspect: 'square',
    images: [
      {
        src: './assets/aistudio/650916513_17971061093862453_3222728915045243113_n_5d09b220.jpg',
        caption: 'Pavimento social suspenso sobre acesso subterrâneo iluminado',
      },
    ],
  },
  {
    id: 'reflexo-noturno',
    index: '06',
    title: 'Residência Reflexo Noturno',
    category: 'Residencial',
    summary:
      'Obra concluída de pé-direito duplo com pórtico imponente em linha contemporânea, forro em madeira e espelho d’água refletivo.',
    materials: 'Pé-Direito Duplo · Forro Amadeirado · Esquadrias Minimalistas',
    aspect: 'tall',
    images: [
      {
        src: './assets/aistudio/631678023_18399301327182303_2629933953692679273_n_0c6a0f72.jpg',
        caption: 'Fotografia ao entardecer com reflexo na piscina',
      },
    ],
  },
  {
    id: 'portico-imperial',
    index: '07',
    title: 'Residência Pórtico Imperial',
    category: 'Residencial',
    summary:
      'Releitura contemporânea de traços clássicos em mármore claro, pilares estriados e planos horizontais sobrepostos com iluminação arquitetônica.',
    materials: 'Mármore Bege Bahia · Pilares Canelados · Pedra Natural',
    aspect: 'wide',
    images: [
      {
        src: './assets/aistudio/649477299_18002922683902761_5291132690316796850_n_7abebb9d.jpg',
        caption: 'Fachada monumental com pórtico de entrada em pé-direito duplo',
      },
    ],
  },
  {
    id: 'horizonte-borda-infinita',
    index: '08',
    title: 'Casa Horizonte & Borda Infinita',
    category: 'Lazer & Paisagismo',
    summary:
      'Piscina em balanço revestida em pedra esmeralda que se projeta sobre o muro de arrimo, criando continuidade visual com a paisagem.',
    materials: 'Hijau Esmeralda · Muro em Pedra · Vidro e Concreto',
    aspect: 'tall',
    images: [
      {
        src: './assets/aistudio/502991276_619129157493821_6408134003153084030_n_c41c7cd5.jpg',
        caption: 'Borda infinita suspensa sobre jardim tropical',
      },
    ],
  },
  {
    id: 'atelier-jessika-leal',
    index: '09',
    title: 'Atelier & Consultório Jéssika Leal',
    category: 'Interiores',
    summary:
      'Interiores corporativos de alta sofisticação com marcenaria sob medida em tons minerais, estantes suspensas em latão dourado e luz indireta.',
    materials: 'Porcelanato Mineral · Latão Escovado · Marcenaria Fosca',
    aspect: 'square',
    images: [
      {
        src: './assets/aistudio/627049854_18301373458277918_2936052091620975651_n_4f2c19ce.jpg',
        caption: 'Sala de atendimento com marcenaria linear e metais dourados',
      },
    ],
  },
];
