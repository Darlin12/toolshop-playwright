const { expect } = require('@playwright/test');

function expectPage(result, pageNumber) {
  const { current_page, per_page, last_page, from, to, total, data } = result;
  expect(current_page).toBe(pageNumber);
  expect(per_page).toBeGreaterThan(0);
  expect(last_page).toBe(Math.ceil(total / per_page));
  expect(from).toBe((pageNumber - 1) * per_page + 1);
  expect(to).toBe(Math.min(total, pageNumber * per_page));
  expect(data).toHaveLength(to - from + 1);
  expect(new Set(data.map(p => p.id)).size).toBe(data.length);
  for (const item of data) {
    expect(item).toMatchObject({
      id: expect.stringMatching(/\S/), name: expect.stringMatching(/\S/),
      in_stock: expect.any(Boolean), price: expect.any(Number),
      category: { id: expect.any(String) }, brand: { id: expect.any(String) },
    });
    expect(item.price).toBeGreaterThan(0);
  }
}

module.exports = { expectPage };
