// Panier reçu du navigateur : seuls id et quantity sont lus. Tout le reste vient du catalogue.
import { PRODUCTS, isPurchasable } from '../constants.js';
import type { Lang, Product } from '../types.js';

export const MAX_QUANTITY = 99;
export const CART_ERROR = 'Unknown or unavailable product in cart.';

export interface CheckoutLine {
  id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
  material: Product['material'];
}

export type CheckoutCart =
  | { ok: true; lang: Lang; lines: CheckoutLine[] }
  | { ok: false; error: string };

const toLang = (value: unknown): Lang => (value === 'en' || value === 'es' ? value : 'fr');

const isQuantity = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= MAX_QUANTITY;

export function buildCheckoutCart(rawItems: unknown, rawLang: unknown): CheckoutCart {
  const invalid: CheckoutCart = { ok: false, error: CART_ERROR };
  if (!Array.isArray(rawItems) || rawItems.length === 0) return invalid;

  // Regroupe les doublons ; la limite s'applique aussi au total par produit.
  const quantities = new Map<string, number>();
  for (const item of rawItems) {
    const { id, quantity } = (item ?? {}) as { id?: unknown; quantity?: unknown };
    if (typeof id !== 'string' || !isQuantity(quantity)) return invalid;
    const total = (quantities.get(id) ?? 0) + quantity;
    if (total > MAX_QUANTITY) return invalid;
    quantities.set(id, total);
  }

  const lang = toLang(rawLang);
  const lines: CheckoutLine[] = [];
  for (const [id, quantity] of quantities) {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product || !isPurchasable(product)) return invalid;
    lines.push({
      id,
      quantity,
      name: product.name[lang],
      price: product.price,
      image: product.image,
      material: product.material,
    });
  }

  return { ok: true, lang, lines };
}
