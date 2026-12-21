import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'clip-1-piece',
    name: {
      fr: 'Bandelette à clips — 1 pièce',
      en: 'Clip-in Strip — 1 Piece',
      es: 'Extensión de clip — 1 pieza',
    },
    material: 'remy',
    isAvailable: false,
    price: null,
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
      fr: 'Set 5 pièces — Volume au quotidien',
      en: '5-Piece Set — Everyday Volume',
      es: 'Set 5 piezas — Volumen diario',
    },
    material: 'synthetic',
    price: 24.99,
    image: '',
    category: 'clips',
    description: {
      fr: 'Longueur et volume, sans excès',
      en: 'Length and volume, without excess',
      es: 'Longitud y volumen, sin exceso',
    },
    features: ['5 pièces 20–30 cm', 'Pose en 5 min', 'Fibre synthétique thermorésistante', '10 teintes disponibles'],
    longDescription: {
      fr: 'Cinq bandelettes de largeurs différentes couvrent la tête en 5 minutes. Du volume et de la longueur, sans excès. Idéal pour les cheveux fins à moyens. Fibre synthétique thermorésistante : ne contient pas de cheveux humains.',
      en: 'Five wefts in different widths cover the head in 5 minutes. Volume and length, without excess. Ideal for fine to medium hair. Heat-resistant synthetic fibre: contains no human hair.',
      es: 'Cinco bandas de distintos anchos cubren la cabeza en 5 minutos. Volumen y largo, sin exceso. Ideal para cabello de fino a medio. Fibra sintética termorresistente: no contiene cabello humano.',
    },
  },
  {
    id: 'clip-set-8',
    name: {
      fr: 'Set 8 pièces — Transformation Complète',
      en: '8-Piece Set — Full Transformation',
      es: 'Set 8 piezas — Transformación Completa',
    },
    material: 'remy',
    isAvailable: false,
    price: null,
    image: '',
    category: 'clips',
    description: {
      fr: 'Couverture totale, effet salon professionnel',
      en: 'Full coverage, professional salon effect',
      es: 'Cobertura total, efecto salón profesional',
    },
    features: ['Cheveux naturels Remy', '8 pièces longueurs mixtes', '120 g', '12 teintes disponibles'],
    longDescription: {
      fr: 'Pour celles qui veulent un résultat salon. Huit pièces, 120 g, couvrent de la nuque aux tempes. Cheveux naturels Remy.',
      en: 'For a salon-style result. Eight pieces, 120 g, cover from the nape to the temples. Remy human hair.',
      es: 'Para un resultado de salón. Ocho piezas, 120 g, cubren desde la nuca hasta las sienes. Cabello natural Remy.',
    },
  },
  {
    id: 'clip-balayage',
    isPremium: true,
    name: {
      fr: 'Extensions Balayage — Tie & Dye Fondu',
      en: 'Balayage Extensions — Soft Tie & Dye',
      es: 'Extensiones Balayage — Tie & Dye Suave',
    },
    material: 'remy',
    isAvailable: false,
    price: null,
    image: '',
    category: 'special',
    description: {
      fr: 'Dégradé prêt à poser, zéro décoloration',
      en: 'Ready-to-wear gradient, zero bleaching',
      es: 'Degradado listo para usar, cero decoloración',
    },
    features: ['Dégradé 2 tons', 'Racines foncées, pointes claires', '6 coloris disponibles'],
    longDescription: {
      fr: 'Le dégradé prêt à poser. Racines châtain, pointes caramel ou blond sablé selon le coloris choisi. Aucune décoloration de vos cheveux. Cheveux naturels Remy.',
      en: 'A ready-to-wear gradient. Brown roots, caramel or sandy blonde ends depending on the shade you choose. No bleaching of your own hair. Remy human hair.',
      es: 'El degradado listo para usar. Raíces castañas, puntas caramelo o rubio arena según el tono elegido. Sin decolorar su cabello. Cabello natural Remy.',
    },
  },
  {
    id: 'ponytail-wrap',
    name: {
      fr: 'Queue de Cheval Attachée',
      en: 'Wrap-Around Ponytail',
      es: 'Cola de Caballo Envolvente',
    },
    material: 'synthetic',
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
    material: 'synthetic',
    price: 39.99,
    image: '',
    category: 'special',
    description: {
      fr: 'Aucun clip, aucune colle : fil transparent discret',
      en: 'No clips, no glue: discreet transparent wire',
      es: 'Sin clips, sin pegamento: hilo transparente discreto',
    },
    features: ['Fibre synthétique thermorésistante', 'Fil ajustable', '180 g', '50 cm de longueur', '10 teintes', 'Pose en 1 min'],
    longDescription: {
      fr: "Aucun clip, aucune colle, aucune traction. Le fil transparent ajustable se glisse sous vos cheveux comme un diadème invisible. 180 g de fibre synthétique thermorésistante tombent sur vos épaules en moins d'une minute. Notre produit le plus simple à poser. Ne contient pas de cheveux humains.",
      en: 'No clips, no glue, no pulling. The adjustable transparent wire sits under your hair like an invisible headband. 180 g of heat-resistant synthetic fibre fall onto your shoulders in under a minute. Our easiest product to put on. Contains no human hair.',
      es: 'Sin clips, sin pegamento, sin tirones. El hilo transparente ajustable se coloca bajo su cabello como una diadema invisible. 180 g de fibra sintética termorresistente caen sobre sus hombros en menos de un minuto. Nuestro producto más fácil de colocar. No contiene cabello humano.',
    },
  },
  {
    id: 'clip-curly',
    isAvailable: false,
    name: {
      fr: 'Extensions Bouclées — Boucles 3B/3C',
      en: 'Curly Extensions — 3B/3C Curls',
      es: 'Extensiones Rizadas — Rizos 3B/3C',
    },
    material: 'remy',
    price: null,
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
    material: 'synthetic',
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
    material: 'synthetic',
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
    material: 'remy',
    isAvailable: false,
    price: null,
    image: '',
    category: 'special',
    description: {
      fr: 'Dégradé roux cuivré, posé en 5 minutes.',
      en: 'Copper auburn gradient, done in 5 minutes.',
      es: 'Degradado cobrizo, listo en 5 minutos.',
    },
    features: ['Cheveux naturels Remy', '5 pièces dégradé cuivré', 'Racines brun foncé', 'Pointes roux-dorées'],
    longDescription: {
      fr: "Pour les brunes qui rêvent d'un roux cuivré sans décoloration agressive. Cinq pièces racines brun foncé aux pointes roux-dorées, en accord avec les tendances automne-hiver. Se marie parfaitement avec les cheveux naturellement foncés.",
      en: '',
      es: '',
    },
  },
];

/** Achetable : en vente et avec un prix. Sert au panier, aux écrans et au serveur. */
export const isPurchasable = (p: Product): p is Product & { price: number } =>
  p.isAvailable !== false && p.price !== null;

export const BLOG_POSTS: BlogPost[] = [];
