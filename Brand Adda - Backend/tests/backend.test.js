const request = require('supertest');
const app = require('../src/app');
const Product = require('../src/models/Product');
const User = require('../src/models/User');

require('./setup');

describe('Brand Adda - Master Backend API Tests', () => {
  let userToken;
  let adminToken;
  let userId;
  let productId;

  beforeEach(async () => {
    // Seed test product
    const product = await Product.create({
      name: "Heavyweight Oversized Black Tee",
      slug: "heavyweight-oversized-black-tee-test",
      description: "240 GSM heavy cotton streetwear tee",
      category: "Oversized T-Shirts",
      price: 799,
      compareAtPrice: 1499,
      images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop"],
      colors: [{ name: "Obsidian Black", hex: "#111111" }],
      sizes: ["M", "L", "XL"],
      variants: [
        { color: "Obsidian Black", size: "L", stock: 10 }
      ],
      tags: ["streetwear", "black", "college party"],
      stock: 10,
      rating: 4.9,
      isActive: true
    });
    productId = product._id;

    // Register User
    const resUser = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test Customer',
        email: 'customer@brandadda.com',
        password: 'Password123'
      });
    userToken = resUser.body.data.token;
    userId = resUser.body.data.user._id;

    // Create Admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@brandadda.com',
      password: 'AdminPassword123',
      role: 'admin'
    });

    const resAdmin = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@brandadda.com',
        password: 'AdminPassword123'
      });
    adminToken = resAdmin.body.data.token;
  });

  describe('Authentication APIs', () => {
    test('POST /api/auth/register - Register new user', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'Jane Doe',
          email: 'jane@brandadda.com',
          password: 'Password123'
        });
      expect(res.statusCode).toEqual(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe('jane@brandadda.com');
      expect(res.body.data.token).toBeDefined();
    });

    test('POST /api/auth/login - Login user with valid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'customer@brandadda.com',
          password: 'Password123'
        });
      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeDefined();
    });

    test('GET /api/auth/me - Fetch user profile with token', async () => {
      const res = await request(app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.email).toBe('customer@brandadda.com');
    });
  });

  describe('Product APIs & Search', () => {
    test('GET /api/products - Get all active products', async () => {
      const res = await request(app).get('/api/products');
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    test('GET /api/products/search - Search products by query', async () => {
      const res = await request(app).get('/api/products/search?q=oversized');
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('Cart & Inventory Validation', () => {
    test('POST /api/cart - Add item to cart', async () => {
      const res = await request(app)
        .post('/api/cart')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          productId: productId.toString(),
          quantity: 2,
          size: 'L',
          color: 'Obsidian Black'
        });
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.items.length).toEqual(1);
    });
  });

  describe('Order Creation & Razorpay Verification', () => {
    test('POST /api/orders - Create order from cart & decrement stock', async () => {
      // 1. Add item to cart
      await request(app)
        .post('/api/cart')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          productId: productId.toString(),
          quantity: 2,
          size: 'L',
          color: 'Obsidian Black'
        });

      // 2. Create order
      const res = await request(app)
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          shippingAddress: {
            name: 'Rohan Sharma',
            phone: '9876543210',
            street: 'Main Street 123',
            city: 'Nashik',
            state: 'Maharashtra',
            pincode: '422001'
          }
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body.data.totalAmount).toBeGreaterThan(0);

      // Check stock decremented (10 - 2 = 8)
      const updatedProduct = await Product.findById(productId);
      expect(updatedProduct.stock).toEqual(8);
    });

    test('POST /api/payments/verify - Mock payment signature verification', async () => {
      // Create test order
      await request(app)
        .post('/api/cart')
        .set('Authorization', `Bearer ${userToken}`)
        .send({ productId: productId.toString(), quantity: 1, size: 'L', color: 'Obsidian Black' });

      const orderRes = await request(app)
        .post('/api/orders')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          shippingAddress: {
            name: 'Rohan', phone: '9876543210', street: 'Street', city: 'City', state: 'State', pincode: '400001'
          }
        });

      const orderId = orderRes.body.data._id;

      const verifyRes = await request(app)
        .post('/api/payments/verify')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          orderId,
          razorpayOrderId: 'order_mock_12345',
          razorpayPaymentId: 'pay_mock_12345',
          razorpaySignature: 'mock_signature'
        });

      expect(verifyRes.statusCode).toEqual(200);
      expect(verifyRes.body.data.paymentStatus).toEqual('paid');
      expect(verifyRes.body.data.orderStatus).toEqual('confirmed');
    });
  });

  describe('Admin Authorization', () => {
    test('GET /api/admin/dashboard - Access denied for normal user', async () => {
      const res = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.statusCode).toEqual(403);
    });

    test('GET /api/admin/dashboard - Granted for admin', async () => {
      const res = await request(app)
        .get('/api/admin/dashboard')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.data.totalProducts).toBeDefined();
    });
  });

  describe('AI Feature APIs (AI Size Recommendation & Natural Search)', () => {
    test('POST /api/ai/size - Return calculated size recommendation', async () => {
      const res = await request(app)
        .post('/api/ai/size')
        .send({
          productId: productId,
          height: 178,
          weight: 74,
          usualSize: 'L',
          preferredFit: 'Relaxed'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.recommendedSize).toBeDefined();
    });

    test('POST /api/ai/search - Natural language AI search interpretation', async () => {
      const res = await request(app)
        .post('/api/ai/search')
        .send({
          query: "Black oversized t-shirt under ₹1500"
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.interpretedQuery).toBeDefined();
      expect(Array.isArray(res.body.data.products)).toBe(true);
    });
  });
});
