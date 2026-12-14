import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Scissors } from 'lucide-react';

const NAMES = ['Léa', 'Sophie', 'Marie', 'Emma', 'Chloé', 'Lucie', 'Jade', 'Manon', 'Inès', 'Clara', 'Elisa', 'Nora'];
const LOCATIONS = [
  { city: 'Paris', product: 'Extension Lisse Chocolat', code: 'fr' },
  { city: 'Lyon', product: 'Extension Bouclé Doré', code: 'fr' },
  { city: 'Bruxelles', product: 'Clip Frange Effleurement', code: 'be' },
  { city: 'Genève', product: 'Extension Tie & Dye Caramel', code: 'ch' },
  { city: 'Montréal', product: 'Pack Starter Trio', code: 'ca' },
  { city: 'Bordeaux', product: 'Clip Chignon Express', code: 'fr' },
  { city: 'Marseille', product: 'Extension Ponytail Élite', code: 'fr' },
  { city: 'Madrid', product: 'Clip Volume Couronne', code: 'es' },
  { city: 'Barcelone', product: 'Extension Lisse Chocolat', code: 'es' },
  { city: 'Toulouse', product: 'Extension Bouclé Doré', code: 'fr' },
  { city: 'Nice', product: 'Pack Starter Trio', code: 'fr' },
  { city: 'Toronto', product: 'Extension Ponytail Élite', code: 'ca' },
];

export const SocialProof = () => {
  const [visible, setVisible] = useState(false);
  const [purchase, setPurchase] = useState({ name: 'Léa', city: 'Paris', product: 'Extension Lisse Chocolat', code: 'fr' });

  useEffect(() => {
    const interval = setInterval(() => {
      const loc = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
      setPurchase({
        name: NAMES[Math.floor(Math.random() * NAMES.length)],
        city: loc.city,
        product: loc.product,
        code: loc.code,
      });
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="fixed bottom-6 left-6 z-[100] bg-slate-900 border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-4 min-w-[280px] max-w-sm"
        >
          <div className="w-12 h-12 bg-rose-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Scissors className="text-white w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold">
              {purchase.name} de {purchase.city}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-[10px] text-white/50">Vient de commander : {purchase.product}</p>
              <img
                src={`https://flagcdn.com/w20/${purchase.code}.png`}
                alt={purchase.city}
                className="w-4 h-auto rounded-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] text-rose-400 font-bold mt-1">Il y a quelques instants</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
