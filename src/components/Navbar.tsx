import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Lang, Translation } from '../types';
import { cartLabel } from '../config/offers';
import { PRODUCTS } from '../constants';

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

  const burgerRef = useRef<HTMLButtonElement>(null);
  const isActive = (path: string) => location.pathname === path;

  // Échap ferme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Le menu se ferme aussi quand on change de page.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Routes existantes uniquement : pas de filtre par type dans /catalog, pas de page « compte ».
  const menuLinks = [
    { to: '/catalog', label: t.nav_clips },
    ...(PRODUCTS.some((p) => p.category === 'keratin') ? [{ to: '/catalog', label: t.nav_keratin }] : []),
    ...(PRODUCTS.some((p) => p.category === 'tape') ? [{ to: '/catalog', label: t.nav_tape }] : []),
    { to: '/catalog', label: t.nav_halo },
    { to: '/catalog', label: t.nav_ponytails },
    { to: '/quiz', label: t.nav_quiz },
    { to: '/blog', label: t.nav_advice },
    { to: '/', label: t.nav_account },
  ];

  const navLinks = [
    { href: '/catalog', label: t.shop },
    { href: '/quiz', label: t.quiz_nav, badge: t.quiz_nav_badge },
    { href: '/blog', label: t.blog },
    { href: '/about', label: t.about },
  ];

  return (
    <nav
      aria-label="Principal"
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
            fontFamily: 'var(--serif)',
            fontSize: '1.4rem',
            fontWeight: 400,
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
          <div className="navbar-lang" style={{ display: 'flex', gap: '4px' }}>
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
            aria-label={cartLabel(cartCount, lang, t.cart_aria_one, t.cart_aria_other)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              padding: '10px',
              minWidth: '44px',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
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
                  top: '2px',
                  right: '0',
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
            ref={burgerRef}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="navbar-hamburger"
            aria-label={menuOpen ? t.menu_close_aria : t.menu_open_aria}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#5A4035',
              padding: '10px',
              minWidth: '44px',
              minHeight: '44px',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="4" y1="16" x2="15" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="menu-mobile"
        hidden={!menuOpen}
        className="navbar-mobile-menu"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '100%',
          backgroundColor: '#FDF7F3',
          borderBottom: '1px solid #D9C6AD',
          padding: '8px 16px 20px',
          maxHeight: 'calc(100vh - 64px)',
          overflowY: 'auto',
        }}
      >
        {menuLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            onClick={() => setMenuOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '52px',
              fontFamily: 'var(--serif)',
              fontWeight: 400,
              fontSize: '1.5rem',
              color: '#5A4035',
              textDecoration: 'none',
              borderBottom: '1px solid #D9C6AD',
            }}
          >
            {link.label}
          </Link>
        ))}
        <div style={{ display: 'flex', gap: '8px', paddingTop: '16px' }}>
          {(['fr', 'en', 'es'] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              style={{
                minWidth: '44px',
                minHeight: '44px',
                background: lang === l ? '#9C4F2B' : 'transparent',
                color: lang === l ? '#FFFFFF' : '#5A4035',
                border: '1px solid #8B5E3C',
                borderRadius: '4px',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .navbar-mobile-menu { display: none !important; }
        }
        @media (max-width: 768px) {
          .navbar-desktop { display: none !important; }
          .navbar-hamburger { display: inline-flex !important; }
          .navbar-lang { display: none !important; }
        }
      `}</style>
    </nav>
  );
};
