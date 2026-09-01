const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');
const Product = require('../src/models/Product');

let mongoServer;
let userToken;
let testProduct;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);

  const user = await User.create({
    name: 'Multi Input Tester',
    email: 'tester@brandadda.com',
    password: 'Password123',
    role: 'user'
  });

  testProduct = await Product.create({
    name: 'Acid Wash Urban Cargo Pants',
    slug: 'acid-wash-urban-cargo-pants',
    description: 'Heavyweight multi-pocket tactical cargo pants',
    category: 'Cargo Pants',
    price: 1299,
    compareAtPrice: 1999,
    images: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80'],
    colors: [{ name: 'Charcoal Grey', hex: '#333333' }],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 18,
    virtualTryOn: { enabled: true, garmentType: 'Cargo Pants' },
    sizeChart: { L: { waist: 34, length: 41 } }
  });

  const userLogin = await request(app).post('/api/auth/login').send({ email: 'tester@brandadda.com', password: 'Password123' });
  userToken = userLogin.body.data.token;
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('BRAND ADDA — Multi-Input Testing for AI Size Finder & Ask AI Search', () => {

  describe('1. AI Size Recommendation Engine (Multiple Body Metrics & Fits)', () => {
    const testCases = [
      { height: 185, weight: 65, usualSize: 'M', preferredFit: 'Slim', expectedSize: 'S' },
      { height: 175, weight: 75, usualSize: 'L', preferredFit: 'Relaxed', expectedSize: 'L' },
      { height: 168, weight: 88, usualSize: 'XL', preferredFit: 'Oversized', expectedSize: 'XXL' },
      { height: 180, weight: 80, usualSize: 'L', preferredFit: 'Regular', expectedSize: 'L' }
    ];

    testCases.forEach((tc, idx) => {
      it(`Case #${idx + 1}: ${tc.height}cm, ${tc.weight}kg, usual ${tc.usualSize}, fit ${tc.preferredFit}`, async () => {
        const res = await request(app)
          .post('/api/ai/size')
          .send({
            productId: testProduct._id,
            height: tc.height,
            weight: tc.weight,
            usualSize: tc.usualSize,
            preferredFit: tc.preferredFit
          });
        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toHaveProperty('recommendedSize');
        expect(res.body.data).toHaveProperty('confidenceScore');
        expect(res.body.data).toHaveProperty('explanation');
      });
    });
  });

  describe('2. Admin Business Copilot (Multiple Executive Questions)', () => {
    const copilotQueries = [
      'Which products should we promote this weekend?',
      'Which products are approaching low stock levels?',
      'Why are cargo pants performing poorly?',
      'What category has the highest conversion rate?'
    ];

    copilotQueries.forEach((q) => {
      it(`Copilot Query: "${q}"`, async () => {
        const res = await request(app)
          .post('/api/admin/intelligence/ask')
          .send({ query: q });
        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toHaveProperty('answer');
      });
    });
  });

  describe('3. Ask AI Search (Multiple Queries)', () => {
    const searchQueries = [
      'Comfortable oversized black tee under ₹1000',
      'Tactical multi pocket cargo pants',
      'Pastel cotton linen formal shirt'
    ];

    searchQueries.forEach((sq) => {
      it(`Search Query: "${sq}"`, async () => {
        const res = await request(app)
          .post('/api/ai/search')
          .send({ query: sq });
        expect(res.statusCode).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toHaveProperty('interpretedQuery');
      });
    });
  });

});
