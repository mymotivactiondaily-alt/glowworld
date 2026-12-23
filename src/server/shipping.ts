// Option de livraison Stripe, calculée depuis les lignes validées du catalogue.
import type Stripe from 'stripe';
import { shippingCents } from '../lib/cart.js';
import type { Lang } from '../types.js';
import type { CheckoutLine } from './checkout.js';

const NAMES: Record<Lang, string> = {
  fr: 'Livraison standard',
  en: 'Standard shipping',
  es: 'Envío estándar',
};

export const shippingOptions = (
  lines: CheckoutLine[],
  lang: Lang,
): Stripe.Checkout.SessionCreateParams.ShippingOption[] => {
  const subtotal = lines.reduce((sum, line) => sum + Math.round(line.price * 100) * line.quantity, 0);
  return [
    {
      shipping_rate_data: {
        type: 'fixed_amount',
        fixed_amount: { amount: shippingCents(subtotal), currency: 'eur' },
        display_name: NAMES[lang],
      },
    },
  ];
};
