import { useEffect, useRef, useState } from 'react';
import type { Lang, Translation } from '../types';
import { OFFER, fillOffer } from '../config/offers';

interface UrgencyBannerProps {
  lang: Lang;
  t: Translation;
}

type CopyState = 'idle' | 'copied' | 'failed';

export const UrgencyBanner = ({ lang, t }: UrgencyBannerProps) => {
  const [copy, setCopy] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    let next: CopyState = 'copied';
    try {
      await navigator.clipboard.writeText(OFFER.welcomeCode);
    } catch {
      next = 'failed';
    }
    setCopy(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopy('idle'), 2500);
  };

  const hint =
    copy === 'copied' ? t.promo_copied : copy === 'failed' ? t.promo_copy_fail : t.promo_copy;

  return (
    <div className="promo-banner" style={{ backgroundColor: '#8B5E3C', color: '#F5F0EB' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '8px 16px',
          display: 'grid',
          gap: '2px',
          fontSize: '1rem',
          lineHeight: 1.35,
        }}
      >
        <p style={{ margin: 0, minHeight: '32px', display: 'flex', alignItems: 'center', fontWeight: 600 }}>
          {fillOffer(t.promo_ship, lang)}
        </p>
        <p
          style={{
            margin: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0 12px',
          }}
        >
          <span>{fillOffer(t.promo_welcome, lang)}</span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={t.promo_copy_aria}
            style={{
              minHeight: '44px',
              minWidth: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'transparent',
              color: '#F5F0EB',
              border: '1px dashed rgba(245,240,235,0.7)',
              borderRadius: '4px',
              padding: '0 12px',
              fontSize: '1rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              cursor: 'pointer',
              maxWidth: '100%',
            }}
          >
            <span>{fillOffer(t.promo_code, lang)}</span>
            <span aria-live="polite" style={{ fontWeight: 400, letterSpacing: 0 }}>
              {hint}
            </span>
          </button>
        </p>
      </div>
    </div>
  );
};
