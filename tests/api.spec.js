const { test, expect } = require('@playwright/test');

test('cart API stores item identity, quantity and unit price', async ({ request }) => {
  const api = 'https://api.practicesoftwaretesting.com';
  const catalog = await request.get(api + '/products');
  expect(catalog.ok()).toBe(true);
  const item = (await catalog.json()).data.find(p => p.in_stock && !p.is_rental);
  expect(item).toBeDefined();
  const created = await request.post(api + '/carts');
  expect(created.ok()).toBe(true);
  const { id } = await created.json();
  expect(id).toBeTruthy();
  const cart = api + '/carts/' + id;
  const added = await request.post(cart, { data: { product_id: item.id, quantity: 2 } });
  expect(added.ok()).toBe(true);
  const result = await request.get(cart);
  expect(result.ok()).toBe(true);
  const { cart_items } = await result.json();
  expect(cart_items).toHaveLength(1);
  expect(cart_items[0].quantity).toBe(2);
  expect(cart_items[0].product.id).toBe(item.id);
  expect(Number(cart_items[0].product.price)).toBe(Number(item.price));
});
