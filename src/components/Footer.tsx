import React from 'react';
import { Link } from 'react-router-dom';
import type { Translation } from '../types';

interface FooterProps {
  t: Translation;
}

export const Footer = ({ t }: FooterProps) => {
  return (
    <footer
      style={{
        backgroundColor: '#8B5E3C',
        color: '#F5F0EB',
        padding: '48px 16px 24px',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '32px',
          paddingBottom: '32px',
          borderBottom: '1px solid rgba(245,240,235,0.2)',
        }}
      >
        {/* Col 1: Logo + tagline */}
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.3rem',
              fontWeight: 700,
              color: '#D4B896',
              marginBottom: '12px',
            }}
          >
            Glowworld Hair
          </div>
          <p style={{ fontSize: '0.875rem', lineHeight: 1.6, color: 'rgba(245,240,235,0.8)' }}>
            {t.footer_tagline}
          </p>
        </div>

        {/* Col 2: Boutique */}
        <div>
          <h4
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#D4B896',
              marginBottom: '16px',
            }}
          >
            {t.footer_shop}
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              <Link to="/catalog" style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}>
                {t.shop}
              </Link>
            </li>
            <li>
              <Link to="/quiz" style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}>
                {t.quiz_nav}
              </Link>
            </li>
            <li>
              <Link to="/blog" style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}>
                {t.blog}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Aide */}
        <div>
          <h4
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#D4B896',
              marginBottom: '16px',
            }}
          >
            {t.footer_help}
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { to: '/shipping', label: t.footer_shipping_page },
              { to: '/terms', label: 'CGV' },
              { to: '/legal', label: t.footer_legal },
              { to: '/privacy', label: 'Confidentialité' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact */}
        <div>
          <h4
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#D4B896',
              marginBottom: '16px',
            }}
          >
            {t.footer_contact}
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              <a
                href="mailto:contact@glowworld.fr"
                style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}
              >
                contact@glowworld.fr
              </a>
            </li>
            <li>
              <a
                href="https://instagram.com/glowworld.hair"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'rgba(245,240,235,0.8)', textDecoration: 'none', fontSize: '0.875rem' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#D4B896')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(245,240,235,0.8)')}
              >
                {t.footer_instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '24px auto 0',
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'rgba(245,240,235,0.6)',
        }}
      >
        {t.footer_copyright}
      </div>
    </footer>
  );
};
