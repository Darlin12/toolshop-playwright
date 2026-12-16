class CatalogPage {
  constructor(page) {
    this.page = page;
    this.query = page.getByTestId('search-query');
    this.products = page.getByTestId('product-name');
    this.reset = page.getByTestId('search-reset');
  }

  async open() {
    await this.page.goto('/');
    await this.products.first().waitFor();
  }

  async search(term) {
    const toggle = this.page.locator('button[data-test="filters"]');
    if (await toggle.isVisible() && !(await this.query.isVisible())) await toggle.click();
    await this.query.fill(term);
    await this.page.getByTestId('search-submit').click();
  }
}

module.exports = { CatalogPage };
