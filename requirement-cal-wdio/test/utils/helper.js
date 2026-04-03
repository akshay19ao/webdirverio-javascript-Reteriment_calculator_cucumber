const logger = require('./logger');

class Helper {

    async setInputValue(element, value) {
        try {
            await element.waitForDisplayed({ timeout: 10000 });
            await element.clearValue();
            await element.setValue(value);
            logger.info(`Entered value: ${value}`);
        } catch (error) {
            logger.error('Error in setInputValue: ' + error);
            throw error;
        }
    }

    async clickElement(element) {
        try {
            await element.waitForClickable({ timeout: 10000 });
            await element.click();
            logger.info('Clicked element');
        } catch (error) {
            logger.error('Error in clickElement: ' + error);
            throw error;
        }
    }

    async isDisplayed(element) {
        try {
            return await element.waitForDisplayed({ timeout: 10000 });
        } catch (error) {
            logger.error('Element not displayed: ' + error);
            return false;
        }
    }
}

module.exports = new Helper();