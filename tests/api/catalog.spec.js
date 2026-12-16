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
