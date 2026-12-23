import type { Lang } from '../types';

// PROVISOIRE, à confirmer par Bruno.
// Source unique des montants et du code promo : ne les écrire nulle part ailleurs.
export const OFFER = {
  freeShippingFrom: 35,
  /** Frais de port standard en euros, sous le seuil (avant remise). */
  shippingFee: 4.9,
  refundDays: 30,
  welcomePercent: 10,
  welcomeCode: 'BIENVENUE10',
} as const;

const NBSP = '\u00A0';

/** Montant en euros : « 35 € » (FR, ES) ou « €35 » (EN). */
export const formatAmount = (amount: number, lang: Lang): string =>
  lang === 'en' ? `€${amount}` : `${amount}${NBSP}€`;

/** Remplace {amount}, {days}, {percent}, {code}, {count} dans un texte. */
export const fillOffer = (
  template: string,
  lang: Lang,
  extra: Record<string, string | number> = {},
): string => {
  const vars: Record<string, string | number> = {
    amount: formatAmount(OFFER.freeShippingFrom, lang),
    days: OFFER.refundDays,
    percent: OFFER.welcomePercent,
    code: OFFER.welcomeCode,
    ...extra,
  };
  return template
    .replace(/ (?=[%€!?:;])/g, NBSP)
    .replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
};

/** Libellé du panier avec le bon pluriel (0 et 1 : singulier en français). */
export const cartLabel = (
  count: number,
  lang: Lang,
  one: string,
  other: string,
): string => fillOffer(new Intl.PluralRules(lang).select(count) === 'one' ? one : other, lang, { count });
