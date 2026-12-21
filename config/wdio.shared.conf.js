require('dotenv').config();
const fs = require('fs');
const path = require('path');

const localAppiumHome = path.resolve(__dirname, '../.appium');
process.env.APPIUM_HOME = process.env.APPIUM_HOME || localAppiumHome;

const logsDir = path.resolve(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

exports.config = {
    runner: 'local',
    // Appium drives the Android emulator directly; disable WDIO's auto Xvfb wrapper (breaks worker IPC on Linux CI).
    autoXvfb: false,
    hostname: process.env.APPIUM_HOST || '127.0.0.1',
    port: Number(process.env.APPIUM_PORT) || 4723,
    path: '/',

    specs: ['../test/features/**/*.feature'],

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

    framework: 'cucumber',
    cucumberOpts: {
        require: ['./test/step-definitions/**/*.js'],
        // @template needs live backend access and @demo-fail fails on purpose: run them explicitly
        tags: process.env.CUCUMBER_TAGS || 'not @template and not @demo-fail',
        timeout: 60000,
        failFast: false,
        retry: 0,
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
     * Capture a screenshot automatically when a step fails (attached to Allure report).
     */
    afterStep: async function (step, scenario, { error, passed }) {
        if (error || !passed) {
            await browser.takeScreenshot();
        }
    },

    /**
     * Capture a screenshot when a scenario fails outside a step (e.g. in a Before hook).
     */
    afterScenario: async function (world, result) {
        if (!result.passed) {
            await browser.takeScreenshot().catch(() => {});
        }
    },
};
