const { chromium, firefox, webkit } = require('@playwright/test');
require('dotenv').config();

let browser;
let context;
let page;

async function launchBrowser() {
  const browserType = (process.env.BROWSER || 'chromium').toLowerCase();
  const headless = process.env.HEADLESS === 'true';

  switch (browserType) {
    case 'firefox':
      browser = await firefox.launch({ headless });
      break;

    case 'webkit':
      browser = await webkit.launch({ headless });
      break;

    default:
      browser = await chromium.launch({ headless });
      break;
  }

  context = await browser.newContext({
    viewport: {
      width: 1366,
      height: 768
    },
    ignoreHTTPSErrors: true,
    recordVideo: {
      dir: 'videos/'
    }
  });

  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });

  page = await context.newPage();

  return {
    browser,
    context,
    page
  };
}

async function closeBrowser() {
  if (context) {
    await context.close();
  }

  if (browser) {
    await browser.close();
  }
}

module.exports = {
  launchBrowser,
  closeBrowser
};