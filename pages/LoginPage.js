const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginLink = 'a.ico-login';
    this.email = '#Email';
    this.password = '#Password';
    this.loginButton = 'input.button-1.login-button';
    this.loginErrorMessage = '.validation-summary-errors';
    this.logoutLink = 'a.ico-logout';
  }

  async openHomePage() {
    await this.page.goto('https://demowebshop.tricentis.com/');
  }

  async goToLoginPage() {
    await this.click(this.loginLink);
  }

  async enterEmail(email) {
    await this.fill(this.email, email);
  }

  async enterPassword(password) {
    await this.fill(this.password, password);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  async login(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getLoginErrorMessage() {
    return await this.getText(this.loginErrorMessage);
  }

  async isLogoutLinkVisible() {
    return await this.isVisible(this.logoutLink);
  }
}

module.exports = LoginPage;