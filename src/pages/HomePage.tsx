import React from 'react';
import { Link } from 'react-router-dom';
import { fillOffer } from '../config/offers';
import type { Lang, Translation } from '../types';

interface HomePageProps {
  t: Translation;
  lang: Lang;
}

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const HomePage = ({ t, lang }: HomePageProps) => {
  const fill = (text: string) => fillOffer(text, lang);
  const pledges = [
    {
      title: t.pledge_ship_title,
      desc: t.pledge_ship_desc,
      icon: (
        <>
          <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
          <circle cx="7.5" cy="17.5" r="1.8" />
          <circle cx="17" cy="17.5" r="1.8" />
        </>
      ),
    },
    {
      title: t.pledge_refund_title,
      desc: t.pledge_refund_desc,
      icon: (
        <>
          <path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4" />
          <path d="M9.5 12.5l2 2 3.5-4" />
        </>
      ),
    },
    {
      title: t.pledge_service_title,
      desc: t.pledge_service_desc,
      icon: (
        <>
          <path d="M5 13v-1a7 7 0 0 1 14 0v1" />
          <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
          <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
          <path d="M19 19c0 1.5-1.5 2-4 2" />
        </>
      ),
    },
  ];

  return (
    <div className="home">
      <section className="home-hero">
        <div>
          <h1>
            {fill(t.hero_title)} <em>{fill(t.hero_subtitle)}</em>
          </h1>
          <p className="home-lead">{fill(t.hero_desc)}</p>
          <div className="home-actions">
            <Link to="/quiz" className="home-cta">
              {fill(t.hero_cta)} <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link to="/catalog" className="home-link">
              {fill(t.hero_types_link)}
            </Link>
          </div>
        </div>
        <figure className="home-photo">
          <img src="/images/hero-accueil.jpg" width={895} height={1120} alt={t.hero_photo_alt} />
          <figcaption>{t.photo_ai_note}</figcaption>
        </figure>
      </section>

      <section className="home-pledges" aria-labelledby="home-pledges-title">
        <h2 id="home-pledges-title">{t.pledge_title}</h2>
        <ul>
          {pledges.map((p) => (
            <li key={p.title}>
              <Icon>{p.icon}</Icon>
              <b>{fill(p.title)}</b>
              <span>{fill(p.desc)}</span>
            </li>
          ))}
        </ul>
        {import.meta.env.DEV && <p className="home-provisional">{t.pledge_provisional}</p>}
      </section>
    </div>
  );
};
