import { Link } from 'react-router-dom';
import type { Translation } from '../types';

interface FooterProps {
  t: Translation;
}

export const Footer = ({ t }: FooterProps) => {
  return (
    <footer className="w-full px-6 py-12" style={{ backgroundColor: '#1A1A1A', color: '#E8E0D8' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <span
              className="text-2xl"
              style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#E8E0D8', letterSpacing: '0.05em' }}
            >
              Glowworld Hair
            </span>
            <p className="mt-3 text-xs leading-relaxed" style={{ color: '#9C8E86' }}>
              Extensions capillaires naturelles Remy, posées en 5 minutes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8785A' }}>
              Navigation
            </h3>
            <ul className="flex flex-col gap-2">
              {[
                { label: t.home, path: '/' },
                { label: t.shop, path: '/catalog' },
                { label: t.blog, path: '/blog' },
                { label: t.about, path: '/about' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs hover:underline"
                    style={{ color: '#E8E0D8' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info + Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8785A' }}>
              Infos
            </h3>
            <ul className="flex flex-col gap-2 mb-6">
              {[
                { label: 'Livraison', path: '/shipping' },
                { label: 'CGV', path: '/terms' },
                { label: 'Confidentialité', path: '/privacy' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs hover:underline"
                    style={{ color: '#E8E0D8' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#C8785A' }}>
              Contact
            </h3>
            <p className="text-xs" style={{ color: '#9C8E86' }}>
              contact@glowworldhair.com
            </p>
          </div>
        </div>

        <div className="pt-6 border-t text-xs text-center" style={{ borderColor: '#2E2E2E', color: '#9C8E86' }}>
          © 2026 Glowworld Hair — Tous droits réservés
        </div>
      </div>
    </footer>
  );
};
