// Calculs du panier, sans React ni Firebase (testables seuls).
import { OFFER } from '../config/offers';
import { isPurchasable, PRODUCTS } from '../constants';
import { MAX_QUANTITY } from '../server/checkout';
import type { CartItem, Lang, Product } from '../types';

export const clampQuantity = (quantity: number): number =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity) || 1));

/**
 * Réunit le panier enregistré et le panier à l'écran.
 * `sameShopper` : les deux peuvent contenir les mêmes articles (on garde la plus grande quantité) ;
 * sinon les articles à l'écran sont de nouveaux ajouts (on additionne).
 */
export const mergeCarts = (remote: CartItem[], local: CartItem[], sameShopper: boolean): CartItem[] => {
  const merged = [...remote];
  for (const item of local) {
    const i = merged.findIndex((m) => m.id === item.id);
    if (i < 0) merged.push(item);
    else {
      const quantity = sameShopper ? Math.max(merged[i].quantity, item.quantity) : merged[i].quantity + item.quantity;
      merged[i] = { ...merged[i], quantity };
    }
  }
  return merged.map((item) => ({ ...item, quantity: clampQuantity(item.quantity) }));
};

export interface CartLine {
  id: string;
  quantity: number;
  /** Fiche du catalogue ; absente si l'article n'existe plus. */
  product?: Product;
  available: boolean;
  unitCents: number;
  totalCents: number;
}

/** Lignes affichées : tout vient du catalogue, sauf l'id et la quantité. */
export const cartLines = (cart: CartItem[]): CartLine[] =>
  cart.map(({ id, quantity }) => {
    const product = PRODUCTS.find((p) => p.id === id);
    const available = !!product && isPurchasable(product);
    const unitCents = product && isPurchasable(product) ? Math.round(product.price * 100) : 0;
    return { id, quantity, product, available, unitCents, totalCents: unitCents * quantity };
  });

export const subtotalCents = (lines: CartLine[]): number => lines.reduce((sum, line) => sum + line.totalCents, 0);

export const freeShipping = (cents: number) => {
  const threshold = OFFER.freeShippingFrom * 100;
  return {
    reached: cents >= threshold,
    remainingCents: Math.max(0, threshold - cents),
    percent: Math.min(100, (cents / threshold) * 100),
  };
};

/** Port dû, en centimes, selon le sous-total avant remise. Rien à expédier : 0. */
export const shippingCents = (cents: number): number =>
  cents <= 0 || freeShipping(cents).reached ? 0 : Math.round(OFFER.shippingFee * 100);

const LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-IE', es: 'es-ES' };

export const formatEuro = (cents: number, lang: Lang): string =>
  new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency: 'EUR' }).format(cents / 100);
