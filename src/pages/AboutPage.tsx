import { Helmet } from 'react-helmet-async';
import { Scissors, Sparkles } from 'lucide-react';
import type { Translation } from '../types';

interface AboutPageProps {
  t: Translation;
}

export const AboutPage = ({ t }: AboutPageProps) => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto text-center">
      <Helmet>
        <title>{t.seo_about_title}</title>
        <meta name="description" content={t.seo_about_desc} />
        <link rel="canonical" href={window.location.origin + '/about'} />
        <meta property="og:title" content={t.seo_about_title} />
        <meta property="og:description" content={t.seo_about_desc} />
        <meta property="og:url" content={window.location.origin + '/about'} />
      </Helmet>
      <h1 className="text-5xl font-black uppercase tracking-tighter mb-8">
        {t._lang === 'fr' ? 'Notre Mission' : t._lang === 'en' ? 'Our Mission' : 'Nuestra Misión'}
      </h1>
      <p className="text-xl text-white/70 leading-relaxed mb-12">
        {t._lang === 'fr'
          ? "GlowWorld est né d'une conviction : chaque femme mérite de transformer sa coiffure en minutes, sans coiffeur et sans engagement. Nos extensions clip et clips capillaires premium offrent un résultat naturel immédiat — beauté accessible, pour toutes, au quotidien."
          : t._lang === 'en'
            ? "GlowWorld was born from a conviction: every woman deserves to transform her hairstyle in minutes, without a hairdresser and without commitment. Our premium clip-in extensions and hair clips deliver immediate natural results — accessible beauty, for everyone, every day."
            : 'GlowWorld nació de una convicción: toda mujer merece transformar su peinado en minutos, sin peluquero y sin compromiso. Nuestras extensions clip y clips capilares premium ofrecen un resultado natural inmediato — belleza accesible, para todas, cada día.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 text-left">
        <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
          <Scissors className="w-10 h-10 text-rose-400 mb-4" />
          <h3 className="text-xl font-bold mb-2">{t.tech_title}</h3>
          <p className="text-sm text-white/60 leading-relaxed">{t.tech_desc}</p>
        </div>
        <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
          <Sparkles className="w-10 h-10 text-rose-400 mb-4" />
          <h3 className="text-xl font-bold mb-2">
            {t._lang === 'fr' ? 'Accessibilité & Simplicité' : t._lang === 'en' ? 'Accessibility & Simplicity' : 'Accesibilidad y Simplicidad'}
          </h3>
          <p className="text-sm text-white/60 leading-relaxed">
            {t._lang === 'fr'
              ? "Nos produits sont conçus pour être posés en 2 minutes, sans aucune expertise préalable. La beauté ne doit pas être compliquée."
              : t._lang === 'en'
                ? 'Our products are designed to be applied in 2 minutes, without any prior expertise. Beauty should not be complicated.'
                : 'Nuestros productos están diseñados para aplicarse en 2 minutos, sin ninguna experiencia previa. La belleza no debe ser complicada.'}
          </p>
        </div>
      </div>
    </div>
  );
};
