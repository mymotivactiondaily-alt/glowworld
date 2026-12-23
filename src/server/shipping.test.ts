import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutCart, MAX_QUANTITY } from './checkout';
import { shippingOptions } from './shipping';
import { OFFER } from '../config/offers';
import { isPurchasable, PRODUCTS } from '../constants';
import { shippingCents } from '../lib/cart';
import type { CheckoutLine } from './checkout';

const line = (price: number, quantity = 1): CheckoutLine => ({
  id: 'test', quantity, price, name: 'Test', image: '', material: 'synthetic',
});
const amount = (lines: CheckoutLine[]) => shippingOptions(lines, 'fr')[0].shipping_rate_data!.fixed_amount!.amount;

test('port : 34,99 € payant, 35,00 € offert, panier vide à 0', () => {
  assert.equal(shippingCents(3499), 490);
  assert.equal(shippingCents(3500), 0);
  assert.equal(shippingCents(0), 0);
  assert.equal(amount([line(34.99)]), 490);
  assert.equal(amount([line(35)]), 0);
  assert.equal(amount([line(17.5, 2)]), 0);
});

test('un seul tarif fixe en euros, nommé dans la langue, sans délai', () => {
  for (const [lang, name] of [['fr', 'Livraison standard'], ['en', 'Standard shipping'], ['es', 'Envío estándar']] as const) {
    assert.deepEqual(shippingOptions([line(22.99)], lang), [
      { shipping_rate_data: { type: 'fixed_amount', fixed_amount: { amount: 490, currency: 'eur' }, display_name: name } },
    ]);
  }
});

test('les montants envoyés par le navigateur sont ignorés', () => {
  const forged = [{ id: 'ponytail-wrap', quantity: 1, price: 99, shipping: 0, shipping_options: [] }];
  const cart = buildCheckoutCart(forged, 'fr');
  assert.ok(cart.ok);
  assert.equal(amount(cart.lines), 490);
});

// Entre 35,00 et 38,88 €, -10 % ferait passer le panier sous 35 € alors que le port reste offert.
test('aucun panier possible avec le catalogue ne tombe entre 35,00 et 38,88 €', () => {
  const low = OFFER.freeShippingFrom * 100;
  const high = Math.ceil(low / (1 - OFFER.welcomePercent / 100)) - 1;
  assert.equal(high, 3888);
  const products = PRODUCTS.filter(isPurchasable).map((p) => ({ id: p.id, cents: Math.round(p.price * 100) }));
  const found: string[] = [];
  const explore = (from: number, total: number, ids: string[]) => {
    if (total >= low) return void found.push(`${ids.join(' + ')} = ${total} c`);
    for (let i = from; i < products.length; i++) {
      const next = total + products[i].cents;
      if (next <= high && ids.filter((id) => id === products[i].id).length < MAX_QUANTITY) {
        explore(i, next, [...ids, products[i].id]);
      }
    }
  };
  explore(0, 0, []);
  assert.deepEqual(found, []);
});
