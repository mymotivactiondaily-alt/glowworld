import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Scissors, Globe, CheckCircle, ArrowRight, Star, Sparkles } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import type { Product, Translation } from '../types';

interface HomePageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const HomePage = ({ onAddToCart, t }: HomePageProps) => {
  const canonicalUrl = window.location.origin + '/';

  return (
    <div className="pt-20">
      <Helmet>
        <title>{t.seo_home_title}</title>
        <meta name="description" content={t.seo_home_desc} />
        <meta name="keywords" content="extensions capillaires, clips cheveux, extensions clip, pose rapide, volume cheveux" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={t.seo_home_title} />
        <meta property="og:description" content={t.seo_home_desc} />
        <meta property="og:image" content="/images/logo_final.png" />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Store',
            name: 'GlowWorld',
            description: t.seo_home_desc,
            url: window.location.origin,
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden px-6 bg-gradient-to-br from-slate-950 via-rose-950/20 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.08)_0%,transparent_70%)]" />
        <div className="relative z-10 max-w-4xl text-center pb-12 pt-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1 bg-rose-500/20 border border-rose-400/40 rounded-full text-xs font-black uppercase tracking-[0.3em] text-rose-300">
                <Sparkles className="w-3.5 h-3.5" />
                {t._lang === 'fr' ? 'Nouvelle collection' : t._lang === 'en' ? 'New collection' : 'Nueva colección'}
              </span>
            </div>

            <h1 className="text-[10px] font-bold mb-4 text-white/40 uppercase tracking-widest">{t.h1_seo}</h1>

            <p className="text-white text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
              {t.hero_title} <br />
              <span className="text-rose-400">{t.hero_subtitle}</span>
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 md:p-8 rounded-3xl mb-12 max-w-3xl mx-auto shadow-2xl"
            >
              <p className="text-xl md:text-2xl text-white font-bold leading-tight">
                {t.hero_desc_prefix}
                <span className="text-rose-300">{t.hero_desc_highlight}</span>
              </p>
            </motion.div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full md:w-auto bg-rose-500 text-white px-8 py-4 rounded-full font-black uppercase tracking-widest hover:bg-rose-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(244,63,94,0.3)]"
              >
                <Scissors className="w-5 h-5" />
                {t.hero_btn_primary}
              </button>
              <Link
                to="/catalog"
                className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold border border-white/20 hover:bg-white/10 transition-all text-white"
              >
                <Globe className="w-5 h-5" />
                {t.hero_btn_secondary}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
              {t._lang === 'fr' ? (
                <>La <span className="text-rose-400">Collection</span></>
              ) : t._lang === 'en' ? (
                <>The <span className="text-rose-400">Collection</span></>
              ) : (
                <>La <span className="text-rose-400">Colección</span></>
              )}
            </h2>
            <p className="text-white/50 max-w-md">
              {t._lang === 'fr'
                ? 'Extensions clip et clips capillaires premium pour toutes les coiffures.'
                : t._lang === 'en'
                  ? 'Premium clip-in extensions and hair clips for every hairstyle.'
                  : 'Extensions clip y clips capilares premium para todos los peinados.'}
            </p>
          </div>
          <Link to="/catalog" className="group flex items-center gap-2 font-bold uppercase tracking-widest text-sm hover:text-rose-400">
            {t._lang === 'fr' ? 'Voir tout le catalogue' : t._lang === 'en' ? 'View full catalog' : 'Ver todo el catálogo'}{' '}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} t={t} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-16">{t.how_title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: '01', title: t.how_step1_t, desc: t.how_step1_d },
              { step: '02', title: t.how_step2_t, desc: t.how_step2_d },
              { step: '03', title: t.how_step3_t, desc: t.how_step3_d },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-2xl font-black text-rose-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Scissors, text: t._lang === 'fr' ? 'Pose en 2 minutes' : t._lang === 'en' ? '2-minute application' : 'Aplicación en 2 min' },
            { icon: Globe, text: t._lang === 'fr' ? 'Livraison Internationale Offerte' : t._lang === 'en' ? 'Free International Shipping' : 'Envío Internacional Gratis' },
            { icon: Sparkles, text: t._lang === 'fr' ? 'Résultat Naturel Garanti' : t._lang === 'en' ? 'Natural Result Guaranteed' : 'Resultado Natural Garantizado' },
            { icon: CheckCircle, text: t._lang === 'fr' ? 'Garantie 30 jours' : t._lang === 'en' ? '30-Day Guarantee' : 'Garantía 30 días' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
              <item.icon className="w-5 h-5 text-rose-400" />
              <span className="text-xs font-bold uppercase tracking-widest">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-rose-950/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-16">
            {t._lang === 'fr' ? (
              <>Ce qu'elles en <span className="text-rose-400">disent</span></>
            ) : t._lang === 'en' ? (
              <>What they <span className="text-rose-400">say</span></>
            ) : (
              <>Lo que <span className="text-rose-400">dicen</span></>
            )}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Léa M.',
                text: t._lang === 'fr'
                  ? "Incroyable ! Pose en 2 minutes chrono et le résultat est totalement naturel. Je ne peux plus m'en passer."
                  : t._lang === 'en'
                    ? "Incredible! Applied in exactly 2 minutes and the result is completely natural. I can't live without it now."
                    : '¡Increíble! Aplicación en 2 minutos exactos y el resultado es totalmente natural. Ya no puedo vivir sin ellas.',
              },
              {
                name: 'Sofia R.',
                text: t._lang === 'fr'
                  ? "J'ai commandé l'extension bouclée dorée — le volume est magnifique et personne ne voit les clips. Parfait !"
                  : t._lang === 'en'
                    ? "I ordered the golden curly extension — the volume is gorgeous and nobody can see the clips. Perfect!"
                    : 'Pedí la extensión rizada dorada — el volumen es precioso y nadie ve los clips. ¡Perfecto!',
              },
              {
                name: 'Marie D.',
                text: t._lang === 'fr'
                  ? "Qualité top, livraison rapide. La frange clip est ma nouvelle meilleure amie !"
                  : t._lang === 'en'
                    ? 'Top quality, fast delivery. The clip fringe is my new best friend!'
                    : '¡Calidad superior, envío rápido. El clip de flequillo es mi nueva mejor amiga!',
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-slate-900 p-8 rounded-2xl border border-white/10 text-left relative">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-rose-400 text-rose-400" />
                  ))}
                </div>
                <p className="text-lg italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">{testimonial.name[0]}</div>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-xs text-white/40">
                      {t._lang === 'fr' ? 'Cliente vérifiée' : t._lang === 'en' ? 'Verified customer' : 'Clienta verificada'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
