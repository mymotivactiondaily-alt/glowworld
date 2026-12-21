import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { questions } from '../components/Quiz';
import { fillOffer } from '../config/offers';
import { PRODUCTS } from '../constants';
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

/** Met en accent italique la partie du titre entourée d'astérisques dans les traductions. */
const accent = (text: string) =>
  text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));

export const HomePage = ({ t, lang }: HomePageProps) => {
  const fill = (text: string) => fillOffer(text, lang);
  // [À COMPLÉTER] photo du halo porté : renseigner son chemin ici. Sans photo, rien n'est affiché.
  const haloPhoto: string | null = null;
  const [hair, setHair] = useState<string | null>(null);
  const halo = PRODUCTS.find((p) => p.id === 'halo-extension')!;
  const haloPrice = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' }).format(halo.price!);
  const types = [
    { cat: 'clips', title: t.home_types_clips_title, desc: t.home_types_clips_desc },
    { cat: 'special', title: t.home_types_special_title, desc: t.home_types_special_desc },
    { cat: 'other', title: t.home_types_other_title, desc: t.home_types_other_desc },
  ];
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

      <section className="home-quiz" aria-labelledby="home-quiz-title">
        <h2 id="home-quiz-title">{accent(fill(t.home_quiz_title))}</h2>
        <fieldset>
          <legend>
            <span className="home-quiz-step">{t.home_quiz_step}</span>
            <span className="home-quiz-ask">{fill(t.quiz_q1)}</span>
          </legend>
          {questions[0].answers.map((a) => (
            <label key={a.value} className="home-opt">
              <input
                type="radio"
                name="home-hair"
                value={a.value}
                checked={hair === a.value}
                onChange={() => setHair(a.value)}
              />
              {t[a.labelKey!]}
            </label>
          ))}
        </fieldset>
        <Link to={hair ? `/quiz?hair=${hair}` : '/quiz'} className="home-btn-dark">
          {t.home_quiz_cta} <span aria-hidden="true">&rarr;</span>
        </Link>
      </section>

      <section className="home-types" aria-labelledby="home-types-title">
        <h2 id="home-types-title">{accent(fill(t.home_types_title))}</h2>
        <ul>
          {types.map((type) => (
            <li key={type.cat}>
              <Link to={`/catalog?cat=${type.cat}`}>
                <h3>{type.title}</h3>
                <p>{type.desc}</p>
                <span className="home-types-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-halo" aria-labelledby="home-halo-title">
        {haloPhoto && (
          <div className="home-halo-photo">
            <img src={haloPhoto} alt="" />
          </div>
        )}
        <div>
          <h2 id="home-halo-title">{accent(fill(t.home_halo_title))}</h2>
          <p>{t.home_halo_desc}</p>
          <p className="home-halo-price">{haloPrice}</p>
          <Link to="/catalog?cat=special" className="home-btn-dark">
            {t.home_halo_cta} <span aria-hidden="true">&rarr;</span>
          </Link>
          <p className="home-halo-soon">{t.home_halo_soon}</p>
        </div>
      </section>
    </div>
  );
};
