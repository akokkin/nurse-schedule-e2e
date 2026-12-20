const crypto = require('crypto');
const { When, Then } = require('@wdio/cucumber-framework');
const WelcomeScreen = require('#pages/WelcomeScreen');
const SsoLoginScreen = require('#pages/SsoLoginScreen');

When('I start the sign-in flow', async () => {
    await WelcomeScreen.tapSignIn();
    // On an emulator the app asks for an acknowledgement before opening the sign-in page.
    const warningShown = await WelcomeScreen.securityDialogTitle
        .waitForDisplayed({ timeout: 5000 })
        .catch(() => false);
    if (warningShown) {
        await WelcomeScreen.acknowledgeEmulatorRisk();
    }
    await SsoLoginScreen.waitForScreenDisplayed();
});

When('I enter a random email and a random password', async () => {
    // example.com is a reserved domain, so no real mailbox is ever involved.
    const suffix = crypto.randomBytes(6).toString('hex');
    await SsoLoginScreen.enterCredentials(`qa.negative.${suffix}@example.com`, `Aa1!${suffix}x`);
});

When('I submit the sign-in form', async () => {
    await SsoLoginScreen.submit();
});

Then('I should see the sign-in error {string}', async (message) => {
    await expect(SsoLoginScreen.errorMessage(message)).toBeDisplayed();
});

Then('I should still be on the sign-in page', async () => {
    await expect(SsoLoginScreen.urlBar).toHaveText(expect.stringContaining('sso.nexuzhealth.pro'));
    await expect(SsoLoginScreen.usernameInput).toBeDisplayed();
});

Then('closing the sign-in page takes me back to the welcome screen', async () => {
    await SsoLoginScreen.close();
    await WelcomeScreen.waitForScreenDisplayed();
    await expect(WelcomeScreen.welcomeTitle).toBeDisplayed();
});
