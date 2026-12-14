import { Link } from 'react-router-dom';
import type { Product, Translation } from '../types';
import { PRODUCTS } from '../constants';

interface HomePageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const HomePage = ({ onAddToCart, t }: HomePageProps) => {
  const bestsellers = PRODUCTS.slice(0, 3);

  return (
    <div style={{ backgroundColor: '#FDFAF6' }}>
      {/* Hero section */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 text-center md:text-left">
          <h1
            className="text-5xl md:text-7xl leading-none mb-2"
            style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
          >
            {t.hero_title}
          </h1>
          <h2
            className="text-4xl md:text-5xl leading-none mb-6"
            style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#C8785A' }}
          >
            {t.hero_subtitle}
          </h2>
          <p className="text-base md:text-lg mb-8 max-w-md" style={{ color: '#6B5B4E' }}>
            {t.hero_desc}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <Link
              to="/catalog"
              className="inline-block px-6 py-3 rounded-lg text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#C8785A' }}
            >
              {t.hero_cta}
            </Link>
            <a
              href="#how-it-works"
              className="inline-block px-6 py-3 rounded-lg font-semibold text-sm border transition-colors hover:bg-black/5"
              style={{ color: '#C8785A', borderColor: '#C8785A' }}
            >
              {t.hero_demo}
            </a>
          </div>
        </div>

        {/* Placeholder image */}
        <div
          className="flex-1 w-full max-w-md h-72 md:h-96 rounded-2xl flex items-center justify-center text-white font-medium text-sm"
          style={{ background: 'linear-gradient(135deg, #D4A574, #C8785A)' }}
        >
          Photo produit à venir
        </div>
      </section>

      {/* Trust badges */}
      <section className="border-y py-6" style={{ borderColor: '#E8E0D8' }}>
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-6 text-center">
          {[
            { icon: '🚚', label: 'Livraison offerte' },
            { icon: '🔒', label: 'Paiement sécurisé' },
            { icon: '↩️', label: 'Retour 30 jours' },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-sm font-medium" style={{ color: '#6B5B4E' }}>
              <span className="text-lg">{badge.icon}</span>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2
          className="text-3xl md:text-4xl mb-10 text-center"
          style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
        >
          Bestsellers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {bestsellers.map((product) => (
            <div
              key={product.id}
              className="rounded-xl overflow-hidden border"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#E8E0D8' }}
            >
              {/* Placeholder */}
              <div
                className="h-48 flex items-center justify-center text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #D4A574, #C8785A)' }}
              >
                Photo produit à venir
              </div>
              <div className="p-4">
                {product.isPremium && (
                  <span
                    className="text-xs font-semibold text-white px-2 py-0.5 rounded mb-2 inline-block"
                    style={{ backgroundColor: '#8B6F5C' }}
                  >
                    PREMIUM
                  </span>
                )}
                <h3 className="font-semibold text-sm mb-1" style={{ color: '#1A1A1A' }}>
                  {product.name[t._lang as 'fr' | 'en' | 'es'] ?? product.name.fr}
                </h3>
                <p className="text-sm mb-3" style={{ color: '#6B5B4E' }}>
                  {product.price.toFixed(2)} €
                </p>
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full py-2 rounded-lg text-white text-sm font-medium transition-opacity hover:opacity-90"
                  style={{ backgroundColor: '#C8785A' }}
                >
                  Ajouter au panier
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/catalog"
            className="inline-block px-6 py-3 rounded-lg border font-medium text-sm transition-colors hover:bg-black/5"
            style={{ color: '#C8785A', borderColor: '#C8785A' }}
          >
            Voir toute la collection
          </Link>
        </div>
      </section>
    </div>
  );
};
