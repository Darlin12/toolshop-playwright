const { test, expect } = require('../../fixtures/shop');
const { subtotal } = require('../../src/data/products');

async function assertRendered(catalog, response, parameters) {
  expect(response.status()).toBe(200);
  expect(response.request().postDataJSON()).toMatchObject(parameters);
  const result = await response.json();
  expect(result.data.length).toBeGreaterThan(0);
  await expect(catalog.products).toHaveText(result.data.map(p => p.name));
  await expect(catalog.prices).toHaveText(result.data.map(p => subtotal([[p, 1]])));
  return result.data;
}

test('search sends the typed phrase and renders matching names and prices', async ({ catalog }) => {
  await catalog.open();
  const items = await assertRendered(catalog, await catalog.search('pliers'), { q: 'pliers' });
  for (const item of items) expect(item.name).toMatch(/pliers/i);
});

test('price sorting persists across pages without stale product cards', async ({ catalog }) => {
  await catalog.open();
  const sort = 'price,asc';
  const first = await assertRendered(catalog, await catalog.sortBy(sort), { sort });
  const next = await assertRendered(catalog, await catalog.nextPage(), { sort, page: '2' });
  const products = [...first, ...next];
  expect(new Set(products.map(p => p.id)).size).toBe(products.length);
  const prices = products.map(p => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('eco filter only displays eligible products', async ({ catalog }) => {
  await catalog.open();
  const items = await assertRendered(catalog, await catalog.ecoOnly(), { eco_friendly: 'true' });
  for (const item of items) expect(item.is_eco_friendly).toBe(true);
});

test('comparison keeps prices aligned with the two selected products', async ({ catalog, comparison }) => {
  await catalog.open();
  const { names, prices } = await catalog.compareFirstPair();
  await expect(comparison.names).toHaveText(names);
  await expect(comparison.prices).toHaveText(prices);
  await comparison.showDifferences();
  await expect(comparison.names).toHaveText(names);
  if (prices[0] !== prices[1]) await expect(comparison.prices).toHaveText(prices);
});
