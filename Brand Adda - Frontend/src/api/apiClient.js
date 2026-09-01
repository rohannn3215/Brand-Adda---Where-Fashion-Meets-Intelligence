const API_BASE_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('brandadda_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const apiClient = {
  // Auth
  async register(data) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async login(data) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async me() {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Products
  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE_URL}/products?${query}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async searchProducts(q) {
    const res = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(q)}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Cart
  async getCart() {
    const res = await fetch(`${API_BASE_URL}/cart`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async addToCart(productId, quantity = 1, size = 'L', color = 'Obsidian Black') {
    const res = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity, size, color })
    });
    return res.json();
  },

  async updateCartItem(itemId, quantity) {
    const res = await fetch(`${API_BASE_URL}/cart/${itemId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ quantity })
    });
    return res.json();
  },

  async removeFromCart(itemId) {
    const res = await fetch(`${API_BASE_URL}/cart/${itemId}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return res.json();
  },

  // AI Core Features
  async askAiStylist(message, preferences = {}) {
    const res = await fetch(`${API_BASE_URL}/ai/fashion-stylist`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ message, preferences })
    });
    return res.json();
  },

  async aiSearch(query) {
    const res = await fetch(`${API_BASE_URL}/ai/search`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ query })
    });
    return res.json();
  },

  async getSizeRecommendation(productId, measurements) {
    const res = await fetch(`${API_BASE_URL}/ai/size`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, ...measurements })
    });
    return res.json();
  },

  async askSupport(query) {
    const res = await fetch(`${API_BASE_URL}/ai/support`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ query })
    });
    return res.json();
  },

  async generateOutfitBundle(requirements) {
    const res = await fetch(`${API_BASE_URL}/ai/outfit`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(requirements)
    });
    return res.json();
  },

  async talkToStylist(query) {
    const res = await fetch(`${API_BASE_URL}/ai/personal-stylist`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ query })
    });
    return res.json();
  },

  async getStyleProfile() {
    const res = await fetch(`${API_BASE_URL}/ai/style-profile`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getPersonalizedRecommendations() {
    const res = await fetch(`${API_BASE_URL}/ai/recommendations`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async logUserEvent(eventType, productId, metadata = {}) {
    const res = await fetch(`${API_BASE_URL}/ai/events`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ eventType, productId, metadata })
    });
    return res.json();
  },

  // Virtual Try-On
  async getTryOnProducts() {
    const res = await fetch(`${API_BASE_URL}/tryon/products`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async startTryOnSession(productId) {
    const res = await fetch(`${API_BASE_URL}/tryon/session`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId })
    });
    return res.json();
  },

  async completeTryOnSession(sessionId, snapshotUrl) {
    const res = await fetch(`${API_BASE_URL}/tryon/${sessionId}/complete`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ snapshotUrl })
    });
    return res.json();
  },

  async trackTryOnAddToCart(sessionId) {
    const res = await fetch(`${API_BASE_URL}/tryon/${sessionId}/add-to-cart`, {
      method: 'POST',
      headers: getHeaders()
    });
    return res.json();
  },

  // Admin Intelligence
  async getAdminOverview() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/overview`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminSales(period = '30d') {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/sales?period=${period}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminProducts() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/products`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminForecast() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/forecast`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminCustomers() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/customers`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminInsights() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/insights`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async askAdminCopilot(query) {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/ask`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ query })
    });
    return res.json();
  },

  // Orders & Payment
  async createOrder(orderData) {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  async createRazorpayOrder(orderId) {
    const res = await fetch(`${API_BASE_URL}/payments/create-order`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ orderId })
    });
    return res.json();
  },

  async verifyPayment(paymentDetails) {
    const res = await fetch(`${API_BASE_URL}/payments/verify`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(paymentDetails)
    });
    return res.json();
  }
};
