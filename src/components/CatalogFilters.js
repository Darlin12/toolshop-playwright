class CatalogFilters {
  constructor(page) {
    this.page = page;
    this.toggle = page.locator('button[data-test="filters"]');
    this.query = page.getByTestId('search-query');
    this.submit = page.getByTestId('search-submit');
    this.reset = page.getByTestId('search-reset');
    this.sort = page.getByTestId('sort');
    this.eco = page.getByTestId('eco-friendly-filter');
  }

  async expand() {
    if (!(await this.query.isVisible()) && await this.toggle.isVisible()) await this.toggle.click();
  }

  async search(term) {
    await this.expand();
    await this.query.fill(term);
    await this.submit.click();
  }

  async clearSearch() {
    await this.expand();
    await this.reset.click();
  }

  async sortBy(value) {
    await this.expand();
    await this.sort.selectOption(value);
  }

  async ecoOnly() {
    await this.expand();
    await this.eco.check();
  }
}

module.exports = { CatalogFilters };
