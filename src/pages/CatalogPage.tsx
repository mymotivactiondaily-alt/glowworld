import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { Product, Translation } from '../types';
import { PRODUCTS } from '../constants';
import { ProductPhoto } from '../components/ProductPhoto';

interface CatalogPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

type FilterTab = 'all' | 'clips' | 'special' | 'other';

const getLongDesc = (product: Product, lang: string): string => {
  if (!product.longDescription) return '';
  if (typeof product.longDescription === 'string') return product.longDescription;
  return (product.longDescription as Record<string, string>)[lang] || '';
};

export const CatalogPage = ({ onAddToCart, t }: CatalogPageProps) => {
  // L'onglet actif vient de l'URL (?cat=) ; sans paramètre ou valeur inconnue : tout.
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat');
  const activeTab: FilterTab = cat === 'clips' || cat === 'special' || cat === 'other' ? cat : 'all';
  const setActiveTab = (tab: FilterTab) => setParams(tab === 'all' ? {} : { cat: tab }, { replace: true });

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: t.cat_all },
    { key: 'clips', label: t.cat_clips },
    { key: 'special', label: t.cat_special },
    { key: 'other', label: t.cat_other },
  ];

  const filtered = PRODUCTS.filter((p) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'clips') return p.category === 'clips';
    if (activeTab === 'special') return p.category === 'special';
    if (activeTab === 'other') return p.category === 'accessoires' || p.category === 'kits';
    return true;
  });

  const lang = t._lang;

  return (
    <div style={{ backgroundColor: '#F5F0EB', minHeight: '100vh', padding: '48px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            color: '#8B5E3C',
            marginBottom: '8px',
          }}
        >
          {t.seo_catalog_title.replace('Boutique | ', '')}
        </h1>
        <p style={{ color: '#8B5E3C', opacity: 0.75, marginBottom: '36px', fontSize: '1rem' }}>
          {t.seo_catalog_desc}
        </p>

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '36px',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '10px 20px',
                borderRadius: '99px',
                border: '1px solid',
                borderColor: activeTab === tab.key ? '#C4714A' : '#D4B896',
                backgroundColor: activeTab === tab.key ? '#C4714A' : 'transparent',
                color: activeTab === tab.key ? '#F5F0EB' : '#8B5E3C',
                fontWeight: activeTab === tab.key ? 600 : 400,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '24px',
          }}
        >
          {filtered.map((product) => {
            const name = product.name[lang as keyof typeof product.name] || product.name.fr;
            const desc = product.description[lang as keyof typeof product.description] || product.description.fr;
            const longDesc = getLongDesc(product, lang);

            return (
              <div
                key={product.id}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: '12px',
                  border: '1px solid #D4B896',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(196,113,74,0.12)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLElement).style.transform = 'none';
                }}
              >
                {/* Photo placeholder */}
                {product.image ? (
                  <ProductPhoto src={product.image} t={t} />
                ) : (
                  <div
                    style={{
                      backgroundColor: '#D4B896',
                      height: '200px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      color: '#8B5E3C',
                      fontWeight: 600,
                    }}
                  >
                    [PHOTO PRODUIT]
                  </div>
                )}

                <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  {/* Badges */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    {product.isPremium && (
                      <span
                        style={{
                          backgroundColor: '#8B5E3C',
                          color: '#F5F0EB',
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '99px',
                          textTransform: 'uppercase',
                        }}
                      >
                        {t.premium_edition}
                      </span>
                    )}
                    {product.isAvailable === false && (
                      <span
                        style={{
                          backgroundColor: '#D4B896',
                          color: '#8B5E3C',
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '99px',
                          textTransform: 'uppercase',
                        }}
                      >
                        Bientôt
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--serif)',
                      fontSize: '1.05rem',
                      color: '#8B5E3C',
                      marginBottom: '6px',
                      fontWeight: 400,
                    }}
                  >
                    {name}
                  </h3>
                  <p
                    style={{
                      color: '#8B5E3C',
                      opacity: 0.75,
                      fontSize: '0.875rem',
                      marginBottom: '8px',
                      flex: 1,
                    }}
                  >
                    {longDesc || desc}
                  </p>

                  {/* Features */}
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {product.features.slice(0, 3).map((f, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#8B5E3C' }}>
                        <span style={{ color: '#C4714A', fontWeight: 700 }}>·</span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* Price + CTA */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--serif)',
                        fontSize: '1.3rem',
                        fontWeight: 400,
                        color: '#C4714A',
                      }}
                    >
                      {product.price.toFixed(2)} €
                    </span>
                    <button
                      onClick={() => product.isAvailable !== false && onAddToCart(product)}
                      disabled={product.isAvailable === false}
                      style={{
                        backgroundColor: product.isAvailable === false ? '#D4B896' : '#C4714A',
                        color: '#F5F0EB',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '10px 16px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        cursor: product.isAvailable === false ? 'not-allowed' : 'pointer',
                        transition: 'background-color 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={(e) => {
                        if (product.isAvailable !== false) {
                          (e.currentTarget as HTMLElement).style.backgroundColor = '#8B5E3C';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (product.isAvailable !== false) {
                          (e.currentTarget as HTMLElement).style.backgroundColor = '#C4714A';
                        }
                      }}
                    >
                      {product.isAvailable === false ? 'Bientôt' : t.cart_checkout.replace('Paiement Sécurisé', 'Ajouter')}
                    </button>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      color: '#8B5E3C',
                      fontSize: '0.8rem',
                      marginTop: '8px',
                      textDecoration: 'underline',
                      opacity: 0.7,
                    }}
                  >
                    Voir le détail
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
