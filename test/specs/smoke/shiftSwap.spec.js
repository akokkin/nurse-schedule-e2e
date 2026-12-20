const ShiftService = require('../../../src/api/services/ShiftService');
const ShiftCalendarScreen = require('../../../src/pageobjects/ShiftCalendarScreen');

describe('Shift Swap - Smoke Suite', () => {
    let createdShiftId;
    const seededShiftTitle = `ICU Night Shift E2E ${Date.now()}`;

    before(async () => {
        const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];

        const createdShift = await ShiftService.createShift({
            title: seededShiftTitle,
            department: 'ICU',
            date: tomorrow,
            startTime: '22:00',
            endTime: '06:00',
            status: 'OPEN',
        });

        createdShiftId = createdShift.id || createdShift._id;
    });

    after(async () => {
        if (createdShiftId) {
            try {
                await ShiftService.deleteShift(createdShiftId);
            } catch (cleanupError) {
                console.warn(`Failed to clean up shift ${createdShiftId}:`, cleanupError.message);
            }
        }
    });

    it('should display the API-seeded shift on the calendar and allow requesting a swap', async () => {
        await ShiftCalendarScreen.waitForScreenDisplayed();
        await ShiftCalendarScreen.refreshCalendar();

        const seededShiftCard = ShiftCalendarScreen.shiftCardByTitle(seededShiftTitle);
        await expect(seededShiftCard).toBeDisplayed();

        await ShiftCalendarScreen.requestSwapForShift(seededShiftTitle);
        await expect(ShiftCalendarScreen.swapPendingBadge).toBeDisplayed();
    });
});
