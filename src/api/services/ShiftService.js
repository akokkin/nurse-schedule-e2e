const apiClient = require('../client/apiClient');

class ShiftService {
    /**
     * Create a new shift via the backend API for test seeding.
     * @param {Object} shiftData - Payload describing the shift to create.
     * @returns {Promise<Object>} Created shift object from API response.
     */
    async createShift(shiftData) {
        const response = await apiClient.post('/shifts', shiftData);
        return response.data;
    }

    /**
     * Delete a shift by ID (used for post-test cleanup).
     * @param {string|number} shiftId - Unique identifier of the shift.
     * @returns {Promise<Object>} Deletion response data.
     */
    async deleteShift(shiftId) {
        const response = await apiClient.delete(`/shifts/${shiftId}`);
        return response.data;
    }
}

module.exports = new ShiftService();
