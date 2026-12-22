import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { createAdminAuth } from './adminAuth.js';

const SECRET = 'cle-factice-de-test';

async function withApp(
  options: Parameters<typeof createAdminAuth>[0],
  run: (call: (key?: string, forwarded?: string) => Promise<number>) => Promise<void>,
) {
  const app = express();
  app.get('/admin', createAdminAuth(options), (_req, res) => { res.json([]); });
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/admin`;
  try {
    await run(async (key, forwarded) => {
      const headers: Record<string, string> = {};
      if (key !== undefined) headers['x-admin-key'] = key;
      if (forwarded) headers['x-forwarded-for'] = forwarded;
      return (await fetch(url, { headers })).status;
    });
  } finally {
    server.close();
  }
}

test('bonne clé acceptée, clé absente ou fausse refusée', async () => {
  await withApp({ getSecret: () => SECRET }, async (call) => {
    assert.equal(await call(SECRET), 200);
    for (const key of [undefined, '', 'x', SECRET.slice(0, -1), `${SECRET}x`]) {
      assert.equal(await call(key), 401, String(key));
    }
  });
});

test('tout est refusé si la variable est absente ou vide', async () => {
  for (const secret of [undefined, '']) {
    await withApp({ getSecret: () => secret }, async (call) => {
      for (const key of [undefined, '', 'undefined', SECRET]) assert.equal(await call(key), 401);
    });
  }
});

test('blocage après des essais ratés, puis déblocage', async () => {
  let time = 1000;
  await withApp({ getSecret: () => SECRET, maxPerClient: 3, windowMs: 100, now: () => time }, async (call) => {
    for (let i = 0; i < 3; i++) assert.equal(await call('faux'), 401);
    assert.equal(await call(SECRET), 429);
    time += 100;
    assert.equal(await call(SECRET), 200);
  });
});

test('les appels sans clé ne comptent pas', async () => {
  await withApp({ getSecret: () => SECRET, maxPerClient: 1, maxTotal: 1 }, async (call) => {
    for (let i = 0; i < 5; i++) assert.equal(await call(), 401);
    assert.equal(await call(SECRET), 200);
  });
});

test('le début de X-Forwarded-For, falsifiable, ne contourne pas la limite', async () => {
  await withApp({ getSecret: () => SECRET, maxPerClient: 2 }, async (call) => {
    assert.equal(await call('faux', '1.1.1.1, 9.9.9.9'), 401);
    assert.equal(await call('faux', '2.2.2.2, 9.9.9.9'), 401);
    assert.equal(await call('faux', '3.3.3.3, 9.9.9.9'), 429);
    assert.equal(await call(SECRET, '8.8.8.8'), 200);
  });
});

test('limite globale même si l’adresse change à chaque essai', async () => {
  await withApp({ getSecret: () => SECRET, maxTotal: 3 }, async (call) => {
    for (let i = 0; i < 3; i++) assert.equal(await call('faux', `10.0.0.${i}`), 401);
    assert.equal(await call('faux', '10.0.0.99'), 429);
  });
});

test('les deux routes admin de server.ts passent par ce contrôle', () => {
  const source = readFileSync(new URL('../../server.ts', import.meta.url), 'utf-8');
  assert.match(source, /app\.get\("\/api\/admin\/orders", requireAdmin,/);
  assert.match(source, /app\.post\("\/api\/export-csv", requireAdmin,/);
});
