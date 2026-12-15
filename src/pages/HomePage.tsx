import React from 'react';
import { Link } from 'react-router-dom';
import type { Product, Translation } from '../types';

interface HomePageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const HomePage = ({ t }: HomePageProps) => {
  return (
    <div>
      {/* Hero section */}
      <section
        style={{
          backgroundColor: '#F5F0EB',
          padding: '64px 16px 80px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Badge */}
          <span
            style={{
              display: 'inline-block',
              backgroundColor: '#D4B896',
              color: '#8B5E3C',
              fontSize: '0.8rem',
              fontWeight: 600,
              padding: '6px 16px',
              borderRadius: '99px',
              marginBottom: '24px',
              letterSpacing: '0.03em',
            }}
          >
            {t.hero_badge}
          </span>

          {/* Main title */}
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2.2rem, 7vw, 4.5rem)',
              color: '#8B5E3C',
              lineHeight: 1.1,
              marginBottom: '8px',
              fontWeight: 700,
            }}
          >
            {t.hero_title}
          </h1>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.4rem, 4vw, 2.8rem)',
              color: '#C4714A',
              marginBottom: '24px',
              fontStyle: 'italic',
            }}
          >
            {t.hero_subtitle}
          </div>

          {/* Trust badges */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              flexWrap: 'wrap',
              marginBottom: '40px',
            }}
          >
            {[t.hero_trust_1, t.hero_trust_2, t.hero_trust_3].map((badge, i) => (
              <span
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#8B5E3C',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                }}
              >
                <svg width="16" height="16" fill="#C4714A" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                {badge}
              </span>
            ))}
          </div>

          {/* Featured product block (Halo) */}
          <div
            style={{
              display: 'flex',
              gap: '32px',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderRadius: '16px',
              border: '1px solid #D4B896',
              padding: '24px',
              maxWidth: '600px',
              margin: '0 auto 40px',
              textAlign: 'left',
            }}
          >
            {/* Photo placeholder */}
            <div
              style={{
                width: '120px',
                height: '120px',
                minWidth: '120px',
                backgroundColor: '#D4B896',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                color: '#8B5E3C',
                fontWeight: 600,
                textAlign: 'center',
                padding: '8px',
              }}
            >
              [PHOTO PRODUIT]
            </div>
            <div style={{ flex: 1 }}>
              <span
                style={{
                  display: 'inline-block',
                  backgroundColor: '#C4714A',
                  color: '#F5F0EB',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: '4px',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {t.hero_product_badge}
              </span>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: '#8B5E3C',
                  marginBottom: '4px',
                }}
              >
                {t.hero_product_highlight}
              </div>
              <div
                style={{
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#C4714A',
                }}
              >
                {t.hero_product_price}
              </div>
            </div>
          </div>

          {/* CTA */}
          <Link
            to="/catalog"
            style={{
              display: 'inline-block',
              backgroundColor: '#C4714A',
              color: '#F5F0EB',
              padding: '16px 40px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1.05rem',
              transition: 'background-color 0.2s, transform 0.2s',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#8B5E3C';
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = '#C4714A';
              (e.currentTarget as HTMLElement).style.transform = 'none';
            }}
          >
            {t.hero_cta}
          </Link>
        </div>
      </section>
    </div>
  );
};
