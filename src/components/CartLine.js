class CartLine {
  constructor(row) {
    this.row = row;
    this.quantity = row.getByTestId('product-quantity');
    this.subtotal = row.getByTestId('line-price');
    this.removeButton = row.locator('a.btn-danger');
  }

  async changeQuantity(value) {
    await this.quantity.fill(String(value));
    await this.quantity.blur();
  }

  remove() { return this.removeButton.click(); }
}

module.exports = { CartLine };
