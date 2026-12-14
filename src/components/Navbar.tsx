import { useState } from 'react';
import { Link } from 'react-router-dom';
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

  const navLinks = [
    { label: t.home, path: '/' },
    { label: t.shop, path: '/catalog' },
    { label: t.blog, path: '/blog' },
    { label: t.about, path: '/about' },
  ];

  const langs: Lang[] = ['fr', 'en', 'es'];

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: '#FDFAF6', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl tracking-wide"
          style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#C8785A', letterSpacing: '0.05em' }}
        >
          Glowworld Hair
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium transition-colors hover:opacity-70"
              style={{ color: '#1A1A1A' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: lang + cart */}
        <div className="flex items-center gap-4">
          {/* Language selector */}
          <div className="hidden md:flex items-center gap-1">
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="text-xs font-medium px-2 py-1 uppercase transition-colors"
                style={{
                  color: lang === l ? '#C8785A' : '#6B5B4E',
                  borderBottom: lang === l ? '2px solid #C8785A' : '2px solid transparent',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Cart icon */}
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full hover:bg-black/5 transition-colors"
            aria-label="Ouvrir le panier"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#1A1A1A"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
                style={{ backgroundColor: '#C8785A' }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#1A1A1A"
              strokeWidth={2}
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-4 py-4 flex flex-col gap-3"
          style={{ backgroundColor: '#FDFAF6', borderColor: '#E8E0D8' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium py-2"
              style={{ color: '#1A1A1A' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-2 border-t" style={{ borderColor: '#E8E0D8' }}>
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => { setLang(l); setMenuOpen(false); }}
                className="text-xs font-medium px-2 py-1 uppercase"
                style={{
                  color: lang === l ? '#C8785A' : '#6B5B4E',
                  borderBottom: lang === l ? '2px solid #C8785A' : '2px solid transparent',
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
