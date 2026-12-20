const { Given, When, Then, After } = require('@wdio/cucumber-framework');
const ShiftService = require('#api/services/ShiftService');
const ShiftCalendarScreen = require('#pages/ShiftCalendarScreen');

const createdShiftIds = [];

// Template steps: endpoints and selectors are placeholders until staging access is available.
Given('a shift titled {string} exists via the API', async (title) => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const shift = await ShiftService.createShift({
        title,
        department: 'ICU',
        date: tomorrow,
        startTime: '22:00',
        endTime: '06:00',
        status: 'OPEN',
    });
    createdShiftIds.push(shift.id || shift._id);
});

When('I open the shift calendar', async () => {
    await ShiftCalendarScreen.waitForScreenDisplayed();
    await ShiftCalendarScreen.refreshCalendar();
});

Then('I should see the shift {string} in the calendar', async (title) => {
    await expect(ShiftCalendarScreen.shiftCardByTitle(title)).toBeDisplayed();
});

After({ tags: '@template' }, async () => {
    while (createdShiftIds.length) {
        const id = createdShiftIds.pop();
        try {
            await ShiftService.deleteShift(id);
        } catch (error) {
            console.warn(`Failed to clean up shift ${id}: ${error.message}`);
        }
    }
});
