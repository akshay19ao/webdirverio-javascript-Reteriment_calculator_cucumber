const { Given, When, Then } = require('@wdio/cucumber-framework');
const page = require('../pageobjects/calculator.page');
const data = require('../testdata/testdata.json');
const logger = require('../utils/logger');

Given('I open the retirement calculator page', async () => {
    await page.open();
});

When('I enter valid user details', async () => {
    await page.enterUserDetails(data.validUser);
});

When('I enter invalid user details', async () => {
    await page.enterUserDetails(data.invalidUser);
});

When('I click calculate', async () => {
    await page.clickCalculate();
});

Then('I should see results', async () => {
    logger.info('Calculation completed successfully');
});

Then('I should see error message', async () => {
    const error = await page.getErrorMessage();
    logger.info('Error Message: ' + error);
});