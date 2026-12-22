import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildOrdersCsv, formatItems, orderDate, orderItemName } from './orders.js';
import { PRODUCTS } from '../constants.js';

const [product] = PRODUCTS;

test('format réel {id, qty, price} : le nom vient du catalogue', () => {
  assert.equal(formatItems([{ id: product.id, qty: 2, price: 12 }], ', '), `${product.name.fr} (x2)`);
});

test('anciennes commandes et produits inconnus restent lisibles', () => {
  assert.equal(orderItemName({ id: 'ancien', qty: 1, name: { fr: 'Bracelet' } }), 'Bracelet');
  assert.equal(orderItemName({ id: 'ancien', qty: 1, name: 'Bracelet LED' }), 'Bracelet LED');
  assert.equal(orderItemName({ id: 'ancien', qty: 1 }), 'ancien');
  assert.equal(formatItems(undefined, ', '), '');
});

test('date réelle de la commande, jamais celle du jour par défaut', () => {
  const iso = '2025-03-04T05:06:07.000Z';
  const seconds = Date.parse(iso) / 1000;
  assert.equal(orderDate({ _seconds: seconds, _nanoseconds: 0 })?.toISOString(), iso);
  assert.equal(orderDate({ toDate: () => new Date(iso) })?.toISOString(), iso);
  assert.equal(orderDate(undefined), null);
});

test('CSV : noms des produits dans la colonne Items', () => {
  const csv = buildOrdersCsv([{ orderId: 'cs_1', items: [{ id: product.id, qty: 1, price: 12 }] }]);
  assert.ok(csv.includes(`"${product.name.fr} (x1)"`));
  assert.ok(!csv.includes('undefined'));
});

test('CSV : les formules sont neutralisées', () => {
  for (const start of ['=', '+', '-', '@', '\t', '\r']) {
    const csv = buildOrdersCsv([{ shipping: { name: `${start}HYPERLINK("x")` } }]);
    assert.ok(csv.includes(`"'${start}HYPERLINK(""x"")"`), JSON.stringify(start));
  }
  assert.ok(buildOrdersCsv([{ email: 'a@b.test', amount: 12 }]).includes('"a@b.test","12"'));
});
