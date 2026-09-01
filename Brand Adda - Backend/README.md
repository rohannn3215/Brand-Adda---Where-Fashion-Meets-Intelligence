# BRAND ADDA — MASTER BACKEND & AI ENGINE

Production-grade Node.js / Express / MongoDB backend architecture with Google Gemini AI Integration & Razorpay Payments.

Tagline: **"Wear Your Attitude."**

---

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose ORM
- **Authentication**: JWT & bcryptjs
- **AI Engine**: Google Gemini API (`@google/generative-ai`)
- **Payments**: Razorpay Node SDK
- **Security**: Helmet, CORS, Express Rate Limit, Zod Input Validation
- **Seeding**: Custom script seeding 40+ products across 8 categories
- **Testing**: Jest + Supertest with in-memory MongoDB

---

## 🚀 Quick Setup & Seeding Instructions

### 1. Install Dependencies

```bash
cd "Brand Adda - Backend"
npm install
```

### 2. Configure Environment Variables

Create `.env` based on `.env.example`:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/brandadda
JWT_SECRET=brandadda_super_secret_jwt_key_2026
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
RAZORPAY_KEY_ID=rzp_test_brandadda_key
RAZORPAY_KEY_SECRET=rzp_test_brandadda_secret
```

### 3. Seed Database (40+ Products, Categories, Test Accounts)

```bash
npm run seed
```

> **Seed Credentials Created:**
> - **Admin**: `admin@brandadda.com` / `Admin@12345`
> - **User**: `user@brandadda.com` / `User@12345`

### 4. Run Development Server

```bash
npm run dev
```

Server runs on: `http://localhost:5000`

---

## 🧪 Run Automated Tests

```bash
npm test
```

---

## 📡 API Endpoint Reference

### Authentication (`/api/auth`)
- `POST /api/auth/register`: Register user
- `POST /api/auth/login`: Login user & receive JWT token
- `GET /api/auth/me`: Get current authenticated user profile
- `POST /api/auth/logout`: Logout user

### Products (`/api/products`)
- `GET /api/products`: List products with pagination, category & price filters
- `GET /api/products/search`: Search products by query string
- `GET /api/products/featured`: Featured collection
- `GET /api/products/slug/:slug`: Product details by slug
- `POST /api/products`: Create product (Admin required)
- `PUT /api/products/:id`: Update product (Admin required)
- `DELETE /api/products/:id`: Delete product (Admin required)

### AI Features (`/api/ai`)
- `POST /api/ai/fashion-stylist`: AI Fashion Stylist outfit curation matching query & budget using real catalog products
- `POST /api/ai/search`: AI natural language search query interpretation

### Cart & Wishlist (`/api/cart`, `/api/wishlist`)
- `GET /api/cart`: Get authenticated cart
- `POST /api/cart`: Add item to cart with inventory validation
- `PUT /api/cart/:itemId`: Update quantity
- `DELETE /api/cart/:itemId`: Remove item

### Orders & Razorpay Payments (`/api/orders`, `/api/payments`)
- `POST /api/orders`: Server-calculated order placement & stock reservation
- `POST /api/payments/create-order`: Create Razorpay payment order
- `POST /api/payments/verify`: Signature verification & order confirmation

### Admin Dashboard (`/api/admin`)
- `GET /api/admin/dashboard`: Metrics for total revenue, orders, customers, and low stock products
- `GET /api/admin/orders`: List all customer orders
- `GET /api/admin/users`: List registered customers
