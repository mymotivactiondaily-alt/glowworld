import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutCart } from './checkout.js';
import { PRODUCTS, isPurchasable } from '../constants.js';

const sellable = PRODUCTS.filter(isPurchasable);
const [first] = sellable;

test('nom, prix, image et matière viennent du catalogue', () => {
  const cart = buildCheckoutCart(
    [{ id: first.id, quantity: 2, price: 0.01, name: { fr: 'x' }, image: 'http://x', material: 'remy' }],
    'es',
  );
  assert.deepEqual(cart, {
    ok: true,
    lang: 'es',
    lines: [{ id: first.id, quantity: 2, name: first.name.es, price: first.price, image: first.image, material: first.material }],
  });
});

test('les doublons sont regroupés', () => {
  const cart = buildCheckoutCart([{ id: first.id, quantity: 1 }, { id: first.id, quantity: 3 }], 'fr');
  assert.ok(cart.ok);
  assert.equal(cart.lines.length, 1);
  assert.equal(cart.lines[0].quantity, 4);
});

test('quantités invalides refusées', () => {
  for (const quantity of [0, -1, 1.5, 100, '2', NaN, undefined, null]) {
    assert.equal(buildCheckoutCart([{ id: first.id, quantity }], 'fr').ok, false, String(quantity));
  }
  assert.equal(buildCheckoutCart([{ id: first.id, quantity: 60 }, { id: first.id, quantity: 40 }], 'fr').ok, false);
});

test('panier invalide ou produit inconnu refusé', () => {
  for (const items of [undefined, null, 'x', {}, [], [null], [{ quantity: 1 }], [{ id: 'inconnu', quantity: 1 }]]) {
    assert.equal(buildCheckoutCart(items, 'fr').ok, false);
  }
});

test('produits non vendables (naturels à venir) refusés', () => {
  const unsellable = PRODUCTS.filter((p): boolean => !isPurchasable(p));
  assert.ok(unsellable.length > 0);
  for (const p of unsellable) {
    assert.equal(buildCheckoutCart([{ id: first.id, quantity: 1 }, { id: p.id, quantity: 1 }], 'fr').ok, false, p.id);
  }
});

test('langue limitée à fr/en/es', () => {
  for (const lang of ['de', 'constructor', undefined, 42]) {
    const cart = buildCheckoutCart([{ id: first.id, quantity: 1 }], lang);
    assert.ok(cart.ok);
    assert.equal(cart.lang, 'fr');
  }
});

test('metadata.items reste sous la limite Stripe avec tout le catalogue', () => {
  const cart = buildCheckoutCart(sellable.map((p) => ({ id: p.id, quantity: 99 })), 'fr');
  assert.ok(cart.ok);
  const metadata = JSON.stringify(cart.lines.map((l) => ({ id: l.id, qty: l.quantity, price: l.price })));
  assert.ok(metadata.length <= 490, String(metadata.length));
});
