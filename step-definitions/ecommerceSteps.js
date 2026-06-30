const { Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Then('the shopping flow should complete successfully', async function () {

    // Verify the user is logged out by checking the Login link
    await expect(this.page.locator('.ico-login')).toBeVisible();

    console.log('End-to-End Shopping Flow Completed Successfully ........');

});
