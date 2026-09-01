const Product = require('../../models/Product');
const TryOnSession = require('../../models/TryOnSession');
const browserTryOnProvider = require('./providers/browserTryOn.provider');
const externalTryOnProvider = require('./providers/externalTryOn.provider');

class VirtualTryOnService {
  async getTryOnProducts() {
    const products = await Product.find({ isActive: true }).select('name category images price virtualTryOn stock').lean();
    return products.map(p => ({
      id: p._id,
      name: p.name,
      category: p.category,
      price: p.price,
      image: p.images && p.images[0],
      transparentGarmentImage: p.virtualTryOn?.transparentGarmentImage || (p.images && p.images[0]),
      garmentType: p.virtualTryOn?.garmentType || p.category,
      enabled: p.virtualTryOn?.enabled !== false,
      anchorPoints: p.virtualTryOn?.anchorPoints
    }));
  }

  async startSession(userId, productId) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new Error('Product not found for Virtual Try-On');
    }
    const session = await TryOnSession.create({
      userId: userId || null,
      productId,
      garmentType: product.virtualTryOn?.garmentType || product.category,
      status: 'started'
    });

    const overlayData = await browserTryOnProvider.processGarment(product);

    return {
      sessionId: session._id,
      product: {
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images && product.images[0]
      },
      overlayData
    };
  }

  async completeSession(sessionId, snapshotUrl) {
    const session = await TryOnSession.findById(sessionId);
    if (session) {
      session.status = 'completed';
      await session.save();
    }
    return { success: true, sessionId };
  }

  async trackAddToCart(sessionId) {
    const session = await TryOnSession.findById(sessionId);
    if (session) {
      session.addedToCart = true;
      await session.save();
    }
    return { success: true };
  }
}

module.exports = new VirtualTryOnService();
