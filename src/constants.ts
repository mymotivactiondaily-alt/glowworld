import { Product, BlogPost } from './types';

export const REGULAR_PRICE = 24.99;
export const LAUNCH_PRICE = 19.99;
export const LAUNCH_OFFER_ACTIVE = true;

export const PRODUCTS: Product[] = [
  {
    id: 'clip-extension-1',
    isPremium: true,
    name: {
      fr: 'Extensions à Clips Naturelles — Collection Lumière',
      en: 'Natural Clip-In Extensions — Light Collection',
      es: 'Extensiones con Clips Naturales — Colección Luz',
    },
    price: LAUNCH_OFFER_ACTIVE ? LAUNCH_PRICE : REGULAR_PRICE,
    image: '',
    isAvailable: true,
    description: {
      fr: 'Extensions à clips 100 % naturelles, pose en 5 minutes.',
      en: '100% natural clip-in extensions, applied in 5 minutes.',
      es: 'Extensiones con clips 100 % naturales, aplicación en 5 minutos.',
    },
    features: ['Cheveux naturels Remy', 'Pose sans colle', 'Lavables et recoiffables', 'Disponible en 10 teintes'],
    longDescription: 'Des extensions à clips légères et confortables pour transformer votre coiffure en un instant.',
  },
  {
    id: 'clip-extension-2',
    name: {
      fr: 'Extensions à Clips Volumineuses — Collection Éclat',
      en: 'Voluminous Clip-In Extensions — Glow Collection',
      es: 'Extensiones con Clips Voluminosas — Colección Brillo',
    },
    price: LAUNCH_OFFER_ACTIVE ? LAUNCH_PRICE : REGULAR_PRICE,
    image: '',
    isAvailable: true,
    description: {
      fr: 'Volume et brillance maximaux pour des cheveux spectaculaires.',
      en: 'Maximum volume and shine for spectacular hair.',
      es: 'Volumen y brillo máximos para un cabello espectacular.',
    },
    features: ['Double épaisseur', 'Anti-cassure', 'Thermoresistant jusqu\'à 180°C', '8 pièces par set'],
    longDescription: 'Pour celles qui veulent du volume et de l\'éclat immédiatement, sans compromis.',
  },
  {
    id: 'clip-extension-3',
    name: {
      fr: 'Kit Extensions Complet — Glowworld Hair Starter',
      en: 'Complete Extension Kit — Glowworld Hair Starter',
      es: 'Kit de Extensiones Completo — Glowworld Hair Starter',
    },
    price: LAUNCH_OFFER_ACTIVE ? LAUNCH_PRICE : REGULAR_PRICE,
    image: '',
    isAvailable: false,
    description: {
      fr: 'Tout ce qu\'il faut pour commencer : extensions + accessoires.',
      en: 'Everything you need to get started: extensions + accessories.',
      es: 'Todo lo que necesitas para empezar: extensiones + accesorios.',
    },
    features: ['Set 10 pièces clips', 'Peigne à dents larges', 'Guide de pose inclus', 'Pochette de rangement'],
    longDescription: 'Le kit idéal pour débuter avec les extensions capillaires Glowworld Hair.',
  },
];

export const BLOG_POSTS: BlogPost[] = [];
