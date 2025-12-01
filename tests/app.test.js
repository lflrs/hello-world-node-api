const request = require('supertest');
const express = require('express');

const app = express();
app.get('/', (req, res) => {
  res.json({ message: 'Hello, World!' });
});

describe('GET /', () => {
  it('deve retornar Hello, World!', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, World!' });
  });
});