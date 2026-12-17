const { CartLine } = require('../components/CartLine');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.total = page.getByTestId('cart-total');
    this.title = page.getByTestId('product-title');
    this.email = page.getByTestId('email');
    this.empty = page.getByText('The cart is empty. Nothing to display.');
    this.proceedButton = page.getByTestId('proceed-1');
    this.guestTab = page.getByRole('tab', { name: 'Continue as Guest' });
    this.guest = page.getByTestId('guest-submit');
    this.billing = page.getByTestId('proceed-3');
  }

  line(name) {
    const title = this.title.and(this.page.getByText(name, { exact: true }));
    return new CartLine(this.page.getByRole('row').filter({ has: title }));
  }

  open() { return this.page.goto('/checkout'); }
  reload() { return this.page.reload(); }
  proceed() { return this.proceedButton.click(); }
  async submitEmptyGuestForm() {
    await this.guestTab.click();
    await this.guest.click();
  }
}

module.exports = { CheckoutPage };
