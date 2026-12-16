const { test: base, expect } = require('@playwright/test');
const { ShopClient } = require('../src/api/ShopClient');
const { CatalogPage } = require('../src/pages/CatalogPage');
const { ProductPage } = require('../src/pages/ProductPage');
const { CheckoutPage } = require('../src/pages/CheckoutPage');

const test = base.extend({
  shop: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({
      baseURL: process.env.API_URL || 'https://api.practicesoftwaretesting.com',
    });
    try {
      await use(new ShopClient(context));
    } finally {
      await context.dispose();
    }
  },
  items: async ({ shop }, use) => use(await shop.availableProducts()),
  cartId: async ({ shop }, use) => use(await shop.createCart()),
  catalog: async ({ page }, use) => use(new CatalogPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
});

module.exports = { test, expect };
