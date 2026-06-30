const { Given, When } = require('@cucumber/cucumber');

Given('the user is on the Demo Web Shop home page', async function () {
    await this.page.goto('https://demowebshop.tricentis.com/');
});

When('the user searches for {string}', async function (productName) {
    await this.page.fill('#small-searchterms', productName);
    await this.page.click('input[value="Search"]');
});