import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { cn } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import type { Product, Translation } from '../types';

type CategoryFilter = 'all' | 'extension' | 'clip' | 'pack';

interface CatalogPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const CatalogPage = ({ onAddToCart, t }: CatalogPageProps) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);
  const canonicalUrl = window.location.origin + '/catalog';

  const filters: Array<{ key: CategoryFilter; label: { fr: string; en: string; es: string } }> = [
    { key: 'all', label: { fr: 'Tous', en: 'All', es: 'Todos' } },
    { key: 'extension', label: { fr: 'Extensions', en: 'Extensions', es: 'Extensiones' } },
    { key: 'clip', label: { fr: 'Clips', en: 'Clips', es: 'Clips' } },
    { key: 'pack', label: { fr: 'Packs', en: 'Packs', es: 'Packs' } },
  ];

  const lang = (t._lang as 'fr' | 'en' | 'es') || 'fr';

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Helmet>
        <title>{t.seo_catalog_title}</title>
        <meta name="description" content={t.seo_catalog_desc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={t.seo_catalog_title} />
        <meta property="og:description" content={t.seo_catalog_desc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="mb-12">
        <h1 className="text-5xl font-black uppercase tracking-tighter mb-6">{t.shop}</h1>

        <div className="flex flex-wrap gap-4">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                'px-6 py-2 rounded-full font-bold text-sm transition-all border',
                filter === f.key ? 'bg-white text-slate-950 border-white' : 'border-white/20 hover:border-white/50',
              )}
            >
              {f.label[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} t={t} />
        ))}
      </div>
    </div>
  );
};
