const request = require('supertest');
const app = require('../server');

describe('health endpoint', () => {
  test('GET /health returns the health status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/^application\/json\b/);
    expect(response.body).toEqual({ status: 'ok' });
    expect(response.text).toBe('{"status":"ok"}');
  });

  test('POST /health reaches the 404 handler', async () => {
    const response = await request(app).post('/health');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: 'Route POST /health not found',
    });
  });
});
