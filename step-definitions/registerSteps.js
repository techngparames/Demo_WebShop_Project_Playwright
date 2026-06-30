const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');

const HomePage = require('../pages/HomePage');
const RegisterPage = require('../pages/RegisterPage');
const userData = require('../test-data/userData.json');
const { generateRandomEmail } = require('../utils/dataGenerator');

let homePage;
let registerPage;

Given('the user launches the Demo Web Shop application', async function () {
  homePage = new HomePage(this.page);
  registerPage = new RegisterPage(this.page);

  await homePage.openHomePage();
});

When('the user navigates to the registration page', async function () {
  await homePage.clickRegister();
});

When('the user registers with valid details', async function () {
  const user = {
    ...userData.validUser,
    email: generateRandomEmail()
  };

  await registerPage.registerUser(user);
});

Then('the registration should be successful', async function () {
  const actualMessage = await registerPage.getRegistrationSuccessMessage();

  assert.strictEqual(
    actualMessage.trim(),
    'Your registration completed'
  );
});