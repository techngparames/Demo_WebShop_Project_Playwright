const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

const HomePage = require('../pages/HomePage');
const LoginPage = require('../pages/LoginPage');
const loginData = require('../test-data/loginData.json');

let homePage;
let loginPage;

Given('the user is on the Demo Web Shop login page', async function () {
  homePage = new HomePage(this.page);
  loginPage = new LoginPage(this.page);

  await homePage.openHomePage();
  await homePage.clickLogin();
});

When('the user enters valid login credentials', async function () {
  await loginPage.enterEmail(loginData.validUser.email);
  await loginPage.enterPassword(loginData.validUser.password);
});

When('the user clicks the login button', async function () {
  await loginPage.clickLoginButton();
});

Then('the user should be logged in successfully', async function () {
  await this.page.waitForTimeout(2000);

  const logoutVisible = await this.page.locator('a.ico-logout').isVisible();

  assert.strictEqual(logoutVisible, true);
});