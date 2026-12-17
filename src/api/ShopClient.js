const { cartItem } = require('../data/products');
const { expect } = require('@playwright/test');

class ShopClient {
  constructor(request) {
    this.request = request;
  }

  async read(path, params) {
    const response = await this.request.get(path, { params });
    expect(response.status(), path).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    return response.json();
  }

  products(params) {
    return this.read('/products', params);
  }

  setQuantity(id, product, quantity) {
    return this.request.put('/carts/' + id + '/product/quantity', { data: cartItem(product, quantity) });
  }

  remove(id, product) {
    return this.request.delete('/carts/' + id + '/product/' + product.id);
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
    return this.request.post('/carts/' + id, { data: cartItem(product, quantity) });
  }

  async lines(id) {
    return (await this.read('/carts/' + id)).cart_items;
  }
}

module.exports = { ShopClient };
