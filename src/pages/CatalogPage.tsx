import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { Product, Translation } from '../types';
import { isPurchasable, PRODUCTS } from '../constants';
import { MaterialBadge } from '../components/MaterialBadge';
import { ProductPhoto } from '../components/ProductPhoto';

interface CatalogPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

type FilterTab = 'all' | 'clips' | 'special' | 'other';
type MaterialFilter = 'all' | 'synthetic' | 'natural';

const filterStyle = (active: boolean): React.CSSProperties => ({
  minHeight: '44px',
  padding: '10px 20px',
  borderRadius: '99px',
  border: '1px solid',
  borderColor: active ? 'var(--terra-ink)' : 'var(--sand)',
  backgroundColor: active ? 'var(--terra-ink)' : 'transparent',
  color: active ? 'var(--white)' : 'var(--cacao-deep)',
  fontWeight: active ? 600 : 400,
  fontSize: '0.9rem',
  cursor: 'pointer',
});

const getLongDesc = (product: Product, lang: string): string => {
  if (!product.longDescription) return '';
  if (typeof product.longDescription === 'string') return product.longDescription;
  return (product.longDescription as Record<string, string>)[lang] || '';
};

export const CatalogPage = ({ onAddToCart, t }: CatalogPageProps) => {
  // Les filtres viennent de l'URL (?cat=&mat=) ; sans paramètre ou valeur inconnue : tout.
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat');
  const mat = params.get('mat');
  const activeTab: FilterTab = cat === 'clips' || cat === 'special' || cat === 'other' ? cat : 'all';
  const activeMaterial: MaterialFilter = mat === 'synthetic' || mat === 'natural' ? mat : 'all';
  const setFilters = (tab: FilterTab, material: MaterialFilter) =>
    setParams(
      { ...(tab !== 'all' && { cat: tab }), ...(material !== 'all' && { mat: material }) },
      { replace: true },
    );

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: t.cat_all },
    { key: 'clips', label: t.cat_clips },
    { key: 'special', label: t.cat_special },
    { key: 'other', label: t.cat_other },
  ];

  const materials: { key: MaterialFilter; label: string }[] = [
    { key: 'all', label: t.filter_material_all },
    { key: 'synthetic', label: t.filter_synthetic },
    { key: 'natural', label: t.filter_natural },
  ];

  const filtered = PRODUCTS.filter((p) => {
    if (activeMaterial === 'synthetic' && p.material !== 'synthetic') return false;
    if (activeMaterial === 'natural' && p.material !== 'remy') return false;
    if (activeTab === 'all') return true;
    if (activeTab === 'other') return p.category === 'accessoires' || p.category === 'kits';
    return p.category === activeTab;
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

        {/* Filtre matière */}
        <div
          role="group"
          aria-labelledby="filter-material-label"
          style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px' }}
        >
          <span
            id="filter-material-label"
            style={{ flexBasis: '100%', fontSize: '0.875rem', fontWeight: 600, color: 'var(--cacao-deep)' }}
          >
            {t.filter_material_label}
          </span>
          {materials.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={activeMaterial === m.key}
              onClick={() => setFilters(activeTab, m.key)}
              style={filterStyle(activeMaterial === m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '36px',
            paddingTop: '16px',
            borderTop: '1px solid var(--line)',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={activeTab === tab.key}
              onClick={() => setFilters(tab.key, activeMaterial)}
              style={filterStyle(activeTab === tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div role="status" style={{ textAlign: 'center', padding: '32px 0', color: 'var(--cacao-deep)' }}>
            <p style={{ marginBottom: '16px' }}>{t.filter_empty}</p>
            <button
              type="button"
              onClick={() => setFilters('all', 'all')}
              style={{ ...filterStyle(false), borderColor: 'var(--terra-ink)', color: 'var(--terra-ink)', fontWeight: 600 }}
            >
              {t.filter_reset}
            </button>
          </div>
        )}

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
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <MaterialBadge material={product.material} t={t} />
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
                      color: 'var(--cacao-deep)',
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
                    {isPurchasable(product) ? (
                      <>
                        <span
                          style={{
                            fontFamily: 'var(--serif)',
                            fontSize: '1.3rem',
                            fontWeight: 400,
                            color: 'var(--terra-ink)',
                          }}
                        >
                          {product.price.toFixed(2)} €
                        </span>
                        <button
                          onClick={() => onAddToCart(product)}
                          style={{
                            backgroundColor: 'var(--terra-ink)',
                            color: 'var(--white)',
                            border: 'none',
                            borderRadius: '6px',
                            minHeight: '44px',
                            padding: '10px 16px',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'background-color 0.2s',
                            whiteSpace: 'nowrap',
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--cacao-deep)';
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--terra-ink)';
                          }}
                        >
                          {t.add_short}
                        </button>
                      </>
                    ) : (
                      <button
                        disabled
                        style={{
                          flex: 1,
                          backgroundColor: 'transparent',
                          color: 'var(--cacao-deep)',
                          border: '1px solid var(--sand)',
                          borderRadius: '6px',
                          minHeight: '44px',
                          padding: '10px 16px',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          cursor: 'not-allowed',
                        }}
                      >
                        {t.coming_soon}
                      </button>
                    )}
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '44px',
                      color: 'var(--cacao-deep)',
                      fontSize: '0.8rem',
                      marginTop: '8px',
                      textDecoration: 'underline',
                    }}
                  >
                    {t.view_details}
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
