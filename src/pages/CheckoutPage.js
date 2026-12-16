class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.quantity = page.getByTestId('product-quantity');
    this.total = page.getByTestId('cart-total');
    this.title = page.getByTestId('product-title');
    this.email = page.getByTestId('email');
  }

  async open() {
    await this.page.goto('/checkout');
    await this.total.waitFor();
  }

  async changeQuantity(value) {
    await this.quantity.fill(String(value));
    await this.quantity.blur();
  }

  async proceed() {
    await this.page.getByTestId('proceed-1').click();
  }
}

module.exports = { CheckoutPage };
