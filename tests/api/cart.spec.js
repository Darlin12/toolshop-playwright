const { test, expect } = require('../../fixtures/shop');

test('@smoke cart stores the selected product, price and quantity', async ({ shop, cartId, items }) => {
  expect((await shop.add(cartId, items[0], 2)).ok()).toBe(true);
  const lines = await shop.lines(cartId);
  expect(lines).toHaveLength(1);
  expect(lines[0]).toMatchObject({ quantity: 2, product: { id: items[0].id } });
  expect(Number(lines[0].product.price)).toBe(Number(items[0].price));
});

test('adding another product preserves the first line', async ({ shop, cartId, items }) => {
  for (const [i, item] of items.slice(0, 2).entries()) {
    expect((await shop.add(cartId, item, i + 1)).ok()).toBe(true);
  }
  const lines = await shop.lines(cartId);
  expect(lines).toHaveLength(2);
  for (const [i, item] of items.slice(0, 2).entries()) {
    expect(lines.find(line => line.product.id === item.id)?.quantity).toBe(i + 1);
  }
});

test('missing quantity is rejected without adding a line', async ({ shop, cartId, items }) => {
  const result = await shop.add(cartId, items[0], undefined);
  // The demo currently reports a missing quantity as a missing resource.
  expect(result.status()).toBe(404);
  expect(await result.json()).toMatchObject({ message: 'Resource not found' });
  expect(await shop.lines(cartId)).toEqual([]);
});
