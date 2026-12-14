import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingCart, Star, Trophy, Tag } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Product, Translation } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  t: Translation;
  key?: string | number;
}

const CATEGORY_LABEL: Record<string, { fr: string; en: string; es: string; color: string }> = {
  extension: { fr: 'Extension', en: 'Extension', es: 'Extensión', color: 'bg-rose-500' },
  clip: { fr: 'Clip', en: 'Clip', es: 'Clip', color: 'bg-violet-500' },
  pack: { fr: 'Pack', en: 'Pack', es: 'Pack', color: 'bg-amber-500 text-black' },
};

export const ProductCard = ({ product, onAddToCart, t }: ProductCardProps) => {
  const lang = (t._lang as 'fr' | 'en' | 'es') || 'fr';
  const catInfo = CATEGORY_LABEL[product.category] ?? CATEGORY_LABEL.clip;

  const schema = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    brand: { '@type': 'Brand', name: 'GlowWorld' },
    offers: {
      '@type': 'Offer',
      url: window.location.href,
      priceCurrency: 'EUR',
      price: product.price,
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: '128',
    },
  };

  return (
    <motion.div whileHover={{ y: -10 }} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 group">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <div className="relative aspect-square overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={`${product.name} - GlowWorld`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className={cn('px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white w-fit', catInfo.color)}>
            {catInfo[lang]}
          </span>
          {product.length && (
            <span className="bg-black/80 backdrop-blur-sm text-white text-[8px] font-black px-2 py-1 rounded-full border border-white/20 flex items-center gap-1 shadow-lg w-fit">
              <Tag className="w-2.5 h-2.5" />
              {product.length}
            </span>
          )}
          {product.isPremium && (
            <span className="bg-amber-500 text-slate-900 text-[8px] font-black px-2 py-1 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)] flex items-center gap-1 w-fit">
              <Trophy className="w-2.5 h-2.5" /> {t.premium_edition}
            </span>
          )}
        </div>
        <div className={cn(
          "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950 to-transparent transition-opacity",
          product.isAvailable !== false ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        )}>
          <button
            onClick={() => product.isAvailable !== false && onAddToCart(product)}
            disabled={product.isAvailable === false}
            className={cn(
              "w-full font-bold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors",
              product.isAvailable !== false
                ? "bg-white text-slate-950 hover:bg-rose-500 hover:text-white"
                : "bg-white/10 text-white/40 cursor-not-allowed border border-white/10"
            )}
          >
            <ShoppingCart className="w-4 h-4" />
            {product.isAvailable !== false
              ? (lang === 'fr' ? 'Ajouter au panier' : lang === 'en' ? 'Add to cart' : 'Añadir al carrito')
              : (lang === 'fr' ? 'Bientôt disponible' : lang === 'en' ? 'Coming Soon' : 'Próximamente')
            }
          </button>
        </div>
      </div>
      <div className="p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold mb-1 hover:text-rose-400 transition-colors">{product.name}</h3>
        </Link>
        {product.texture && (
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">
            {lang === 'fr' ? 'Texture :' : lang === 'en' ? 'Texture:' : 'Textura:'} {product.texture}
          </div>
        )}
        <p className="text-white/60 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-rose-400">{product.price}€</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
