const { config: sharedConfig } = require('./wdio.shared.conf');

const androidCapability = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Device',
    'appium:appPackage': process.env.APP_PACKAGE,
    'appium:appActivity': process.env.APP_ACTIVITY,
    'appium:noReset': true,
    'appium:autoGrantPermissions': true,
    'appium:newCommandTimeout': 240,
};

if (process.env.ANDROID_UDID) {
    androidCapability['appium:udid'] = process.env.ANDROID_UDID;
}

if (process.env.ANDROID_PLATFORM_VERSION) {
    androidCapability['appium:platformVersion'] = process.env.ANDROID_PLATFORM_VERSION;
}

exports.config = {
    ...sharedConfig,
    capabilities: [androidCapability],
};
