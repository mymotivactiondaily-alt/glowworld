import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'extension-lisse-chocolat',
    name: 'Extension Clip Lisse Chocolat',
    price: 29.90,
    category: 'extension',
    length: '50 cm',
    texture: 'lisse',
    description: 'Extension lisse naturelle 50 cm, 7 clips discrets, teinte chocolat satinée.',
    features: ['50 cm', '7 clips', 'Cheveux synthétiques premium', 'Pose 2 min'],
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'extension-bouclee-doree',
    name: 'Extension Clip Bouclé Doré',
    price: 34.90,
    category: 'extension',
    length: '55 cm',
    texture: 'bouclé',
    description: 'Boucles généreuses châtain doré, volume et légèreté garantis.',
    features: ['55 cm', '8 clips', 'Effet naturel', 'Lavable'],
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'clip-frange-naturelle',
    name: 'Clip Frange Effleurement',
    price: 19.90,
    category: 'clip',
    description: "Frange postiche invisible, s'adapte à tous les types de cheveux.",
    features: ['Clip invisible', 'Coupe naturelle', 'Taille ajustable'],
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'extension-tiedye-caramel',
    name: 'Extension Tie & Dye Caramel',
    price: 32.90,
    category: 'extension',
    length: '60 cm',
    texture: 'lisse',
    description: 'Dégradé blond/caramel naturel 60 cm, tendance et polyvalent.',
    features: ['60 cm', '8 clips', 'Dégradé naturel', 'Chaleur légère'],
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'clip-chignon-express',
    name: 'Clip Chignon Express',
    price: 24.90,
    category: 'clip',
    description: 'Chignon tressé prêt à poser, maintien toute la journée.',
    features: ['Pose instantanée', 'Tresse artisanale', '1 clip renforcé'],
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'extension-ponytail-elite',
    name: 'Extension Ponytail Élite',
    price: 44.90,
    category: 'extension',
    length: '70 cm',
    texture: 'lisse',
    description: 'Queue de cheval longue premium 70 cm, maintien renforcé, effet brillant.',
    features: ['70 cm', 'Enroulement magnétique', 'Effet brillant', 'Long port'],
    image: 'https://images.unsplash.com/photo-1555430877-8aeed5eb04b8?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'clip-volume-couronne',
    name: 'Clip Volume Couronne',
    price: 39.90,
    category: 'clip',
    description: 'Demi-couronne volumisante, transforme la coiffure en 3 minutes.',
    features: ['Demi-couronne', 'Volume naturel', '5 clips fins', 'Discret'],
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400&q=80',
    isAvailable: true,
  },
  {
    id: 'pack-starter-trio',
    name: 'Pack Starter — 3 clips au choix',
    price: 54.90,
    category: 'pack',
    description: 'Idéal pour commencer : 3 clips de votre choix parmi la collection, prix réduit.',
    features: ['3 clips sélectionnés', 'Économie 15€', 'Idée cadeau', 'Emballage premium'],
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
    isAvailable: true,
  },
];


export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'extensions-quotidien',
    slug: 'extensions-quotidien',
    title: '5 façons de porter les extensions capillaires au quotidien',
    excerpt: 'Découvrez comment intégrer les extensions clip à vos coiffures du jour.',
    date: '2026-11-01',
    category: 'conseils',
    readTime: 4,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    content: `
      <h2>Les extensions clip dans votre routine beauté</h2>
      <p>Les extensions clip s'adaptent à tous les styles et toutes les occasions. Voici 5 façons de les intégrer à votre quotidien.</p>
      <h2>1. La queue de cheval volumisée</h2>
      <p>Ajoutez une extension ponytail à votre queue de cheval habituelle pour un résultat immédiatement plus dense et lumineux.</p>
      <h2>2. Les boucles naturelles amplifiées</h2>
      <p>Clipez une extension bouclée sur vos boucles existantes pour doubler le volume sans effort.</p>
      <h2>3. La frange express</h2>
      <p>Transformez votre look en 30 secondes avec une frange clip. Pas de ciseau, pas d'engagement.</p>
      <h2>4. Le chignon structuré</h2>
      <p>Un clip chignon posé en quelques secondes pour un résultat soigné même les matins pressés.</p>
      <h2>5. Le dégradé de couleur</h2>
      <p>Ajoutez une touche tie & dye à votre coiffure naturelle sans teinture, sans risque.</p>
    `,
  },
  {
    id: 'extensions-clip-vs-tissage',
    slug: 'extensions-clip-vs-tissage',
    title: 'Extensions clip vs tissage : le guide pour choisir',
    excerpt: 'Comparatif complet pour trouver la méthode adaptée à votre style de vie.',
    date: '2026-11-10',
    category: 'guide',
    readTime: 6,
    image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&q=80',
    content: `
      <h2>Deux méthodes, deux philosophies</h2>
      <p>Les extensions clip et le tissage répondent à des besoins différents. Voici comment choisir.</p>
      <h2>Extensions clip : la liberté totale</h2>
      <p>Pose et retrait en 2 minutes. Aucun engagement, aucun dommage capillaire. Idéal pour un usage ponctuel ou régulier sans contrainte.</p>
      <h2>Tissage : pour la durée</h2>
      <p>Tenu plusieurs semaines, le tissage convient aux personnes qui veulent une transformation durable. Mais il nécessite un entretien professionnel.</p>
      <h2>Notre verdict</h2>
      <p>Pour un usage quotidien sans contrainte, les extensions clip GlowWorld s'imposent. Pour une transformation longue durée, envisagez le tissage avec un professionnel.</p>
    `,
  },
  {
    id: 'poser-extension-clip',
    slug: 'poser-extension-clip',
    title: 'Comment poser une extension clip en 2 minutes',
    excerpt: 'Tutoriel étape par étape pour une pose parfaite et invisible.',
    date: '2026-11-20',
    category: 'tuto',
    readTime: 3,
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80',
    content: `
      <h2>Tutoriel pose en 4 étapes</h2>
      <p>Poser une extension clip est un geste simple qui s'apprend en quelques minutes.</p>
      <h2>Étape 1 — Préparez vos cheveux</h2>
      <p>Brossez vos cheveux et séparez une section à l'endroit où vous souhaitez ajouter du volume ou de la longueur.</p>
      <h2>Étape 2 — Ouvrez les clips</h2>
      <p>Faites glisser le loquet de chaque clip pour l'ouvrir. Les clips GlowWorld s'ouvrent d'une simple pression.</p>
      <h2>Étape 3 — Positionnez et clipez</h2>
      <p>Placez la weft au niveau de la séparation et fermez chaque clip en appuyant fermement. Sentez le clic de verrouillage.</p>
      <h2>Étape 4 — Mélangez</h2>
      <p>Passez vos doigts ou un peigne à grosses dents pour fondre l'extension à vos cheveux naturels.</p>
    `,
  },
  {
    id: 'longueur-extension-visage',
    slug: 'longueur-extension-visage',
    title: "Quelle longueur d'extension choisir selon son visage ?",
    excerpt: 'Guide personnalisé par morphologie pour un résultat harmonieux.',
    date: '2026-12-01',
    category: 'conseils',
    readTime: 5,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80',
    content: `
      <h2>La longueur, c'est une question de morphologie</h2>
      <p>Choisir la bonne longueur d'extension transforme votre look. Voici nos conseils par morphologie.</p>
      <h2>Visage ovale — toutes longueurs</h2>
      <p>La morphologie idéale pour les extensions. Toutes les longueurs vous conviennent, de 50 à 70 cm.</p>
      <h2>Visage rond — longueur moyenne à longue</h2>
      <p>Privilégiez 55 cm et plus pour allonger visuellement le visage. Évitez les extensions trop courtes qui accentuent la rondeur.</p>
      <h2>Visage carré — longueur 50-60 cm</h2>
      <p>Une longueur medium avec du volume sur les côtés adoucit les angles. Notre extension lisse chocolat 50 cm est idéale.</p>
      <h2>Visage en cœur — longueur longue</h2>
      <p>Les extensions 60-70 cm équilibrent le bas du visage. L'extension ponytail élite 70 cm est parfaite.</p>
    `,
  },
  {
    id: 'entretenir-extensions-clip',
    slug: 'entretenir-extensions-clip',
    title: 'Entretenir ses extensions clip : les bons gestes',
    excerpt: 'Conseils pour prolonger la durée de vie de vos extensions.',
    date: '2026-12-05',
    category: 'entretien',
    readTime: 4,
    image: 'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=600&q=80',
    content: `
      <h2>L'entretien fait toute la différence</h2>
      <p>Avec de bons gestes, vos extensions clip durent plus longtemps et conservent leur éclat.</p>
      <h2>Le lavage</h2>
      <p>Lavez vos extensions à l'eau froide avec un shampoing doux, sans sulfates. Évitez de frotter — tamponnez délicatement.</p>
      <h2>Le séchage</h2>
      <p>Séchez à l'air libre sur un support plat. Évitez le sèche-cheveux à haute température qui abîme les fibres synthétiques.</p>
      <h2>Le brossage</h2>
      <p>Brossez toujours depuis les pointes vers les racines avec une brosse à poils souples. Évitez de tirer.</p>
      <h2>Le rangement</h2>
      <p>Rangez vos extensions dans la pochette fournie, clips refermés, à l'abri de la lumière directe.</p>
    `,
  },
  {
    id: 'frange-clip-avant-apres',
    slug: 'frange-clip-avant-apres',
    title: 'Frange clip : avant/après, le changement de look le plus rapide',
    excerpt: 'Transformez votre look en 30 secondes avec une frange postiché.',
    date: '2026-12-10',
    category: 'inspiration',
    readTime: 3,
    image: 'https://images.unsplash.com/photo-1555430877-8aeed5eb04b8?w=600&q=80',
    content: `
      <h2>La frange clip : la transformation la plus rapide</h2>
      <p>Pas de ciseau, pas de coiffeur, pas de regret. La frange clip GlowWorld se pose en 30 secondes et se retire tout aussi vite.</p>
      <h2>Pour qui ?</h2>
      <p>Pour toutes celles qui rêvent d'une frange sans l'engagement. Pour tester un look avant de le confirmer chez le coiffeur. Pour varier les plaisirs selon les occasions.</p>
      <h2>Comment ça marche ?</h2>
      <p>Notre Clip Frange Effleurement se glisse dans vos cheveux naturels grâce à un clip invisible ultra-discret. Il s'adapte à toutes les textures de cheveux et se coupe facilement pour personnaliser la longueur.</p>
      <h2>L'avant/après en 30 secondes</h2>
      <p>C'est la promesse GlowWorld : un changement de look immédiat, sans contrainte et sans risque. Essayez, adoptez, réinventez-vous.</p>
    `,
  },
];
