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
    image: '/images/clip-1-piece.jpg',
    category: 'clips',
    description: {
      fr: 'Idéal pour combler une zone clairsemée',
      en: 'Perfect for filling a sparse area',
      es: 'Ideal para rellenar una zona poco densa',
    },
    features: ['Cheveux naturels Remy', '1 clip large', 'Lavable', '8 teintes disponibles'],
    longDescription: {
      fr: "La bandelette est l'entrée parfaite dans le monde des extensions. Un seul clip large posé à la racine suffit à combler les tempes, le dessus de tête ou la nuque. En 30 secondes, personne ne voit rien sauf vous. Disponible en 8 teintes du blond doré au brun profond.",
      en: '',
      es: '',
    },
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
    category: 'clips',
    description: {
      fr: 'Le best-seller : longueur + volume sans excès',
      en: 'The best-seller: length + volume without excess',
      es: 'El más vendido: longitud + volumen sin exceso',
    },
    features: ['5 pièces 20–30 cm', 'Pose en 5 min', 'Thermorésistant 180 °C', '10 teintes disponibles'],
    longDescription: {
      fr: "Notre best-seller. Cinq bandelettes de largeurs différentes couvrent toute la tête en 5 minutes. Résultat : +40 % de volume, longueur jusqu'au milieu du dos. Idéal pour les cheveux fins à moyens qui veulent du mouvement sans surcharge.",
      en: '',
      es: '',
    },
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
    category: 'clips',
    description: {
      fr: 'Couverture totale, effet salon professionnel',
      en: 'Full coverage, professional salon effect',
      es: 'Cobertura total, efecto salón profesional',
    },
    features: ['8 pièces longueurs mixtes', '120 g', 'Anti-emmêlement', '12 teintes disponibles'],
    longDescription: {
      fr: "Pour celles qui veulent le vrai résultat salon. Huit pièces 120 g assurent une couverture totale de la nuque aux tempes. Thermorésistant 180 °C : vous pouvez lisser ou boucler après la pose sans abîmer la fibre.",
      en: '',
      es: '',
    },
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
    category: 'special',
    description: {
      fr: 'Dégradé prêt à poser, zéro décoloration',
      en: 'Ready-to-wear gradient, zero bleaching',
      es: 'Degradado listo para usar, cero decoloración',
    },
    features: ['Dégradé 2 tons', 'Racines foncées, pointes claires', '6 coloris disponibles'],
    longDescription: {
      fr: "Le dégradé prêt à poser. Racines châtain naturel, pointes caramel ou blond sablé selon le coloris choisi. Zéro décoloration, zéro risque pour vos vrais cheveux. L'effet balayage coûte normalement 150 € en salon.",
      en: '',
      es: '',
    },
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
    category: 'accessoires',
    description: {
      fr: 'Queue longue et épaisse en 2 minutes',
      en: 'Long, thick ponytail in 2 minutes',
      es: 'Cola larga y abundante en 2 minutos',
    },
    features: ['Enroulement sur le vrai chignon', 'Velcro + clip', '50 cm', '8 teintes'],
    longDescription: {
      fr: "Attachez votre chignon en 2 secondes, enroulez la queue autour et fixez le velcro invisible. Résultat : une queue de 50 cm, dense et brillante, sans traction sur le cuir chevelu. Parfaite pour la journée au bureau comme pour la soirée.",
      en: '',
      es: '',
    },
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
    category: 'special',
    description: {
      fr: 'Aucun clip, aucune colle : fil transparent discret',
      en: 'No clips, no glue: discreet transparent wire',
      es: 'Sin clips, sin pegamento: hilo transparente discreto',
    },
    features: ['Fil ajustable', '180 g', '50 cm de longueur', '10 teintes', 'Pose en 1 min'],
    longDescription: {
      fr: "Aucun clip, aucune colle, aucune traction. Le fil transparent ajustable se glisse sous vos cheveux comme un diadème invisible. 180 g de cheveux Remy tombent naturellement sur vos épaules en moins d'une minute. Notre produit le plus simple à poser.",
      en: '',
      es: '',
    },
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
    category: 'special',
    description: {
      fr: 'Boucles rebondies — bientôt disponible',
      en: 'Bouncy curls — coming soon',
      es: 'Rizos con volumen — próximamente',
    },
    features: ['Boucles 3B/3C', "Résistant à l'humidité", '80 g', '4 teintes'],
    longDescription: {
      fr: "Bientôt disponible. Des boucles 3B/3C résistantes à l'humidité, pour harmoniser vos cheveux naturellement frisés avec des extensions qui suivent le même mouvement. Disponible en 4 teintes : noir, brun, châtain roux, châtain naturel.",
      en: '',
      es: '',
    },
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
    category: 'kits',
    description: {
      fr: 'Tout inclus pour commencer : extensions + soins + guide',
      en: 'Everything to start: extensions + care + guide',
      es: 'Todo incluido para empezar: extensiones + cuidados + guía',
    },
    features: ['Set 5 pièces clips', 'Peigne démêlant', 'Spray hydratant', 'Guide de pose', 'Pochette velours'],
    longDescription: {
      fr: "Tout ce qu'il faut pour poser ses premières extensions sans erreur : un set 5 pièces dans votre teinte, un peigne démêlant, un spray hydratant protecteur, un guide de pose illustré (PDF + vidéo QR code) et une pochette velours pour ranger. Cadeau idéal, packaging soigné.",
      en: '',
      es: '',
    },
  },
  {
    id: 'ponytail-wrap-long',
    name: {
      fr: 'Queue de Cheval XXL — 65 cm',
      en: 'XXL Wrap-Around Ponytail — 65 cm',
      es: 'Cola de Caballo XXL — 65 cm',
    },
    price: 27.99,
    image: '',
    category: 'accessoires',
    description: {
      fr: 'La queue ultra-longue pour les soirées.',
      en: 'The ultra-long ponytail for evenings.',
      es: 'La cola ultralarga para las noches.',
    },
    features: ['65 cm de longueur', '80 g', 'Velcro + clip renforcé', '6 teintes disponibles'],
    longDescription: {
      fr: "Quand la queue standard ne suffit pas. Cette version XXL descend jusqu'au bas du dos pour les looks dramatiques de soirée, concerts ou mariages. Clip renforcé qui tient toute la nuit. Effet Rapunzel garanti.",
      en: '',
      es: '',
    },
  },
  {
    id: 'clip-set-balayage-roux',
    isPremium: true,
    name: {
      fr: 'Set Balayage Roux — Ambiance Automne',
      en: 'Auburn Balayage Set — Autumn Mood',
      es: 'Set Balayage Rojo — Ambiente Otoño',
    },
    price: 36.99,
    image: '',
    category: 'special',
    description: {
      fr: 'Dégradé roux cuivré, posé en 5 minutes.',
      en: 'Copper auburn gradient, done in 5 minutes.',
      es: 'Degradado cobrizo, listo en 5 minutos.',
    },
    features: ['5 pièces dégradé cuivré', 'Racines brun foncé', 'Pointes roux-dorées', 'Thermorésistant 180 °C'],
    longDescription: {
      fr: "Pour les brunes qui rêvent d'un roux cuivré sans décoloration agressive. Cinq pièces racines brun foncé aux pointes roux-dorées, en accord avec les tendances automne-hiver. Se marie parfaitement avec les cheveux naturellement foncés.",
      en: '',
      es: '',
    },
  },
];

export const BLOG_POSTS: BlogPost[] = [];
