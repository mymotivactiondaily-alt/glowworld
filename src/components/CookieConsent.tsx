import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Cookie, Shield } from 'lucide-react';

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('gw-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('gw-cookie-consent', 'accepted');
    setVisible(false);
  };

  const handleRefuse = () => {
    localStorage.setItem('gw-cookie-consent', 'refused');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 animate-in slide-in-from-bottom">
      <div className="max-w-4xl mx-auto bg-[#F5F0EB] border border-[#D9C6AD] rounded-2xl p-5 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="bg-[#C4714A]/15 p-3 rounded-xl shrink-0">
            <Cookie className="w-6 h-6 text-[#9C4F2B]" />
          </div>
          <div className="flex-1">
            <h3 className="text-[#5A4035] text-lg mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#9C4F2B]" />
              Votre vie privée compte
            </h3>
            <p className="text-[#5A4035] text-sm leading-relaxed">
              Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic et personnaliser les publicités.
              En cliquant « Tout accepter », vous consentez à leur utilisation.{' '}
              <Link to="/privacy" className="text-[#9C4F2B] underline">
                Politique de confidentialité
              </Link>
            </p>

            {showDetails && (
              <div className="mt-4 bg-[#FDF7F3] rounded-xl p-4 text-sm text-[#5A4035] space-y-2">
                <p><strong className="text-[#5A4035] font-semibold">Essentiels :</strong> Navigation, panier, sécurité — toujours actifs.</p>
                <p><strong className="text-[#5A4035] font-semibold">Analytics :</strong> Google Analytics (GA4) — mesure de l'audience anonymisée.</p>
                <p><strong className="text-[#5A4035] font-semibold">Marketing :</strong> TikTok Pixel, Meta Pixel — publicités personnalisées.</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <button
                onClick={handleAccept}
                className="bg-[#9C4F2B] hover:bg-[#5A4035] text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm cursor-pointer"
              >
                Tout accepter
              </button>
              <button
                onClick={handleRefuse}
                className="bg-transparent border border-[#8B5E3C] hover:bg-[#FDF7F3] text-[#5A4035] font-semibold px-6 py-2.5 rounded-xl transition-all text-sm cursor-pointer"
              >
                Refuser
              </button>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-[#5A4035] text-sm underline transition-colors cursor-pointer"
              >
                {showDetails ? 'Masquer les détails' : 'Personnaliser'}
              </button>
            </div>
          </div>
          <button
            onClick={handleRefuse}
            aria-label="Refuser et fermer"
            className="text-[#5A4035] transition-colors shrink-0 p-2 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
