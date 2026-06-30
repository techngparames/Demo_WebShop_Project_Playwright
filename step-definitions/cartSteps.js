const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const CartPage = require('../pages/CartPage');

let cartPage;

Given('the user has products in the cart', async function () {
    cartPage = new CartPage(this.page);
});

When('the user adds the first product to the cart', async function () {
    cartPage = new CartPage(this.page);
    await cartPage.addFirstProductToCart();
});

Then('the product should be added to the shopping cart', async function () {
    await cartPage.verifyProductAdded();
});

Then('the cart count should be updated', async function () {
    await cartPage.verifyCartCount();
});

// NEW STEPS

When('the user opens the shopping cart', async function () {
    await cartPage.openShoppingCart();
});

When('the user accepts the terms and conditions', async function () {
    await cartPage.acceptTerms();
});

When('the user clicks the checkout button', async function () {
    await cartPage.clickCheckout();
});

Then('the checkout page should be displayed', async function () {
    await cartPage.verifyCheckoutPage();
});