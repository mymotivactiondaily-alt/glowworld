import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'clip-1-piece',
    name: {
      fr: 'Bandelette à clips — 1 pièce',
      en: 'Clip-in Strip — 1 Piece',
      es: 'Extensión de clip — 1 pieza',
    },
    price: 12.99,
    image: '',
    description: {
      fr: 'Idéal pour combler une zone clairsemée',
      en: 'Perfect for filling a sparse area',
      es: 'Ideal para rellenar una zona poco densa',
    },
    features: ['Cheveux naturels Remy', '1 clip large', 'Lavable', '8 teintes disponibles'],
    longDescription: 'Ajoutez de la densité exactement où vous en avez besoin...',
  },
  {
    id: 'clip-set-5',
    isPremium: true,
    name: {
      fr: 'Set 5 pièces — Volume Naturel',
      en: '5-Piece Set — Natural Volume',
      es: 'Set 5 piezas — Volumen Natural',
    },
    price: 19.99,
    image: '',
    description: {
      fr: 'Le best-seller : longueur + volume sans excès',
      en: 'The best-seller: length + volume without excess',
      es: 'El más vendido: longitud + volumen sin exceso',
    },
    features: ['5 pièces 20–30 cm', 'Pose en 5 min', 'Thermorésistant 180 °C', '10 teintes disponibles'],
  },
  {
    id: 'clip-set-8',
    name: {
      fr: 'Set 8 pièces — Transformation Complète',
      en: '8-Piece Set — Full Transformation',
      es: 'Set 8 piezas — Transformación Completa',
    },
    price: 29.99,
    image: '',
    description: {
      fr: 'Couverture totale, effet salon professionnel',
      en: 'Full coverage, professional salon effect',
      es: 'Cobertura total, efecto salón profesional',
    },
    features: ['8 pièces longueurs mixtes', '120 g', 'Anti-emmêlement', '12 teintes disponibles'],
  },
  {
    id: 'clip-balayage',
    isPremium: true,
    name: {
      fr: 'Extensions Balayage — Tie & Dye Naturel',
      en: 'Balayage Extensions — Natural Tie & Dye',
      es: 'Extensiones Balayage — Tie & Dye Natural',
    },
    price: 34.99,
    image: '',
    description: {
      fr: 'Dégradé prêt à poser, zéro décoloration',
      en: 'Ready-to-wear gradient, zero bleaching',
      es: 'Degradado listo para usar, cero decoloración',
    },
    features: ['Dégradé 2 tons', 'Racines foncées, pointes claires', '6 coloris disponibles'],
  },
  {
    id: 'ponytail-wrap',
    name: {
      fr: 'Queue de Cheval Attachée',
      en: 'Wrap-Around Ponytail',
      es: 'Cola de Caballo Envolvente',
    },
    price: 22.99,
    image: '',
    description: {
      fr: 'Queue longue et épaisse en 2 minutes',
      en: 'Long, thick ponytail in 2 minutes',
      es: 'Cola larga y abundante en 2 minutos',
    },
    features: ['Enroulement sur le vrai chignon', 'Velcro + clip', '50 cm', '8 teintes'],
  },
  {
    id: 'halo-extension',
    isPremium: true,
    name: {
      fr: 'Extension Halo — Fil Invisible',
      en: 'Halo Extension — Invisible Wire',
      es: 'Extensión Halo — Hilo Invisible',
    },
    price: 39.99,
    image: '',
    description: {
      fr: 'Aucun clip, aucune colle : fil transparent discret',
      en: 'No clips, no glue: discreet transparent wire',
      es: 'Sin clips, sin pegamento: hilo transparente discreto',
    },
    features: ['Fil ajustable', '180 g', '50 cm de longueur', '10 teintes', 'Pose en 1 min'],
    longDescription: 'Add density exactly where you need it...',
  },
  {
    id: 'clip-curly',
    isAvailable: false,
    name: {
      fr: 'Extensions Bouclées — Curl Naturel',
      en: 'Curly Extensions — Natural Curl',
      es: 'Extensiones Rizadas — Rizo Natural',
    },
    price: 24.99,
    image: '',
    description: {
      fr: 'Boucles rebondies — bientôt disponible',
      en: 'Bouncy curls — coming soon',
      es: 'Rizos con volumen — próximamente',
    },
    features: ['Boucles 3B/3C', "Résistant à l'humidité", '80 g', '4 teintes'],
  },
  {
    id: 'kit-starter',
    name: {
      fr: 'Kit Débutante Complète',
      en: 'Complete Starter Kit',
      es: 'Kit Iniciación Completo',
    },
    price: 44.99,
    image: '',
    description: {
      fr: 'Tout inclus pour commencer : extensions + soins + guide',
      en: 'Everything to start: extensions + care + guide',
      es: 'Todo incluido para empezar: extensiones + cuidados + guía',
    },
    features: ['Set 5 pièces clips', 'Peigne démêlant', 'Spray hydratant', 'Guide de pose', 'Pochette velours'],
  },
];

export const BLOG_POSTS: BlogPost[] = [];
