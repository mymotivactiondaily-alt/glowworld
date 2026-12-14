import type { Product, Translation } from '../types';

interface ProductPageProps {
  onAddToCart: (p: Product) => void;
  t: Translation;
}

export const ProductPage = (_props: ProductPageProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Bientôt disponible</p>
    </div>
  );
};
