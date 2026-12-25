class WelcomeScreen {
    /**
     * Flutter Semantics(identifier: ...) sets raw Android resource-id values
     * without the `<package>:id/` prefix, so we match them with UiSelector().resourceId().
     */
    get welcomeTitle() {
        return $('android=new UiSelector().resourceId("_registration._welcome._title.app-name")');
    }

    get welcomeMessage() {
        return $('android=new UiSelector().resourceId("_registration._welcome.message")');
    }

    get signInButton() {
        return $('//android.widget.Button[.//*[@resource-id="_auth._button._login.nexuzhealth"]]');
    }

    get signInButtonLabel() {
        return $('android=new UiSelector().resourceId("_auth._button._login.nexuzhealth")');
    }

    get menuButton() {
        return $('~Show menu');
    }

    get dismissMenuOverlay() {
        return $('~Dismiss menu');
    }

    // Popup menu items
    get menuVersionItem() {
        return $('android=new UiSelector().resourceId("version")');
    }

    get menuReviewModeItem() {
        return $('android=new UiSelector().resourceId("_stage._demo.enable")');
    }

    get menuLicensesItem() {
        return $('android=new UiSelector().resourceId("mobile:_licenses.show")');
    }

    get menuTermsOfUseItem() {
        return $('android=new UiSelector().resourceId("mobile:terms-of-use")');
    }

    get menuPrivacyPolicyItem() {
        return $('android=new UiSelector().resourceId("mobile:privacy-policy")');
    }

    // Emulator Security warning dialog (shown when tapping Sign in on an emulator)
    get securityDialogTitle() {
        return $('android=new UiSelector().resourceId("_device._security._dialog.title")');
    }

    get securityDialogContent() {
        return $('android=new UiSelector().resourceId("_device._security._dialog._registration.content")');
    }

    get emulatorRiskCheckbox() {
        return $('android=new UiSelector().resourceId("_device._security._dialog._emulator.i-acknowledge")');
    }

    get securityDialogCancelButton() {
        return $('//android.widget.Button[.//*[@resource-id="_btn.cancel"]]');
    }

    get securityDialogAcknowledgeButton() {
        return $('//android.widget.Button[.//*[@resource-id="_device._security._dialog.btn-pos"]]');
    }

    async waitForScreenDisplayed(timeout = 30000) {
        await this.welcomeTitle.waitForDisplayed({ timeout });
        await this.signInButton.waitForDisplayed({ timeout });
    }

    async acknowledgeEmulatorRisk() {
        await this.toggleEmulatorRiskCheckbox();
        await this.securityDialogAcknowledgeButton.waitForEnabled();
        await this.securityDialogAcknowledgeButton.click();
    }

    async ensureOnWelcomeScreen() {
        // Dismiss Android system ANR dialog (e.g. "Pixel Launcher isn't responding") if it pops up on slow CI emulators.
        const anrCloseButton = $('android=new UiSelector().resourceId("android:id/aerr_close")');
        if (await anrCloseButton.isDisplayed().catch(() => false)) {
            await anrCloseButton.click();
        }
        // noReset keeps state between runs: close a sign-in Chrome tab left open by a previous run.
        const currentPackage = await driver.getCurrentPackage().catch(() => '');
        if (currentPackage === 'com.android.chrome') {
            const closeTab = $('~Close tab');
            if (await closeTab.isDisplayed().catch(() => false)) {
                await closeTab.click();
            } else {
                await browser.back();
            }
        }
        if (await this.securityDialogCancelButton.isDisplayed().catch(() => false)) {
            await this.cancelSecurityDialog();
        } else if (await this.menuVersionItem.isDisplayed().catch(() => false)) {
            await this.closeMenu();
        }
        await this.waitForScreenDisplayed();
    }

    async openMenu() {
        await this.menuButton.waitForDisplayed();
        await this.menuButton.click();
        await this.menuVersionItem.waitForDisplayed();
    }

    async closeMenu() {
        await browser.back();
        await this.menuVersionItem.waitForDisplayed({ reverse: true });
    }

    async tapSignIn() {
        await this.signInButton.waitForDisplayed();
        await this.signInButton.click();
    }

    async waitForSecurityDialogDisplayed(timeout = 10000) {
        await this.securityDialogTitle.waitForDisplayed({ timeout });
    }

    async toggleEmulatorRiskCheckbox() {
        await this.emulatorRiskCheckbox.waitForDisplayed();
        await this.emulatorRiskCheckbox.click();
    }

    async cancelSecurityDialog() {
        await this.securityDialogCancelButton.waitForDisplayed();
        await this.securityDialogCancelButton.click();
        await this.securityDialogTitle.waitForDisplayed({ reverse: true });
    }
}

module.exports = new WelcomeScreen();
