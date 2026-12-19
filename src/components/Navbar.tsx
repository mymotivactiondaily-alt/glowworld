import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Lang, Translation } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}

export const Navbar = ({ cartCount, onOpenCart, lang, setLang, t }: NavbarProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { href: '/catalog', label: t.shop },
    { href: '/quiz', label: t.quiz_nav, badge: t.quiz_nav_badge },
    { href: '/blog', label: t.blog },
    { href: '/about', label: t.about },
  ];

  return (
    <nav
      style={{
        backgroundColor: '#F5F0EB',
        borderBottom: '1px solid #D4B896',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#C4714A',
            textDecoration: 'none',
            letterSpacing: '0.02em',
          }}
        >
          Glowworld Hair
        </Link>

        {/* Desktop nav links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px',
          }}
          className="navbar-desktop"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              style={{
                color: isActive(link.href) ? '#C4714A' : '#8B5E3C',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontWeight: isActive(link.href) ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#C4714A';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = isActive(link.href) ? '#C4714A' : '#8B5E3C';
              }}
            >
              {link.label}
              {link.badge && (
                <span
                  style={{
                    backgroundColor: '#C4714A',
                    color: '#F5F0EB',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '99px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Right: lang selector + cart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Language selector */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {(['fr', 'en', 'es'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  background: lang === l ? '#C4714A' : 'transparent',
                  color: lang === l ? '#F5F0EB' : '#8B5E3C',
                  border: '1px solid',
                  borderColor: lang === l ? '#C4714A' : '#D4B896',
                  borderRadius: '4px',
                  padding: '2px 6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Cart button */}
          <button
            onClick={onOpenCart}
            aria-label="Ouvrir le panier"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              padding: '4px',
              color: '#8B5E3C',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#C4714A';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = '#8B5E3C';
            }}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  backgroundColor: '#C4714A',
                  color: '#F5F0EB',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="navbar-hamburger"
            aria-label="Menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#8B5E3C',
              padding: '4px',
              display: 'none',
            }}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: '#F5F0EB',
            borderTop: '1px solid #D4B896',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
          className="navbar-mobile-menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: '#8B5E3C',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 500,
                padding: '8px 0',
                borderBottom: '1px solid #D4B896',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              {link.label}
              {link.badge && (
                <span
                  style={{
                    backgroundColor: '#C4714A',
                    color: '#F5F0EB',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '99px',
                  }}
                >
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .navbar-desktop { display: none !important; }
          .navbar-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
};
