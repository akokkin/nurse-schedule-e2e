const { Given, When, Then, Before, After } = require('@wdio/cucumber-framework');
const WelcomeScreen = require('#pages/WelcomeScreen');

// With noReset: true the app keeps its state between scenarios, so always recover to a known screen.
Before({ tags: '@preauth' }, async () => {
    await WelcomeScreen.ensureOnWelcomeScreen();
});

After({ tags: '@preauth' }, async () => {
    if (await WelcomeScreen.securityDialogCancelButton.isDisplayed().catch(() => false)) {
        await WelcomeScreen.cancelSecurityDialog();
    } else if (await WelcomeScreen.menuVersionItem.isDisplayed().catch(() => false)) {
        await WelcomeScreen.closeMenu();
    }
});

const menuItems = {
    'Review mode': () => WelcomeScreen.menuReviewModeItem,
    'OS Licenses': () => WelcomeScreen.menuLicensesItem,
    'Terms of use': () => WelcomeScreen.menuTermsOfUseItem,
    'Privacy policy': () => WelcomeScreen.menuPrivacyPolicyItem,
};

const dialogButtons = {
    Acknowledge: () => WelcomeScreen.securityDialogAcknowledgeButton,
    Cancel: () => WelcomeScreen.securityDialogCancelButton,
};

Given('the Nexuzhealth Nurse app is on the welcome screen', async () => {
    await WelcomeScreen.waitForScreenDisplayed();
});

Then('I should see the title {string}', async (title) => {
    await expect(WelcomeScreen.welcomeTitle).toHaveAttribute('content-desc', title);
});

Then('I should see the message {string}', async (message) => {
    await expect(WelcomeScreen.welcomeMessage).toHaveAttribute('content-desc', message);
});

Then('I should see the sign-in button {string}', async (label) => {
    await expect(WelcomeScreen.signInButtonLabel).toHaveAttribute('content-desc', label);
});

Then('I should see the menu button', async () => {
    await expect(WelcomeScreen.menuButton).toBeDisplayed();
});

When('I open the popup menu', async () => {
    await WelcomeScreen.openMenu();
});

Then('I should see the menu options:', async (dataTable) => {
    for (const [option] of dataTable.raw()) {
        const getItem = menuItems[option];
        if (!getItem) throw new Error(`Unknown menu option in feature file: "${option}"`);
        await expect(getItem()).toHaveAttribute('content-desc', option);
    }
});

Then('I close the popup menu', async () => {
    await WelcomeScreen.closeMenu();
    await expect(WelcomeScreen.welcomeTitle).toBeDisplayed();
});

When('I tap the sign-in button', async () => {
    await WelcomeScreen.tapSignIn();
});

Then('I should see the emulator security warning', async () => {
    await WelcomeScreen.waitForSecurityDialogDisplayed();
    await expect(WelcomeScreen.securityDialogTitle).toHaveAttribute('content-desc', 'Security warning');
});

Then('the {string} button should be disabled', async (name) => {
    await expect(dialogButtons[name]()).toBeDisabled();
});

Then('the {string} button should be enabled', async (name) => {
    await expect(dialogButtons[name]()).toBeEnabled();
});

When('I tick the emulator risk checkbox', async () => {
    await WelcomeScreen.toggleEmulatorRiskCheckbox();
});

When('I cancel the security warning', async () => {
    await WelcomeScreen.cancelSecurityDialog();
});
