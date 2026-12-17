const { subtotal } = require('../../src/data/products');
const { test, expect } = require('../../fixtures/shop');

test('@cart @smoke totals use the API price and persist across reload', async ({ items, product, checkout }) => {
  const item = items[0];
  const total = count => subtotal([[item, count]]);
  await product.open(item.id);
  await expect(product.name).toHaveText(item.name);
  await product.add(2);
  await expect(product.badge).toHaveText('2');
  await checkout.open();
  const line = checkout.line(item.name);
  await expect(line.quantity).toHaveValue('2');
  await expect(checkout.total).toHaveText(total(2));
  await line.changeQuantity(3);
  await expect(checkout.total).toHaveText(total(3));
  await checkout.reload();
  await expect(line.quantity).toHaveValue('3');
  await expect(checkout.total).toHaveText(total(3));
});

test('@cart a guest can proceed from a populated cart to sign-in', async ({ product, checkout, items }) => {
  await product.open(items[0].id);
  await product.add();
  await checkout.open();
  await expect(checkout.title).toContainText(items[0].name);
  await expect(checkout.email).toBeHidden();
  await checkout.proceed();
  await expect(checkout.email).toBeEditable();
});

test('@cart removing a line recalculates the subtotal, then removing the last one blocks checkout',
  async ({ items, product, checkout }) => {
    const [first, second] = items;
    await product.open(first.id);
    await product.add();
    await expect(product.badge).toHaveText('1');
    await product.open(second.id);
    await product.add(2);
    await expect(product.badge).toHaveText('3');
    await checkout.open();
    const firstLine = checkout.line(first.name);
    const secondLine = checkout.line(second.name);
    await expect(secondLine.subtotal).toHaveText(subtotal([[second, 2]]));
    await expect(checkout.total).toHaveText(subtotal([[first, 1], [second, 2]]));
    await firstLine.remove();
    await expect(firstLine.row).toHaveCount(0);
    await expect(checkout.total).toHaveText(subtotal([[second, 2]]));
    await secondLine.remove();
    await expect(checkout.empty).toBeVisible();
    await expect(checkout.proceedButton).toBeHidden();
  });

test('@cart guest cannot proceed to billing with empty contact details', async ({ items, product, checkout }) => {
  await product.open(items[0].id);
  await product.add();
  await expect(product.badge).toHaveText('1');
  await checkout.open();
  await checkout.proceed();
  await checkout.submitEmptyGuestForm();
  await expect(checkout.guest).toBeVisible();
  await expect(checkout.billing).toBeHidden();
});
