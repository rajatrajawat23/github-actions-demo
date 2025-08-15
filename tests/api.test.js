const request = require('supertest');
const app = require('../src/api');

describe('API Endpoints', () => {
  describe('GET /health', () => {
    test('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body).toHaveProperty('status', 'healthy');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('POST /calculate', () => {
    test('should perform addition', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'add', a: 5, b: 3 })
        .expect(200);
      
      expect(response.body.result).toBe(8);
    });

    test('should perform subtraction', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'subtract', a: 10, b: 4 })
        .expect(200);
      
      expect(response.body.result).toBe(6);
    });

    test('should perform multiplication', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'multiply', a: 3, b: 7 })
        .expect(200);
      
      expect(response.body.result).toBe(21);
    });

    test('should perform division', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'divide', a: 15, b: 3 })
        .expect(200);
      
      expect(response.body.result).toBe(5);
    });

    test('should return error for division by zero', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'divide', a: 10, b: 0 })
        .expect(400);
      
      expect(response.body.error).toBe('Division by zero');
    });

    test('should return error for invalid operation', async () => {
      const response = await request(app)
        .post('/calculate')
        .send({ operation: 'invalid', a: 1, b: 2 })
        .expect(400);
      
      expect(response.body.error).toBe('Invalid operation');
    });
  });
});