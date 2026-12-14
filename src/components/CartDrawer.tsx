import type { CartItem, Translation } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  t: Translation;
  onCheckout: () => void;
  isCheckingOut: boolean;
  onAddToCart: (product: any) => void;
}

export const CartDrawer = (_props: CartDrawerProps) => {
  return <div />;
};
