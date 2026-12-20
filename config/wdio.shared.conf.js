require('dotenv').config();

exports.config = {
    runner: 'local',
    hostname: process.env.APPIUM_HOST || '127.0.0.1',
    port: Number(process.env.APPIUM_PORT) || 4723,
    path: '/',

    specs: ['../test/specs/**/*.spec.js'],
    exclude: [],

    maxInstances: 1,

    logLevel: process.env.LOG_LEVEL || 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: [
        [
            'appium',
            {
                args: {
                    address: process.env.APPIUM_HOST || '127.0.0.1',
                    port: Number(process.env.APPIUM_PORT) || 4723,
                    relaxedSecurity: true,
                },
                logPath: './logs',
            },
        ],
    ],

    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },

    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
            },
        ],
    ],

    /**
     * Capture a screenshot automatically when a test fails (attached to Allure report).
     */
    afterTest: async function (test, context, { error, passed }) {
        if (error || !passed) {
            await browser.takeScreenshot();
        }
    },
};
