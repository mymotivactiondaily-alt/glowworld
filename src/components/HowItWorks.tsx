import React from 'react';
import { Link } from 'react-router-dom';
import type { Translation } from '../types';

interface HowItWorksProps {
  t: Translation;
}

const steps = [
  {
    num: 1,
    icon: (
      <svg width="40" height="40" fill="none" stroke="#C4714A" strokeWidth="1.5" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    titleKey: 'how_step1_t' as const,
    descKey: 'how_step1_d' as const,
    detailKey: 'how_step1_detail' as const,
  },
  {
    num: 2,
    icon: (
      <svg width="40" height="40" fill="none" stroke="#C4714A" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12l3 3 5-5" />
      </svg>
    ),
    titleKey: 'how_step2_t' as const,
    descKey: 'how_step2_d' as const,
    detailKey: 'how_step2_detail' as const,
  },
  {
    num: 3,
    icon: (
      <svg width="40" height="40" fill="none" stroke="#C4714A" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    titleKey: 'how_step3_t' as const,
    descKey: 'how_step3_d' as const,
    detailKey: 'how_step3_detail' as const,
  },
];

export const HowItWorks = ({ t }: HowItWorksProps) => {
  return (
    <section
      style={{
        backgroundColor: '#F5F0EB',
        padding: '64px 16px',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            color: '#8B5E3C',
            textAlign: 'center',
            marginBottom: '48px',
          }}
        >
          {t.how_title}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
            marginBottom: '48px',
          }}
        >
          {steps.map((step) => (
            <div
              key={step.num}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '32px 24px',
                backgroundColor: '#fff',
                borderRadius: '12px',
                border: '1px solid #D4B896',
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(196,113,74,0.12)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                (e.currentTarget as HTMLElement).style.transform = 'none';
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: '#FDF7F3',
                  border: '2px solid #D4B896',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                }}
              >
                {step.icon}
              </div>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#C4714A',
                  color: '#F5F0EB',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}
              >
                {step.num}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.2rem',
                  color: '#8B5E3C',
                  marginBottom: '8px',
                }}
              >
                {t[step.titleKey]}
              </h3>
              <p style={{ color: '#8B5E3C', fontSize: '0.9rem', marginBottom: '8px', opacity: 0.85 }}>
                {t[step.descKey]}
              </p>
              <p style={{ color: '#8B5E3C', fontSize: '0.85rem', opacity: 0.7, lineHeight: 1.5 }}>
                {t[step.detailKey]}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link
            to="/quiz"
            style={{
              display: 'inline-block',
              backgroundColor: '#C4714A',
              color: '#F5F0EB',
              padding: '14px 32px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              transition: 'background-color 0.2s, transform 0.2s',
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
            {t.how_cta}
          </Link>
        </div>
      </div>
    </section>
  );
};
