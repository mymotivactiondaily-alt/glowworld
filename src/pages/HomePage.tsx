import type { Product, Translation } from '../types';

interface HomePageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const HomePage = (_props: HomePageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
