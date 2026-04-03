const log4js = require('log4js');

log4js.configure({
    appenders: {
        out: { type: 'stdout' },
        file: { type: 'file', filename: 'logs/test.log' }
    },
    categories: {
        default: { appenders: ['out', 'file'], level: 'info' }
    }
});

module.exports = log4js.getLogger();