const { expect } = require('@playwright/test');

class ShopClient {
  constructor(request) {
    this.request = request;
  }

  async read(path) {
    const response = await this.request.get(path);
    expect(response.status(), path).toBe(200);
    return response.json();
  }

  async availableProducts() {
    const { data } = await this.read('/products');
    const items = data.filter(p => p.in_stock && !p.is_rental && Number(p.price) > 0);
    expect(items.length, 'Available catalog items').toBeGreaterThanOrEqual(2);
    return items;
  }

  async createCart() {
    const response = await this.request.post('/carts');
    expect(response.ok()).toBe(true);
    const { id } = await response.json();
    expect(id).toBeTruthy();
    return id;
  }

  add(id, product, quantity) {
    return this.request.post('/carts/' + id, { data: { product_id: product.id, quantity } });
  }

  async lines(id) {
    return (await this.read('/carts/' + id)).cart_items;
  }
}

module.exports = { ShopClient };
