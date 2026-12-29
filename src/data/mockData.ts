export const WHATSAPP_NUMBER = '5511999999999';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: 'Cortes' | 'Barba' | 'Combos';
  price: string;
  duration: string;
  description: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-signature',
    name: 'Corte Signature',
    category: 'Cortes',
    price: 'R$ 95',
    duration: '45 min',
    description: 'Consultoria visagista, corte na tesoura ou máquina de alta precisão, lavagem especial e finalização premium.',
    featured: true,
  },
  {
    id: 'corte-degrade',
    name: 'Skin Fade / Degradê',
    category: 'Cortes',
    price: 'R$ 85',
    duration: '45 min',
    description: 'Degradê navalhado ou na máquina com transições impecáveis e acabamento refinado.',
  },
  {
    id: 'corte-classico',
    name: 'Corte Clássico Tesoura',
    category: 'Cortes',
    price: 'R$ 100',
    duration: '50 min',
    description: 'Execução artesanal 100% na tesoura para um caimento natural e elegante.',
  },
  {
    id: 'barboterapia',
    name: 'Barboterapia Black Gold',
    category: 'Barba',
    price: 'R$ 75',
    duration: '40 min',
    description: 'Ritual com toalha quente, óleo essencial, espuma cremosa, navalha de precisão e massagem facial relaxante.',
    featured: true,
  },
  {
    id: 'design-barba',
    name: 'Design & Alinhamento',
    category: 'Barba',
    price: 'R$ 60',
    duration: '30 min',
    description: 'Modelagem simétrica dos contornos com navalha, hidratação e balm pós-barba.',
  },
  {
    id: 'combo-royal',
    name: 'Combo Black Gold',
    category: 'Combos',
    price: 'R$ 155',
    duration: '80 min',
    description: 'Corte Signature + Barboterapia completa + lavagem terapêutica e bebida cortesia.',
    featured: true,
  },
  {
    id: 'combo-express',
    name: 'Combo Executivo',
    category: 'Combos',
    price: 'R$ 130',
    duration: '60 min',
    description: 'Corte + alinhamento de barba e finalização rápida para quem tem a agenda corrida.',
  },
  {
    id: 'combo-noivo',
    name: 'Experiência VIP',
    category: 'Combos',
    price: 'R$ 240',
    duration: '110 min',
    description: 'Corte, barboterapia, limpeza facial com máscara negra, sobrancelha e atendimento exclusivo.',
  },
];

export interface BarberItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  image: string;
}

export const BARBERS: BarberItem[] = [
  {
    id: 'henrique',
    name: 'Henrique Valença',
    role: 'Master Barber & Fundador',
    experience: '12 anos de experiência',
    specialty: 'Visagismo e cortes clássicos na tesoura',
    image: '/images/barber-1.jpg',
  },
  {
    id: 'gabriel',
    name: 'Gabriel Montez',
    role: 'Senior Barber',
    experience: '8 anos de experiência',
    specialty: 'Skin fade, degradê navalhado e barboterapia',
    image: '/images/barber-2.jpg',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/gallery-1.jpg',
    title: 'Precision Skin Fade',
    category: 'Corte Masculino',
  },
  {
    id: 'g2',
    src: '/images/gallery-2.jpg',
    title: 'Ritual de Barboterapia',
    category: 'Barba & Navalha',
  },
  {
    id: 'g3',
    src: '/images/about.jpg',
    title: 'Instrumentos Premium',
    category: 'Detalhe & Tradição',
  },
  {
    id: 'g4',
    src: '/images/hero.jpg',
    title: 'Ambiente Black Gold',
    category: 'Nossa Casa',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Ricardo Almeida',
    role: 'Empresário',
    rating: 5,
    comment: 'Atendimento impecável do início ao fim. O ambiente transmite exclusividade e o corte fica perfeito por semanas.',
  },
  {
    id: 't2',
    name: 'Marcelo Tavares',
    role: 'Arquiteto',
    rating: 5,
    comment: 'A barboterapia com toalha quente é uma experiência à parte. Sem dúvida a barbearia mais sofisticada da cidade.',
  },
  {
    id: 't3',
    name: 'Eduardo Rocha',
    role: 'Advogado',
    rating: 5,
    comment: 'Pontualidade britânica, profissionais extremamente técnicos e uma atmosfera que faz toda a diferença na rotina.',
  },
];
