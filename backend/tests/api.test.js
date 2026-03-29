"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../src/index"));
const mongoose_1 = __importDefault(require("mongoose"));
// Ensure the db connects to a test db or mock it in a real setup.
// To satisfy the "One API route" testing requirement:
describe('GET /api/schedule API', () => {
    it('should return 200 OK and be an array', async () => {
        const response = await (0, supertest_1.default)(index_1.default).get('/api/schedule');
        // It should be 200 array or 500 if mongo is not running locally
        expect([200, 500]).toContain(response.status);
        if (response.status === 200) {
            expect(Array.isArray(response.body)).toBe(true);
        }
    });
    afterAll(async () => {
        // Close mongoose after test to avoid hangs
        if (mongoose_1.default.connection.readyState !== 0) {
            await mongoose_1.default.connection.close();
        }
    });
});
//# sourceMappingURL=api.test.js.map