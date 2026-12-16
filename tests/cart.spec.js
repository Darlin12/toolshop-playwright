const { test, expect } = require('@playwright/test');

test('checkout reflects the catalog price after a quantity change', async ({ page, request }) => {
  const response = await request.get('https://api.practicesoftwaretesting.com/products');
  expect(response.status()).toBe(200);
  const { data } = await response.json();
  const item = data.find(p => p.in_stock && !p.is_rental && Number(p.price) > 0);
  expect(item, 'An available product in the catalog').toBeDefined();
  const cents = Math.round(Number(item.price) * 100);
  const total = count => '$' + (cents * count / 100).toFixed(2);

  await page.goto('/product/' + item.id);
  await expect(page.getByTestId('product-name')).toHaveText(item.name);
  await page.getByTestId('increase-quantity').click();
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');
  await page.getByTestId('nav-cart').click();

  const quantity = page.getByTestId('product-quantity');
  const cartTotal = page.getByTestId('cart-total');
  await expect(quantity).toHaveValue('2');
  await expect(cartTotal).toHaveText(total(2));
  await quantity.fill('3');
  await quantity.blur();
  await expect(cartTotal).toHaveText(total(3));
  await page.reload();
  await expect(quantity).toHaveValue('3');
  await expect(cartTotal).toHaveText(total(3));
});
