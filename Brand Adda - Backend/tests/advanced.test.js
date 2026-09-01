const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');
const Product = require('../src/models/Product');
const Order = require('../src/models/Order');

let mongoServer;
let userToken;
let testProduct;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);

  const user = await User.create({
    name: 'Advanced Tester',
    email: 'adv.tester@brandadda.com',
    password: 'Password123',
    role: 'user'
  });

  testProduct = await Product.create({
    name: 'Midnight Oversized Tee',
    slug: 'midnight-oversized-tee',
    description: 'Heavyweight streetwear drop shoulder tee',
    category: 'Oversized T-Shirts',
    price: 999,
    compareAtPrice: 1499,
    images: ['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a'],
    colors: [{ name: 'Obsidian Black', hex: '#000000' }],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 45,
    virtualTryOn: { enabled: true, garmentType: 'T-shirts' }
  });

  const userLogin = await request(app).post('/api/auth/login').send({ email: 'adv.tester@brandadda.com', password: 'Password123' });
  userToken = userLogin.body.data.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('BRAND ADDA — Core Feature Integration Tests (AR Try-On, Ask AI, Size Finder)', () => {

  describe('1. Admin Intelligence Dashboard APIs', () => {
    it('GET /api/admin/intelligence/overview - Should return executive BI metrics', async () => {
      const res = await request(app).get('/api/admin/intelligence/overview');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('revenue');
    });

    it('GET /api/admin/intelligence/sales - Should return sales timeseries data', async () => {
      const res = await request(app).get('/api/admin/intelligence/sales?period=30d');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('GET /api/admin/intelligence/forecast - Should return demand velocity forecasting', async () => {
      const res = await request(app).get('/api/admin/intelligence/forecast');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('2. Virtual Try-On System APIs', () => {
    it('GET /api/tryon/products - Should list try-on eligible products', async () => {
      const res = await request(app).get('/api/tryon/products');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });

    it('POST /api/tryon/session - Should initialize browser AR try-on session', async () => {
      const res = await request(app)
        .post('/api/tryon/session')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ productId: testProduct._id });
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('3. AI "Find My Size" Engine', () => {
    it('POST /api/ai/size - Should calculate size recommendation deterministically', async () => {
      const res = await request(app)
        .post('/api/ai/size')
        .send({
          productId: testProduct._id,
          height: 178,
          weight: 74,
          usualSize: 'L',
          preferredFit: 'Relaxed'
        });
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('recommendedSize');
      expect(res.body.data).toHaveProperty('explanation');
    });
  });

  describe('4. Ask AI Search API', () => {
    it('POST /api/ai/search - Should interpret natural language search query', async () => {
      const res = await request(app)
        .post('/api/ai/search')
        .send({ query: 'oversized black tee' });
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveProperty('interpretedQuery');
    });
  });

});
