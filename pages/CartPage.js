const { expect } = require('@playwright/test');

class CartPage {
    constructor(page) {
        this.page = page;

        // Search
        this.searchBox = page.locator('#small-searchterms');
        this.searchButton = page.locator('input[value="Search"]');

        // Product
        this.addToCartButtons = page.locator('input[value="Add to cart"]');

        // Cart
        this.cartLink = page.locator('.header-links .ico-cart').first();
        this.cartQuantity = page.locator('.cart-qty');
        this.cartRows = page.locator('tr.cart-item-row');
        this.cartProductNames = page.locator('.product-name');

        // Checkout
        this.termsCheckbox = page.locator('#termsofservice');
        this.checkoutButton = page.locator('#checkout');
    }

    async openHome() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }

    async addFirstProductToCart() {
        await this.addToCartButtons.first().click();
        await this.page.waitForSelector('.bar-notification.success');
    }

    async verifyProductAdded() {
        await expect(this.page.locator('.bar-notification.success')).toContainText('The product has been added');
    }

    async verifyCartCount() {
        await expect(this.cartQuantity).not.toHaveText('(0)');
    }

    async openShoppingCart() {
        await this.cartLink.click();
        await this.page.waitForURL('**/cart');
    }

    async acceptTerms() {
        await this.termsCheckbox.check();
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async verifyCheckoutPage() {
        await expect(this.page).toHaveURL(/checkout/);
    }
}

module.exports = CartPage;