/**
 * Hosted sign-in page (sso.nexuzhealth.pro) that the app opens in a Chrome Custom Tab.
 * The page content is exposed in the native accessibility tree, so plain UiSelector
 * locators work and no webview context switch is needed.
 */
class SsoLoginScreen {
    get usernameInput() {
        return $('android=new UiSelector().resourceId("username")');
    }

    get passwordInput() {
        return $('android=new UiSelector().resourceId("password")');
    }

    get continueButton() {
        return $('android=new UiSelector().className("android.widget.Button").text("Continue")');
    }

    get urlBar() {
        return $('android=new UiSelector().resourceId("com.android.chrome:id/url_bar")');
    }

    errorMessage(text) {
        return $(`android=new UiSelector().textContains("${text}")`);
    }

    get chromeUseWithoutAccountButton() {
        return $('android=new UiSelector().text("Use without an account")');
    }

    get chromeDismissButton() {
        return $('android=new UiSelector().textMatches("(?i)no thanks|got it|accept & continue|not now")');
    }

    async dismissChromeFirstRunIfShown() {
        if (await this.chromeUseWithoutAccountButton.waitForDisplayed({ timeout: 3000 }).catch(() => false)) {
            await this.chromeUseWithoutAccountButton.click();
            if (await this.chromeDismissButton.waitForDisplayed({ timeout: 2000 }).catch(() => false)) {
                await this.chromeDismissButton.click();
            }
        }
    }

    async waitForScreenDisplayed(timeout = 30000) {
        await this.dismissChromeFirstRunIfShown();
        await this.usernameInput.waitForDisplayed({ timeout });
        await this.passwordInput.waitForDisplayed({ timeout });
    }

    async isDisplayed() {
        return this.usernameInput.isDisplayed().catch(() => false);
    }

    async enterCredentials(email, password) {
        await this.usernameInput.setValue(email);
        await this.passwordInput.setValue(password);
    }

    async submit() {
        // The on-screen keyboard can cover the Continue button.
        await driver.hideKeyboard().catch(() => {});
        await this.continueButton.waitForDisplayed();
        await this.continueButton.click();
    }

    get closeTabButton() {
        return $('~Close tab');
    }

    async close() {
        // Back would only walk the page history inside the Custom Tab, so use the X button.
        await this.closeTabButton.waitForDisplayed();
        await this.closeTabButton.click();
        await this.usernameInput.waitForDisplayed({ reverse: true });
    }
}

module.exports = new SsoLoginScreen();
