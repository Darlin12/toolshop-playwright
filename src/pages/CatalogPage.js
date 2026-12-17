const { CatalogFilters } = require('../components/CatalogFilters');

class CatalogPage {
  constructor(page) {
    this.page = page;
    this.filters = new CatalogFilters(page);
    this.products = page.getByTestId('product-name');
    this.prices = page.getByTestId('product-price');
    this.next = page.getByTestId('pagination-next');
    this.compare = page.getByTestId('compare-btn');
    this.comparisonLink = page.getByTestId('compare-link');
  }

  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.products.first().waitFor({ timeout: 25000 });
  }

  // Angular sends search and filter parameters in a QUERY body.
  async resultsFor(action, path = '/products') {
    const [response] = await Promise.all([
      this.page.waitForResponse(r => r.request().method() === 'QUERY' && new URL(r.url()).pathname === path),
      action(),
    ]);
    return response;
  }

  search(term) { return this.resultsFor(() => this.filters.search(term), '/products/search'); }
  sortBy(value) { return this.resultsFor(() => this.filters.sortBy(value)); }
  ecoOnly() { return this.resultsFor(() => this.filters.ecoOnly()); }
  nextPage() { return this.resultsFor(() => this.next.click()); }
  openFirstProduct() { return this.products.first().click(); }

  async compareFirstPair() {
    const names = (await this.products.allInnerTexts()).slice(0, 2);
    const prices = (await this.prices.allInnerTexts()).slice(0, 2);
    await this.compare.nth(0).click();
    await this.compare.nth(1).click();
    await this.comparisonLink.click();
    return { names, prices };
  }
}

module.exports = { CatalogPage };
