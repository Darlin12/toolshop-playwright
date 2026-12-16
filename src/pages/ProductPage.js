class ProductPage {
  constructor(page) {
    this.page = page;
    this.name = page.getByTestId('product-name');
    this.badge = page.getByTestId('cart-quantity');
  }

  async open(id) {
    await this.page.goto('/product/' + id);
    await this.name.waitFor();
  }

  async add(quantity = 1) {
    for (let i = 1; i < quantity; i++) await this.page.getByTestId('increase-quantity').click();
    await this.page.getByTestId('add-to-cart').click();
    await this.page.getByTestId('nav-cart').waitFor({ state: 'attached' });
  }
}

module.exports = { ProductPage };
