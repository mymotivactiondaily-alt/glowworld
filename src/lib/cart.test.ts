import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartLines, clampQuantity, formatEuro, freeShipping, mergeCarts, subtotalCents } from './cart';
import { PRODUCTS } from '../constants';
import { TRANSLATIONS } from '../i18n/translations';
import type { CartItem } from '../types';

const item = (id: string, quantity: number): CartItem => ({ ...PRODUCTS.find((p) => p.id === id)!, quantity });

test('quantité bornée entre 1 et 99', () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(100), 99);
  assert.equal(clampQuantity(Number.NaN), 1);
  assert.equal(clampQuantity(42), 42);
});

test('la fusion des paniers ne dépasse jamais 99', () => {
  const merged = mergeCarts([item('halo-extension', 98)], [item('halo-extension', 5)], false);
  assert.equal(merged[0].quantity, 99);
  assert.equal(mergeCarts([item('halo-extension', 250)], [], true)[0].quantity, 99);
  assert.equal(mergeCarts([item('halo-extension', 2)], [item('halo-extension', 3)], true)[0].quantity, 3);
});

test('les prix viennent du catalogue et se calculent en centimes', () => {
  const lines = cartLines([
    { ...item('halo-extension', 3), price: 0.01 },
    item('ponytail-wrap', 1),
  ]);
  assert.equal(lines[0].totalCents, 11997);
  assert.equal(subtotalCents(lines), 14296);
});

test('article absent ou indisponible : signalé et hors sous-total', () => {
  const lines = cartLines([
    { ...item('halo-extension', 1), id: 'disparu' },
    item('clip-curly', 2),
  ]);
  assert.deepEqual(lines.map((l) => l.available), [false, false]);
  assert.equal(subtotalCents(lines), 0);
});

test('seuil de livraison offerte', () => {
  assert.deepEqual(freeShipping(2499), { reached: false, remainingCents: 1001, percent: (2499 / 3500) * 100 });
  assert.equal(freeShipping(3500).reached, true);
  assert.equal(freeShipping(9999).percent, 100);
});

test('montants au format de chaque langue', () => {
  assert.equal(formatEuro(3999, 'fr'), '39,99\u00A0€');
  assert.equal(formatEuro(3999, 'en'), '€39.99');
  assert.equal(formatEuro(3999, 'es'), '39,99\u00A0€');
});

test('les textes du panier ont les mêmes repères dans les trois langues', () => {
  const marks = (s: string) => (s.match(/\{\w+\}|\*/g) ?? []).sort();
  const keys = Object.keys(TRANSLATIONS.fr).filter((k) => k.startsWith('cart_')) as (keyof typeof TRANSLATIONS.fr)[];
  for (const key of keys) {
    for (const lang of ['en', 'es'] as const) {
      assert.ok(TRANSLATIONS[lang][key], `${lang}.${key}`);
      assert.deepEqual(marks(TRANSLATIONS[lang][key]), marks(TRANSLATIONS.fr[key]), `${lang}.${key}`);
    }
  }
});
