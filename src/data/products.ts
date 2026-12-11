import { Product } from '../types';

export const BAKERY_INFO = {
  name: 'Horrana, Produtos Artesanais',
  tagline: 'Simples, artesanal, irresistível.',
  motto: 'Simples, artesanal, irresistível.',
  defaultPhone: '5583999658957', // Formato DDI+DDD+Numero
  phoneFormatted: '(83) 99965-8957',
  address: 'Eng. Abelardo de Oliveira Lobo, 360 - Gramame - João Pessoa, PB',
  hours: 'Terça a Sábado: 07h30 às 18h00',
  closedDays: 'Segundas-feiras fechado para alimentação do levain',
  instagram: '@flaviia.horrana',
};

export const CATEGORIES = [
  { id: 'todos', label: 'Todos os Pães' },
  { id: 'recheados', label: 'Pães Recheados Salgados (R$ 18,00)' },
  { id: 'doces', label: 'Pães Recheados Doces (R$ 22,00)' },
  { id: 'paes', label: 'Pão Brioche & Pão Caixa' },
] as const;

export const PRODUCTS: Product[] = [
  // 1. Pão Brioche
  {
    id: 'pao-brioche',
    name: 'Pão Brioche Artesanal',
    category: 'paes',
    categoryLabel: 'Massa Especial & Macia',
    price: 24.0,
    description: 'Pão brioche fofíssimo e dourado, massa levemente amanteigada com textura aveludada que derrete na boca. Ideal para o café da manhã ou hambúrgueres gourmet.',
    weightOrPortion: '600g a 700g',
    fermentationTime: 'Fermentação lenta de 24h',
    badge: 'Destaque da Casa',
    imageUrl: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Farinha de trigo especial', 'Manteiga', 'Gemas caipiras', 'Leite integral', 'Açúcar cristal e sal'],
    visualTheme: {
      bgGradient: 'from-[#FFF8EB] via-[#F8EED6] to-[#EADBC0]',
      crustAccent: '#B86F24',
      crumbTone: '#FFFBF2',
      iconType: 'bread',
    },
  },

  // 2. Pão Caixa (Artesanal Tradicional)
  {
    id: 'pao-caixa-tradicional',
    name: 'Pão Caixa Artesanal Tradicional',
    category: 'paes',
    categoryLabel: 'Pão Tradicional de Forma',
    price: 14.0,
    description: 'Pão de caixa artesanal com miolo super macio, estruturado e casquinha fina. Perfeito para torradas, sanduíches do dia a dia e misto-quente.',
    weightOrPortion: '600g a 700g',
    fermentationTime: 'Fermentação natural de 24h',
    badge: 'O Queridinho do Café',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Farinha de trigo selecionada', 'Água mineral', 'Manteiga', 'Fermento biológico', 'Açúcar e sal'],
    visualTheme: {
      bgGradient: 'from-[#FAF3E8] via-[#EFE5D3] to-[#DFD0BA]',
      crustAccent: '#8C522B',
      crumbTone: '#FFFDF9',
      iconType: 'bread',
    },
  },

  // 3. Pão Recheado: Três Queijos (Salgado R$ 18,00)
  {
    id: 'pao-recheado-tres-queijos',
    name: 'Pão Recheado Três Queijos',
    category: 'recheados',
    categoryLabel: 'Sabor Salgado',
    price: 18.0,
    description: 'Recheio farto e super cremoso combinando queijo coalho regional, queijo mussarela bem derretido e requeijão cremoso especial, envolvidos em massa dourada.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa fresca do dia',
    badge: 'Top de Vendas',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa artesanal macia', 'Queijo coalho', 'Queijo mussarela', 'Requeijão cremoso tipo catupiry', 'Pincelado com gema'],
    visualTheme: {
      bgGradient: 'from-[#FFF7ED] via-[#FCE8D5] to-[#F3D5BC]',
      crustAccent: '#A34E1E',
      crumbTone: '#FFFBF5',
      iconType: 'stuffed',
    },
  },

  // 4. Pão Recheado: Dueto Cremoso (Salgado R$ 18,00)
  {
    id: 'pao-recheado-dueto-cremoso',
    name: 'Pão Recheado Dueto Cremoso',
    category: 'recheados',
    categoryLabel: 'Sabor Salgado',
    price: 18.0,
    description: 'O clássico irresistível: presunto fatiado de qualidade, queijo e mussarela derretida em abundância dentro de uma casca brilhante e bem assada.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa artesanal fresca',
    badge: 'Favorito de Todos',
    imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa artesanal', 'Presunto selecionado', 'Queijo mussarela', 'Queijo prato', 'Orégano aromático'],
    visualTheme: {
      bgGradient: 'from-[#FDF4EA] via-[#F7E5D1] to-[#EDCEB6]',
      crustAccent: '#9A461E',
      crumbTone: '#FFF9F2',
      iconType: 'stuffed',
    },
  },

  // 5. Pão Recheado: Toque Defumado (Salgado R$ 18,00)
  {
    id: 'pao-recheado-toque-defumado',
    name: 'Pão Recheado Toque Defumado',
    category: 'recheados',
    categoryLabel: 'Sabor Salgado',
    price: 18.0,
    description: 'Calabresa defumada artesanal bem temperada com toque de cebola e ervas finas, equilibrada com a maciez aconchegante da massa artesanal Horrana.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa fresca do dia',
    badge: 'Sabor Marcante',
    imageUrl: 'https://images.unsplash.com/photo-1541288097308-7b8e3f58c4c6?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa artesanal', 'Calabresa defumada em pedacinhos', 'Cebola fresca dourada', 'Orégano', 'Azeite'],
    visualTheme: {
      bgGradient: 'from-[#FBF0E4] via-[#F2DFCC] to-[#E5CBB2]',
      crustAccent: '#8E3F17',
      crumbTone: '#FFF7EE',
      iconType: 'stuffed',
    },
  },

  // 6. Pão Recheado: Frango Supremo (Salgado R$ 18,00)
  {
    id: 'pao-recheado-frango-supremo',
    name: 'Pão Recheado Frango Supremo',
    category: 'recheados',
    categoryLabel: 'Sabor Salgado',
    price: 18.0,
    description: 'Frango desfiado ultra cremoso, preparado com tempero caseiro especial e requeijão, envolvido na massa fofinha com acabamento em treliça artesanal.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa artesanal fresca',
    badge: 'Super Recheado',
    imageUrl: 'https://images.unsplash.com/photo-1579697096985-41fe1430e5df?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa artesanal', 'Frango desfiado suculento', 'Requeijão cremoso', 'Ervas frescas', 'Gergelim'],
    visualTheme: {
      bgGradient: 'from-[#FAF3E8] via-[#EFE2CD] to-[#E3D1B4]',
      crustAccent: '#9E6433',
      crumbTone: '#FFFFFF',
      iconType: 'stuffed',
    },
  },

  // 7. Pão Recheado Doce: Nutella com Ricota (Doce R$ 22,00)
  {
    id: 'pao-recheado-nutella-ricota',
    name: 'Pão Recheado de Nutella com Ricota',
    category: 'doces',
    categoryLabel: 'Sabor Doce Especial',
    price: 22.0,
    description: 'Aveludado e irresistível: Nutella original cremosa combinada harmoniosamente com suave creme de ricota artesanal. O contraste perfeito entre o doce e a suavidade.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa doce artesanal',
    badge: 'Sobremesa Irresistível',
    imageUrl: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa fofa artesanal', 'Nutella original Ferrero', 'Creme de ricota fresca', 'Açúcar de confeiteiro'],
    visualTheme: {
      bgGradient: 'from-[#F7EFE7] via-[#ECDDD2] to-[#DFC6B8]',
      crustAccent: '#5C3119',
      crumbTone: '#FFFBF9',
      iconType: 'cake',
    },
  },

  // 8. Pão Recheado Doce: Pão Cuca Doce de Leite (Doce R$ 22,00)
  {
    id: 'pao-recheado-pao-cuca',
    name: 'Pão Cuca com Doce de Leite',
    category: 'doces',
    categoryLabel: 'Sabor Doce com Farofa Crocante',
    price: 22.0,
    description: 'Massa doce super fofinha, recheada generosamente com doce de leite cremoso e coroada com a tradicional farofa doce crocante com canela que derrete na boca.',
    weightOrPortion: '450g a 500g',
    fermentationTime: 'Massa doce artesanal',
    badge: 'Receita Afetiva',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    ingredients: ['Massa artesanal doce', 'Doce de leite cremoso', 'Farofa crocante com manteiga', 'Canela e açúcar cristal'],
    visualTheme: {
      bgGradient: 'from-[#FAF2E8] via-[#EFE2CE] to-[#E2CEB2]',
      crustAccent: '#824823',
      crumbTone: '#FFFDF8',
      iconType: 'cake',
    },
  },
];

export const TESTIMONIALS = [
  {
    name: 'Dra. Mariana Vasconcellos',
    role: 'Cliente assídua · João Pessoa',
    text: 'O Pão Brioche e o Pão de Caixa da Horrana mudaram a rotina dos nossos cafés da manhã. A massa é incrivelmente macia e o sabor da fermentação natural de 24h é incomparável.',
    rating: 5,
    favoriteItem: 'Pão Brioche Fermentação 24h',
  },
  {
    name: 'Rodrigo Albuquerque',
    role: 'Apreciador da Boa Gastronomia',
    text: 'O pão recheado de calabresa com queijo coalho e o três queijos são sensacionais! Chegam super fresquinhos, massa macia e tempero no ponto certo. O agendamento no WhatsApp funciona muito bem.',
    rating: 5,
    favoriteItem: 'Pães Recheados Salgados',
  },
  {
    name: 'Beatriz Fontes',
    role: 'Arquiteta de Interiores',
    text: 'Encomendei os pães da Horrana para um encontro de família e foi um sucesso total. A apresentação é primorosa, tudo chega cheirando a fornada fresca e o carinho no atendimento pelo WhatsApp é ímpar!',
    rating: 5,
    favoriteItem: 'Pão Cuca & Pães Recheados',
  },
];

export const BAKE_SCHEDULE = [
  {
    day: 'Terça a Sexta',
    morningBake: '07h30 — Pães Artesanais (Brioche & Pão Caixa)',
    afternoonBake: '15h30 — Pães Recheados Quentinhos (Salgados & Doces)',
  },
  {
    day: 'Sábado',
    morningBake: '08h00 — Fornada Especial Completa (Brioche, Pão Caixa e Recheados)',
    afternoonBake: '14h00 — Pães Recheados Doces & Salgados da Tarde',
  },
];
