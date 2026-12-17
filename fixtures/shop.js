const { LoginPage } = require('../src/pages/LoginPage');
const { ContactPage } = require('../src/pages/ContactPage');
const { ComparisonPage } = require('../src/pages/ComparisonPage');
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
  soldOut: async ({ page, items, shop }, use) => {
    const path = '/products/' + items[0].id;
    const detail = await shop.read(path);
    const unavailable = { ...detail, in_stock: false, stock: 0 };
    await page.route(url => url.pathname === path, route => route.fulfill({ json: unavailable }));
    await use(unavailable);
  },
  items: async ({ shop }, use) => use(await shop.availableProducts()),
  cartId: async ({ shop }, use) => use(await shop.createCart()),
  comparison: async ({ page }, use) => use(new ComparisonPage(page)),
  contact: async ({ page }, use) => use(new ContactPage(page)),
  login: async ({ page }, use) => use(new LoginPage(page)),
  catalog: async ({ page }, use) => use(new CatalogPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
});

module.exports = { test, expect };
