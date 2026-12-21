import { Globe } from 'lucide-react';
import type { Translation } from '../types';

interface PartnersPageProps {
  t: Translation;
}

export const PartnersPage = ({ t }: PartnersPageProps) => (
  <div className="pt-32 pb-24 px-6 max-w-3xl mx-auto prose prose-invert">
    <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">{t.partners}</h1>
    <p className="text-white/70 text-lg mb-12">
      {t._lang === 'fr'
        ? "Glowworld Hair propose des extensions en fibre synthétique thermorésistante et, bientôt, en cheveux naturels Remy. Fabricants, distributeurs, créatrices : parlons-en."
        : t._lang === 'en'
          ? 'Glowworld Hair offers extensions in heat-resistant synthetic fibre and, soon, in Remy human hair. Manufacturers, distributors, creators: let’s talk.'
          : 'Glowworld Hair ofrece extensiones de fibra sintética termorresistente y, muy pronto, de cabello natural Remy. Fabricantes, distribuidores, creadoras: hablemos.'}
    </p>

    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">{t.logistics_title}</h2>
      <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <p className="text-white/70 leading-relaxed">{t.logistics_desc}</p>
        </div>
        <div className="w-full md:w-48 aspect-square bg-france-blue/20 rounded-2xl flex items-center justify-center border border-france-blue/30">
          <Globe className="w-20 h-20 text-france-blue animate-pulse" />
        </div>
      </div>
    </section>

    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">
        {t._lang === 'fr' ? 'Nos Standards de Qualité' : t._lang === 'en' ? 'Our Quality Standards' : 'Nuestros Estándares de Calidad'}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
        {[
          {
            t: t._lang === 'fr' ? 'Deux matières' : t._lang === 'en' ? 'Two materials' : 'Dos materiales',
            d: t.tech_desc,
          },
          {
            t: t._lang === 'fr' ? 'Logistique Internationale' : t._lang === 'en' ? 'Global Logistics' : 'Logística Internacional',
            d: t._lang === 'fr' ? 'Réseau de distribution optimisé pour une livraison fiable sur tous les continents.' : t._lang === 'en' ? 'Optimized distribution network for reliable delivery across all continents.' : 'Red de distribución optimizada para entregas fiables en todos los continentes.',
          },
          {
            t: t._lang === 'fr' ? 'Éco-Conception' : t._lang === 'en' ? 'Eco-Design' : 'Eco-Diseño',
            d: t._lang === 'fr' ? 'Engagement vers des matériaux durables et des processus de fabrication responsables.' : t._lang === 'en' ? 'Commitment to sustainable materials and responsible manufacturing processes.' : 'Compromiso con materiales sostenibles y procesos de fabricación responsables.',
          },
          {
            t: t._lang === 'fr' ? 'Influenceuses Capillaires' : t._lang === 'en' ? 'Hair Influencers' : 'Influencers Capilares',
            d: t._lang === 'fr' ? 'Réseau d\'ambassadrices passionnées qui partagent leur expérience et conseillent leur communauté.' : t._lang === 'en' ? 'Network of passionate ambassadors sharing their experience and advising their community.' : 'Red de embajadoras apasionadas que comparten su experiencia y asesoran a su comunidad.',
          },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <h3 className="font-bold text-france-blue mb-2">{item.t}</h3>
            <p className="text-sm text-white/60">{item.d}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">{t.production_title}</h2>
      <div className="p-8 bg-slate-900/50 rounded-3xl border border-white/10">
        <p className="text-white/70 leading-relaxed italic">"{t.production_desc}"</p>
      </div>
    </section>

    <section className="p-8 bg-france-blue/10 rounded-3xl border border-france-blue/20 text-center">
      <h2 className="text-xl font-bold mb-4">
        {t._lang === 'fr' ? 'Devenir Partenaire ?' : t._lang === 'en' ? 'Become a Partner?' : '¿Convertirse en Socio?'}
      </h2>
      <p className="text-sm text-white/60 mb-6">
        {t._lang === 'fr'
          ? "Vous êtes un fabricant, un distributeur ou une influenceuse capillaire ? Rejoignez l'aventure Glowworld Hair."
          : t._lang === 'en'
            ? 'Are you a manufacturer, distributor, or hair influencer? Join the Glowworld Hair adventure.'
            : '¿Es fabricante, distribuidor o influencer capilar? Únase a la aventura Glowworld Hair.'}
      </p>
      <p className="text-xs font-bold text-france-blue uppercase tracking-widest">contact@glowworld2026.com</p>
    </section>
  </div>
);
