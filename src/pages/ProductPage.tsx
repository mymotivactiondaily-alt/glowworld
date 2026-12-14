import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { ShoppingCart, Star, Globe, CheckCircle, ArrowLeft, Tag } from 'lucide-react';
import { cn } from '../lib/utils';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import type { Product, Translation } from '../types';

interface ProductPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

const CATEGORY_COLOR: Record<string, string> = {
  extension: 'bg-rose-500',
  clip: 'bg-violet-500',
  pack: 'bg-amber-500 text-black',
};

export const ProductPage = ({ onAddToCart, t }: ProductPageProps) => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== id).slice(0, 3);
  const canonicalUrl = window.location.origin + `/product/${id}`;
  const lang = (t._lang as 'fr' | 'en' | 'es') || 'fr';

  const [viewers, setViewers] = useState(Math.floor(Math.random() * 8) + 3);
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers((prev) => Math.max(2, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!product) {
    return (
      <div className="pt-32 pb-24 px-6 text-center">
        <h1 className="text-4xl font-black mb-8">
          {lang === 'fr' ? 'Produit non trouvé' : lang === 'en' ? 'Product not found' : 'Producto no encontrado'}
        </h1>
        <Link to="/catalog" className="text-rose-400 font-bold flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          {lang === 'fr' ? 'Retour au catalogue' : lang === 'en' ? 'Back to catalog' : 'Volver al catálogo'}
        </Link>
      </div>
    );
  }

  const catColorClass = CATEGORY_COLOR[product.category] ?? 'bg-white/20';

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Helmet>
        <title>{product.name} | GlowWorld</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="product" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org/',
            '@type': 'Product',
            name: product.name,
            image: [product.image],
            description: product.description,
            sku: product.id,
            brand: { '@type': 'Brand', name: 'GlowWorld' },
            offers: {
              '@type': 'Offer',
              url: canonicalUrl,
              priceCurrency: 'EUR',
              price: product.price,
              availability: 'https://schema.org/InStock',
            },
          })}
        </script>
      </Helmet>

      <Link
        to="/catalog"
        className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-12 font-bold uppercase text-xs tracking-widest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        {lang === 'fr' ? 'Retour au catalogue' : lang === 'en' ? 'Back to catalog' : 'Volver al catálogo'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl sticky top-32"
        >
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" referrerPolicy="no-referrer" />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className={cn('px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-white', catColorClass)}>
              {product.category}
            </span>
            {product.length && (
              <span className="flex items-center gap-1 px-3 py-1 bg-white/10 rounded-full text-xs font-bold text-white/70">
                <Tag className="w-3 h-3" /> {product.length}
              </span>
            )}
            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-400/20 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                {viewers} {lang === 'fr' ? 'personnes consultent ce produit' : lang === 'en' ? 'people are viewing this' : 'personas están viendo esto'}
              </span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">{product.name}</h1>

          <div className="flex items-center gap-4 mb-8">
            <p className="text-4xl font-black text-rose-400">{product.price}€</p>
            <div className="flex flex-col">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">
                128 {lang === 'fr' ? 'avis vérifiés' : 'verified reviews'}
              </span>
            </div>
          </div>

          <p className="text-xl text-white/70 mb-8 leading-relaxed">{product.longDescription || product.description}</p>

          <div className="space-y-4 mb-10">
            <h3 className="font-black uppercase tracking-widest text-xs text-white/50">
              {lang === 'fr' ? 'Caractéristiques' : lang === 'en' ? 'Features' : 'Características'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <CheckCircle className="w-5 h-5 text-rose-400" />
                  <span className="text-sm font-bold">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => product.isAvailable !== false && onAddToCart(product)}
            disabled={product.isAvailable === false}
            className={cn(
              "w-full font-black py-6 rounded-2xl uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-2xl mb-8",
              product.isAvailable !== false
                ? "bg-rose-500 text-white hover:bg-rose-400"
                : "bg-white/10 text-white/40 cursor-not-allowed border border-white/10"
            )}
          >
            <ShoppingCart className="w-6 h-6" />
            {product.isAvailable !== false
              ? (lang === 'fr' ? 'Ajouter au panier' : lang === 'en' ? 'Add to cart' : 'Añadir al carrito')
              : (lang === 'fr' ? 'Bientôt disponible' : lang === 'en' ? 'Coming Soon' : 'Próximamente')
            }
          </button>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <Globe className="w-5 h-5 text-rose-400 mx-auto mb-2" />
              <p className="text-[8px] font-black uppercase tracking-widest leading-tight">{t.shipping_info}</p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle className="w-5 h-5 text-rose-400 mx-auto mb-2" />
              <p className="text-[8px] font-black uppercase tracking-widest leading-tight">
                {lang === 'fr' ? 'Résultat naturel garanti' : lang === 'en' ? 'Natural result guaranteed' : 'Resultado natural garantizado'}
              </p>
            </div>
            <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
              <CheckCircle className="w-5 h-5 text-rose-400 mx-auto mb-2" />
              <p className="text-[8px] font-black uppercase tracking-widest leading-tight">{t.trust_badge}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* FAQ Section */}
      <section className="mb-24">
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-12 text-center">
          {lang === 'fr' ? 'Questions Fréquentes' : lang === 'en' ? 'FAQ' : 'Preguntas Frecuentes'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              q: { fr: 'La pose abîme-t-elle les cheveux ?', en: 'Does application damage hair?', es: '¿La aplicación daña el cabello?' },
              a: { fr: "Non. Les clips GlowWorld sont conçus pour s'ouvrir et se fermer sans tirer ni casser les cheveux naturels.", en: 'No. GlowWorld clips are designed to open and close without pulling or breaking natural hair.', es: 'No. Los clips GlowWorld están diseñados para abrirse y cerrarse sin tirar ni romper el cabello natural.' },
            },
            {
              q: { fr: 'Combien de temps dure une extension ?', en: 'How long does an extension last?', es: '¿Cuánto dura una extensión?' },
              a: { fr: "Avec un entretien adapté, nos extensions clip durent 3 à 6 mois d'utilisation régulière.", en: 'With proper care, our clip-in extensions last 3 to 6 months of regular use.', es: 'Con el cuidado adecuado, nuestras extensions clip duran de 3 a 6 meses de uso regular.' },
            },
            {
              q: { fr: 'Peut-on chauffer les extensions ?', en: 'Can extensions be heat-styled?', es: '¿Se pueden calentar las extensiones?' },
              a: { fr: "Nos extensions supportent une chaleur légère (moins de 150°C). Évitez les fers à lisser à haute température.", en: 'Our extensions withstand light heat (under 150°C). Avoid high-temperature straighteners.', es: 'Nuestras extensiones soportan calor ligero (menos de 150°C). Evite las planchas a alta temperatura.' },
            },
            {
              q: { fr: 'Quels sont les délais de livraison ?', en: 'What are the delivery times?', es: '¿Cuáles son los plazos de entrega?' },
              a: { fr: 'Comptez 7 à 12 jours ouvrés pour recevoir votre commande. La livraison est entièrement gratuite et suivie.', en: 'Allow 7 to 12 business days to receive your order. Shipping is completely free and tracked.', es: 'Cuenta con 7 a 12 días hábiles para recibir tu pedido. El envío es totalmente gratuito y seguido.' },
            },
            {
              q: { fr: 'Comment laver mes extensions ?', en: 'How do I wash my extensions?', es: '¿Cómo lavo mis extensiones?' },
              a: { fr: "Lavez à l'eau froide avec un shampoing doux, sans sulfates. Séchez à l'air libre, évitez le sèche-cheveux.", en: 'Wash in cool water with a gentle, sulfate-free shampoo. Air dry; avoid blow-drying.', es: 'Lavar con agua fría y champú suave sin sulfatos. Secar al aire libre, evitar el secador.' },
            },
            {
              q: { fr: 'Puis-je retourner le produit ?', en: 'Can I return the product?', es: '¿Puedo devolver el producto?' },
              a: { fr: "Oui. Vous disposez de 30 jours après réception pour retourner un produit non utilisé dans son emballage d'origine.", en: 'Yes. You have 30 days after receipt to return an unused product in its original packaging.', es: 'Sí. Tienes 30 días tras la recepción para devolver un producto sin usar en su embalaje original.' },
            },
          ].map((faq, i) => (
            <div key={i} className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="font-bold mb-2 text-rose-400">? {faq.q[lang as keyof typeof faq.q]}</h4>
              <p className="text-sm text-white/60 leading-relaxed">{faq.a[lang as keyof typeof faq.a]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section>
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-12">
          {lang === 'fr' ? 'Vous aimerez aussi' : lang === 'en' ? 'You might also like' : 'También te gustará'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
};
