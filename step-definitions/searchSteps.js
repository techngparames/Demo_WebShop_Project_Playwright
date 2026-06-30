const { Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const SearchPage = require('../pages/SearchPage');

Then('search results should be displayed', async function () {
    const searchPage = new SearchPage(this.page);

    const resultCount = await searchPage.getSearchResultsCount();

    expect(resultCount).toBeGreaterThan(0);
});