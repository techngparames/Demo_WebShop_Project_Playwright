const env = require('../utils/env');

class BasePage {
  constructor(page) {
    this.page = page;
  }

 async navigate(url = '') {
  const base = process.env.BASE_URL.replace(/\/$/, '');
  const path = url.startsWith('/') ? url : `/${url}`;
  await this.page.goto(`${base}${path}`);
}

  async click(locator) {
    await this.page.locator(locator).click();
  }

  async fill(locator, value) {
    await this.page.locator(locator).fill(value);
  }

  async type(locator, value) {
    await this.page.locator(locator).pressSequentially(value);
  }

  async getText(locator) {
    return await this.page.locator(locator).textContent();
  }

  async isVisible(locator) {
    return await this.page.locator(locator).isVisible();
  }

  async waitForElement(locator) {
    await this.page.locator(locator).waitFor();
  }

  async selectByLabel(locator, value) {
    await this.page.locator(locator).selectOption({ label: value });
  }

  async selectByValue(locator, value) {
    await this.page.locator(locator).selectOption(value);
  }

  async check(locator) {
    await this.page.locator(locator).check();
  }

  async uncheck(locator) {
    await this.page.locator(locator).uncheck();
  }

  async getTitle() {
    return await this.page.title();
  }

  async getURL() {
    return this.page.url();
  }

  async reload() {
    await this.page.reload();
  }
}

module.exports = BasePage;