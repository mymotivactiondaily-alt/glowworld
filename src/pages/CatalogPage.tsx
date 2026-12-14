import type { Product, Translation } from '../types';

interface CatalogPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const CatalogPage = (_props: CatalogPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
