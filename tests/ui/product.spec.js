const { test, expect } = require('../../fixtures/shop');

test('quantity cannot drop below one on an available product', async ({ product, items }) => {
  await product.open(items[0].id);
  await expect(product.quantity).toHaveValue('1');
  await product.decrease();
  await expect(product.quantity).toHaveValue('1');
  await expect(product.addButton).toBeEnabled();
});

test('an unavailable product cannot be added to a cart', { tag: '@mocked' },
  async ({ product, soldOut }) => {
    await product.open(soldOut.id);
    await expect(product.name).toHaveText(soldOut.name);
    await expect(product.addButton).toBeDisabled();
    await expect(product.badge).toBeHidden();
  });
