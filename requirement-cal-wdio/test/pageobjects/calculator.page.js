const helper = require('../utils/helper');
const logger = require('../utils/logger');

class RetirementCalculatorPage {

    open() {
        return browser.url('https://www.securian.com/insights-tools/retirement-calculator.html');
    }

    get currentAge() { return $('#current-age'); }
    get retirementAge() { return $('#retirement-age'); }
    get income() { return $('#current-income'); }
    get errorMessage() { return $('.input-error'); }

    get calculateBtn() { return $('button=Calculate'); }

    async enterUserDetails(data) {
        try {
            await helper.setInputValue(this.currentAge, data.currentAge);
            await helper.setInputValue(this.retirementAge, data.retirementAge);
            await helper.setInputValue(this.income, data.income);
        } catch (error) {
            logger.error('Error entering user details');
            throw error;
        }
    }

    async clickCalculate() {
        await helper.clickElement(this.calculateBtn);
    }

    async getErrorMessage() {
        return await this.errorMessage.getText();
    }
}

module.exports = new RetirementCalculatorPage();