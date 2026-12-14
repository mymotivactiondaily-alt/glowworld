import type { Translation } from '../types';

interface AboutPageProps {
  t: Translation;
}

export const AboutPage = (_props: AboutPageProps) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16" style={{ backgroundColor: '#FDFAF6' }}>
      <h1
        className="text-4xl md:text-5xl mb-6"
        style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#1A1A1A' }}
      >
        Notre Histoire
      </h1>
      <p className="text-base mb-8 leading-relaxed" style={{ color: '#6B5B4E' }}>
        Glowworld Hair est né d'une passion simple : rendre accessible à toutes les femmes la magie d'une coiffure
        transformée en quelques minutes. Fondée en 2024, notre marque propose des extensions capillaires à clips
        conçues pour s'intégrer naturellement à toutes les chevelures, sans outil ni salon.
      </p>

      <h2
        className="text-2xl mb-6"
        style={{ fontFamily: '"Bebas Neue", sans-serif', color: '#C8785A' }}
      >
        Nos valeurs
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          {
            title: 'Qualité Remy',
            desc: 'Nous sélectionnons uniquement des cheveux naturels Remy, garantissant brillance, résistance et rendu naturel lot après lot.',
          },
          {
            title: 'Éthique',
            desc: 'Nos ateliers partenaires respectent les normes sociales et environnementales. Chaque produit est tracé de la source à votre porte.',
          },
          {
            title: 'Accessibilité',
            desc: 'Des extensions professionnelles à des prix pensés pour toutes, avec livraison internationale gratuite et retour 30 jours.',
          },
        ].map((val) => (
          <div
            key={val.title}
            className="p-5 rounded-xl border"
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E8E0D8' }}
          >
            <h3 className="font-semibold mb-2 text-sm" style={{ color: '#1A1A1A' }}>
              {val.title}
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: '#6B5B4E' }}>
              {val.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
