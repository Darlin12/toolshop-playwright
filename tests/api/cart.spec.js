const { test, expect } = require('../../fixtures/shop');

test('@cart @smoke cart stores the selected product, price and quantity', async ({ shop, cartId, items }) => {
  expect((await shop.add(cartId, items[0], 2)).ok()).toBe(true);
  const lines = await shop.lines(cartId);
  expect(lines).toHaveLength(1);
  expect(lines[0]).toMatchObject({ quantity: 2, product: { id: items[0].id } });
  expect(Number(lines[0].product.price)).toBe(Number(items[0].price));
});

test('@cart adding another product preserves the first line', async ({ shop, cartId, items }) => {
  for (const [i, item] of items.slice(0, 2).entries()) {
    expect((await shop.add(cartId, item, i + 1)).ok()).toBe(true);
  }
  const lines = await shop.lines(cartId);
  expect(lines).toHaveLength(2);
  for (const [i, item] of items.slice(0, 2).entries()) {
    expect(lines.find(line => line.product.id === item.id)?.quantity).toBe(i + 1);
  }
});

test('@cart missing quantity is rejected without adding a line', async ({ shop, cartId, items }) => {
  const result = await shop.add(cartId, items[0], undefined);
  // The demo currently reports a missing quantity as a missing resource.
  expect(result.status()).toBe(404);
  expect(await result.json()).toMatchObject({ message: 'Resource not found' });
  expect(await shop.lines(cartId)).toEqual([]);
});

test('@cart repeated additions merge, while editing replaces the quantity', async ({ shop, items, cartId }) => {
  const item = items[0];
  for (const count of [1, 2]) await expect(await shop.add(cartId, item, count)).toBeOK();
  expect(await shop.lines(cartId)).toMatchObject([{ quantity: 3, product: { id: item.id } }]);
  await expect(await shop.setQuantity(cartId, item, 1)).toBeOK();
  expect(await shop.lines(cartId)).toMatchObject([{ quantity: 1, product: { id: item.id } }]);
});

test('@cart removing one line leaves the other price and quantity intact', async ({ shop, items, cartId }) => {
  const [first, second] = items;
  await expect(await shop.add(cartId, first, 1)).toBeOK();
  await expect(await shop.add(cartId, second, 2)).toBeOK();
  await expect(await shop.remove(cartId, first)).toBeOK();
  expect(await shop.lines(cartId)).toMatchObject([
    { quantity: 2, product: { id: second.id, price: second.price } },
  ]);
  await expect(await shop.remove(cartId, second)).toBeOK();
  expect(await shop.lines(cartId)).toEqual([]);
});

test('@cart two guest carts hold independent quantities for the same item', async ({ shop, items, cartId }) => {
  const other = await shop.createCart();
  expect(other).not.toBe(cartId);
  await expect(await shop.add(cartId, items[0], 1)).toBeOK();
  expect(await shop.lines(other)).toEqual([]);
  await expect(await shop.add(other, items[0], 3)).toBeOK();
  expect(await shop.lines(cartId)).toMatchObject([{ quantity: 1 }]);
  expect(await shop.lines(other)).toMatchObject([{ quantity: 3 }]);
});
