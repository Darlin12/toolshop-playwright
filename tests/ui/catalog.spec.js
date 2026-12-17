const { test, expect } = require('../../fixtures/shop');

test('@smoke search opens the matching product detail', async ({ catalog, product }) => {
  await catalog.open();
  await catalog.search('Combination Pliers');
  await expect(catalog.products).toHaveText(['Combination Pliers']);
  await catalog.openFirstProduct();
  await expect(product.name).toHaveText('Combination Pliers');
});

test('reset recovers the catalog after a search with no results', async ({ catalog }) => {
  await catalog.open();
  const initial = await catalog.products.allTextContents();
  await catalog.search('zznomatch98765');
  await expect(catalog.products).toHaveCount(0);
  await catalog.filters.clearSearch();
  await expect(catalog.filters.query).toHaveValue('');
  await expect(catalog.products).toHaveText(initial);
});
