const { expectPage } = require('../../src/api/contracts');
const { test, expect } = require('../../fixtures/shop');

test('catalog price and identity match the detail endpoint', async ({ shop, items }) => {
  const { id, name, price } = items[0];
  expect(await shop.read('/products/' + id)).toMatchObject({ id, name, price });
});

test('an unmatched product search returns an empty page', async ({ shop }) => {
  const result = await shop.read('/products/search?q=zznomatch98765');
  expect(result.data).toEqual([]);
  expect(result.total).toBe(0);
});

test('pagination metadata describes the first and last pages without overlapping IDs', async ({ shop }) => {
  const first = await shop.products({ page: 1 });
  expectPage(first, 1);
  expect(first.last_page).toBeGreaterThan(1);
  const last = await shop.products({ page: first.last_page });
  expectPage(last, first.last_page);
  expect(last.total).toBe(first.total);
  expect(last.to).toBe(first.total);
  const ids = first.data.map(p => p.id);
  for (const product of last.data) expect(ids).not.toContain(product.id);
});

for (const direction of ['asc', 'desc']) {
  test('prices stay in ' + direction + ' order across a page boundary', async ({ shop }) => {
    const sort = 'price,' + direction;
    const first = await shop.products({ sort, page: 1 });
    const second = await shop.products({ sort, page: 2 });
    expectPage(first, 1);
    expectPage(second, 2);
    const prices = [...first.data, ...second.data].map(p => p.price);
    expect(new Set(prices).size).toBeGreaterThan(1);
    expect(prices).toEqual([...prices].sort((a, b) => direction === 'asc' ? a - b : b - a));
  });
}

test('brand and category filters intersect without dropping the reference product', async ({ shop, items }) => {
  const item = items[0];
  const { data } = await shop.products({ by_brand: item.brand.id, by_category: item.category.id });
  expect(data.map(p => p.id)).toContain(item.id);
  for (const p of data) {
    expect(p.brand.id).toBe(item.brand.id);
    expect(p.category.id).toBe(item.category.id);
  }
});

test('eco-friendly results only contain eligible products', async ({ shop }) => {
  const { data } = await shop.products({ eco_friendly: 'true' });
  expect(data.length).toBeGreaterThan(0);
  for (const item of data) expect(item.is_eco_friendly).toBe(true);
});
