class ComparisonPage {
  constructor(page) {
    this.table = page.getByTestId('comparison-table');
    this.names = this.table.getByTestId('product-name');
    this.prices = this.table.getByTestId('compare-price');
    this.differences = page.getByTestId('show-differences');
    this.brands = this.table.getByTestId('compare-brand');
  }

  showDifferences() { return this.differences.check(); }
}

module.exports = { ComparisonPage };
