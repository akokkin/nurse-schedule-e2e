class ShiftCalendarScreen {
    /**
     * Root container of the Shift Calendar screen (Accessibility ID).
     */
    get calendarContainer() {
        return $('~shift-calendar-screen');
    }

    /**
     * Refresh button to reload calendar shifts from backend.
     */
    get refreshButton() {
        return $('~refresh-calendar-btn');
    }

    /**
     * Button to initiate a shift swap from the shift details view.
     */
    get requestSwapButton() {
        return $('~request-swap-btn');
    }

    /**
     * Confirmation button in the shift swap modal/dialog.
     */
    get confirmSwapButton() {
        return $('~confirm-swap-btn');
    }

    /**
     * Status badge indicating a swap request is pending.
     */
    get swapPendingBadge() {
        return $('~swap-pending-badge');
    }

    /**
     * Locate a shift card on Android by its visible title/label.
     * @param {string} title - Visible text of the shift card.
     */
    shiftCardByTitle(title) {
        const escapedTitle = title.replace(/"/g, '\\"');
        return $(`android=new UiSelector().textContains("${escapedTitle}")`);
    }

    /**
     * Wait until the Shift Calendar screen is visible.
     * @param {number} [timeout=15000]
     */
    async waitForScreenDisplayed(timeout = 15000) {
        await this.calendarContainer.waitForDisplayed({ timeout });
    }

    /**
     * Trigger a calendar reload if the refresh control is present.
     */
    async refreshCalendar() {
        if (await this.refreshButton.isDisplayed()) {
            await this.refreshButton.click();
        }
    }

    /**
     * Open a shift card and submit a shift swap request.
     * @param {string} title - Visible title of the shift to swap.
     */
    async requestSwapForShift(title) {
        const shiftCard = this.shiftCardByTitle(title);
        await shiftCard.waitForDisplayed();
        await shiftCard.click();

        await this.requestSwapButton.waitForDisplayed();
        await this.requestSwapButton.click();

        await this.confirmSwapButton.waitForDisplayed();
        await this.confirmSwapButton.click();
    }
}

module.exports = new ShiftCalendarScreen();
