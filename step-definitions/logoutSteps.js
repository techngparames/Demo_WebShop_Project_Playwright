const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const LogoutPage = require('../pages/LogoutPage');

let logoutPage;

When('the user logs out', async function () {
    logoutPage = new LogoutPage(this.page);
    await logoutPage.logout();
});

Then('the user should be logged out successfully', async function () {
    const isLoggedOut = await logoutPage.isLoggedOut();
    expect(isLoggedOut).toBeTruthy();
});