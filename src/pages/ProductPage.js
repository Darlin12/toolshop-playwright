class ProductPage {
  constructor(page) {
    this.page = page;
    this.name = page.getByTestId('product-name');
    this.price = page.getByTestId('unit-price');
    this.quantity = page.getByTestId('quantity');
    this.addButton = page.getByTestId('add-to-cart');
    this.badge = page.getByTestId('cart-quantity');
  }

  async open(id) {
    await this.page.goto('/product/' + id);
    await this.name.waitFor();
  }

  decrease() { return this.page.getByTestId('decrease-quantity').click(); }

  async add(quantity = 1) {
    for (let i = 1; i < quantity; i++) await this.page.getByTestId('increase-quantity').click();
    await Promise.all([
      this.page.waitForResponse(r => r.request().method() === 'POST' &&
        /^\/carts\/[^/]+$/.test(new URL(r.url()).pathname)),
      this.addButton.click(),
    ]);
    await this.page.getByTestId('nav-cart').waitFor({ state: 'attached' });
  }
}

module.exports = { ProductPage };
