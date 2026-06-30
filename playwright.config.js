const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 60000,

  outputDir: 'test-results',

  use: {
    baseURL: 'https://demowebshop.tricentis.com/',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    ignoreHTTPSErrors: true,
    viewport: {
      width: 1366,
      height: 768
    },
    actionTimeout: 30000,
    navigationTimeout: 60000
  }
});