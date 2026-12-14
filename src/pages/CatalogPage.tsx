import type { Product, Translation } from '../types';
import { PRODUCTS } from '../constants';

interface CatalogPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const CatalogPage = ({ onAddToCart, t }: CatalogPageProps) => {
  const lang = t._lang as 'fr' | 'en' | 'es';

  return (
    <div className="max-w-6xl mx-auto px-4 py-12" style={{ backgroundColor: '#FDFAF6' }}>
      <h1
        className="text-4xl md:text-5xl mb-10 text-center"
        style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
      >
        {t.shop}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {PRODUCTS.map((product) => {
          const isAvailable = product.isAvailable !== false;
          return (
            <div
              key={product.id}
              className="rounded-xl overflow-hidden border flex flex-col"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#E8E0D8' }}
            >
              {/* Placeholder image */}
              <div
                className="h-40 md:h-52 flex items-center justify-center text-white text-xs font-medium"
                style={{ background: 'linear-gradient(135deg, #D4A574, #C8785A)' }}
              >
                Photo produit à venir
              </div>

              <div className="p-3 md:p-4 flex flex-col flex-1 gap-2">
                {/* Badges */}
                <div className="flex flex-wrap gap-1">
                  {product.isPremium && (
                    <span
                      className="text-xs font-semibold text-white px-2 py-0.5 rounded"
                      style={{ backgroundColor: '#8B6F5C' }}
                    >
                      PREMIUM
                    </span>
                  )}
                  {!isAvailable && (
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded border"
                      style={{ color: '#6B5B4E', borderColor: '#6B5B4E' }}
                    >
                      Bientôt dispo
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-sm flex-1" style={{ color: '#1A1A1A' }}>
                  {product.name[lang] ?? product.name.fr}
                </h3>

                <p className="text-xs" style={{ color: '#6B5B4E' }}>
                  {product.description[lang] ?? product.description.fr}
                </p>

                <div className="flex items-center justify-between mt-auto pt-2">
                  <span className="font-bold text-sm" style={{ color: '#1A1A1A' }}>
                    {product.price.toFixed(2)} €
                  </span>
                  <button
                    onClick={() => isAvailable && onAddToCart(product)}
                    disabled={!isAvailable}
                    className="px-3 py-1.5 rounded-lg text-white text-xs font-medium transition-opacity"
                    style={{
                      backgroundColor: isAvailable ? '#C8785A' : '#D4B5A8',
                      cursor: isAvailable ? 'pointer' : 'not-allowed',
                    }}
                  >
                    {isAvailable ? 'Ajouter' : 'Bientôt'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
