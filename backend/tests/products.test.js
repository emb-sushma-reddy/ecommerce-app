const request = require('supertest');
const app = require('../server');

describe('ecommerce API', () => {
  test('GET /products returns products', async () => {
    const response = await request(app).get('/products');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body).toEqual(expect.arrayContaining([
      expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.any(Number),
      }),
    ]));
  });

  test('POST /orders returns a success response', async () => {
    const items = [{ id: 1, name: 'Wireless Headphones', price: 59.99, quantity: 2 }];

    const response = await request(app).post('/orders').send({ items });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({
      success: true,
      message: 'Order placed successfully',
      orderId: expect.any(Number),
      items,
    });
  });
});