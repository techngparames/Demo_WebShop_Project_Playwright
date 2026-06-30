const { Before, After, Status, setDefaultTimeout } = require('@cucumber/cucumber');
const { launchBrowser, closeBrowser } = require('../fixtures/browserFixture');

setDefaultTimeout(60 * 1000);

Before(async function () {
  const browserObjects = await launchBrowser();

  this.browser = browserObjects.browser;
  this.context = browserObjects.context;
  this.page = browserObjects.page;
});

After(async function (scenario) {
  if (scenario.result.status === Status.FAILED) {
    await this.page.screenshot({
      path: `screenshots/${Date.now()}.png`,
      fullPage: true
    });

    await this.context.tracing.stop({
      path: `traces/${Date.now()}.zip`
    });
  } else {
    await this.context.tracing.stop({
      path: `traces/${Date.now()}.zip`
    });
  }

  await closeBrowser();
});