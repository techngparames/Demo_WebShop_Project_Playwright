const BasePage = require('./BasePage');

class SearchPage extends BasePage {
  constructor(page) {
    super(page);

    this.searchBox = '#small-searchterms';
    this.searchButton = 'input.button-1.search-box-button';
    this.searchResults = '.product-item';
    this.noResultMessage = '.no-result';
  } 

  async searchProduct(productName) {
    await this.fill(this.searchBox, productName);
    await this.click(this.searchButton);
  }

  async getSearchResultsCount() {
    return await this.page.locator(this.searchResults).count();
  }

  async isNoResultVisible() {
    return await this.isVisible(this.noResultMessage);
  }
}

module.exports = SearchPage;