const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.registerLink = 'a.ico-register';
    this.loginLink = 'a.ico-login';
    this.searchBox = '#small-searchterms';
    this.searchButton = 'input.button-1.search-box-button';
    this.shoppingCart = 'span.cart-label';
    this.wishlist = 'span.wishlist-label';
    this.logoutLink = 'a.ico-logout';
  }

  async openHomePage() {
    await this.navigate('/');
  }

  async clickRegister() {
    await this.click(this.registerLink);
  }

  async clickLogin() {
    await this.click(this.loginLink);
  }

  async searchProduct(productName) {
    await this.fill(this.searchBox, productName);
    await this.click(this.searchButton);
  }

  async openShoppingCart() {
    await this.click(this.shoppingCart);
  }

  async openWishlist() {
    await this.click(this.wishlist);
  }

  async logout() {
    await this.click(this.logoutLink);
  }
}

module.exports = HomePage;