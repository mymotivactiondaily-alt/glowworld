import React from 'react';

// Faux avis d'exemple : à remplacer par de vrais avis avant mise en ligne.
// Masqués en production (pratique trompeuse sinon) : rendus seulement en développement.
const reviews = [
  {
    name: 'Sophie M.',
    location: 'Lyon',
    rating: 5,
    text: "Le halo est bluffant. J'ai montré à ma collègue et elle a cru que c'était mes vrais cheveux. Livré en 48h, emballage soigné.",
  },
  {
    name: 'Amélie T.',
    location: 'Paris 11e',
    rating: 5,
    text: "J'avais peur de me tromper de teinte, le quiz m'a donné la bonne au premier essai. Le set 5 pièces est exactement comme sur les photos.",
  },
  {
    name: 'Chloé R.',
    location: 'Bordeaux',
    rating: 4,
    text: "Première fois que j'essaie des extensions. Le guide de pose est super clair. J'ai mis 8 minutes la première fois, maintenant 4 minutes.",
  },
  {
    name: 'Nadia B.',
    location: 'Marseille',
    rating: 5,
    text: "Le kit débutante est un cadeau parfait. Ma fille a adoré. Le packaging velours fait très professionnel, et les extensions tiennent toute la journée.",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
    {[1, 2, 3, 4, 5].map((s) => (
      <svg
        key={s}
        width="16"
        height="16"
        fill={s <= rating ? '#C4714A' : 'none'}
        stroke="#C4714A"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

export const SocialProof = () => {
  if (!import.meta.env.DEV) return null;
  return (
    <section
      style={{
        backgroundColor: '#FDF7F3',
        padding: '64px 16px',
        borderTop: '1px solid #D4B896',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: 'var(--serif)',
            fontSize: 'clamp(1.4rem, 3vw, 2rem)',
            color: '#8B5E3C',
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          Elles en parlent mieux que nous
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px',
          }}
          className="reviews-grid"
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                padding: '24px',
                border: '1px solid #D4B896',
                transition: 'box-shadow 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(196,113,74,0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <StarRating rating={r.rating} />
              <p
                style={{
                  color: '#5a4035',
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  marginBottom: '16px',
                  fontStyle: 'italic',
                }}
              >
                "{r.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#D4B896',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8B5E3C',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                  }}
                >
                  {r.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#8B5E3C', fontSize: '0.875rem' }}>{r.name}</div>
                  <div style={{ color: '#C4714A', fontSize: '0.8rem' }}>{r.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .reviews-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
