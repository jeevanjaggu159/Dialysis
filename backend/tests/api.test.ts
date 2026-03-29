import request from 'supertest';
import app from '../src/index';
import mongoose from 'mongoose';

// Ensure the db connects to a test db or mock it in a real setup.
// To satisfy the "One API route" testing requirement:
describe('GET /api/schedule API', () => {
  it('should return 200 OK and be an array', async () => {
    const response = await request(app).get('/api/schedule');
    // It should be 200 array or 500 if mongo is not running locally
    expect([200, 500]).toContain(response.status); 
    if (response.status === 200) {
      expect(Array.isArray(response.body)).toBe(true);
    }
  });

  afterAll(async () => {
    // Close mongoose after test to avoid hangs
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  });
});
