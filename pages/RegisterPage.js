const BasePage = require('./BasePage');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);

    this.genderMale = '#gender-male';
    this.genderFemale = '#gender-female';
    this.firstName = '#FirstName';
    this.lastName = '#LastName';
    this.email = '#Email';
    this.password = '#Password';
    this.confirmPassword = '#ConfirmPassword';
    this.registerButton = '#register-button';
    this.successMessage = '.result';
    this.continueButton = '.register-continue-button';
  }

  async selectMale() {
    await this.check(this.genderMale);
  }

  async selectFemale() {
    await this.check(this.genderFemale);
  }

  async enterFirstName(firstName) {
    await this.fill(this.firstName, firstName);
  }

  async enterLastName(lastName) {
    await this.fill(this.lastName, lastName);
  }

  async enterEmail(email) {
    await this.fill(this.email, email);
  }

  async enterPassword(password) {
    await this.fill(this.password, password);
  }

  async enterConfirmPassword(confirmPassword) {
    await this.fill(this.confirmPassword, confirmPassword);
  }

  async clickRegisterButton() {
    await this.click(this.registerButton);
  }

  async getRegistrationSuccessMessage() {
    return await this.getText(this.successMessage);
  }

  async clickContinueButton() {
    await this.click(this.continueButton);
  }

  async registerUser(user) {
    if (user.gender.toLowerCase() === 'male') {
      await this.selectMale();
    } else {
      await this.selectFemale();
    }

    await this.enterFirstName(user.firstName);
    await this.enterLastName(user.lastName);
    await this.enterEmail(user.email);
    await this.enterPassword(user.password);
    await this.enterConfirmPassword(user.confirmPassword);
    await this.clickRegisterButton();
  }
}

module.exports = RegisterPage;