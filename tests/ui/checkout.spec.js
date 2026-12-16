const { test, expect } = require('../../fixtures/shop');

test('@smoke totals use the API price and persist across reload', async ({ page, items, product, checkout }) => {
  const item = items[0];
  const cents = Math.round(Number(item.price) * 100);
  const total = count => '$' + (cents * count / 100).toFixed(2);
  await product.open(item.id);
  await expect(product.name).toHaveText(item.name);
  await product.add(2);
  await expect(product.badge).toHaveText('2');
  await checkout.open();
  await expect(checkout.quantity).toHaveValue('2');
  await expect(checkout.total).toHaveText(total(2));
  await checkout.changeQuantity(3);
  await expect(checkout.total).toHaveText(total(3));
  await page.reload();
  await expect(checkout.quantity).toHaveValue('3');
  await expect(checkout.total).toHaveText(total(3));
});

test('a guest can proceed from a populated cart to sign-in', async ({ product, checkout, items }) => {
  await product.open(items[0].id);
  await product.add();
  await checkout.open();
  await expect(checkout.title).toContainText(items[0].name);
  await expect(checkout.email).toBeHidden();
  await checkout.proceed();
  await expect(checkout.email).toBeEditable();
});
