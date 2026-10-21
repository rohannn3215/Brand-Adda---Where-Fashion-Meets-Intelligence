const API_BASE_URL = '/api';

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

  async updateProfile(data) {
    const res = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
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

  async createProduct(data) {
    const res = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateProduct(id, data) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteProduct(id) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return res.json();
  },

  async getCatalogueSummary() {
    const res = await fetch(`${API_BASE_URL}/admin/catalogue/summary`, {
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

  async addToCart(productId, quantity = 1, size = 'L', color = 'Obsidian Black', name = '', price = 999, image = '') {
    const res = await fetch(`${API_BASE_URL}/cart`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity, size, color, name, price, image })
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

  // Orders
  async createOrder(orderData) {
    const res = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  async getMyOrders() {
    const res = await fetch(`${API_BASE_URL}/orders/my-orders`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Admin Operations
  async getAllOrders(status) {
    const query = status && status !== 'All' ? `?status=${encodeURIComponent(status)}` : '';
    const res = await fetch(`${API_BASE_URL}/orders${query}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async updateOrderStatus(orderId, orderStatus, note = '') {
    const res = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ orderStatus, note })
    });
    return res.json();
  },

  async getAdminStats() {
    const res = await fetch(`${API_BASE_URL}/admin/stats`, {
      headers: getHeaders()
    });
    return res.json();
  },

  async getAdminOverview() {
    const res = await fetch(`${API_BASE_URL}/admin/intelligence/overview`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Payments
  async createRazorpayOrder(orderId, amount) {
    const res = await fetch(`${API_BASE_URL}/payments/create-order`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ orderId, amount })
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
