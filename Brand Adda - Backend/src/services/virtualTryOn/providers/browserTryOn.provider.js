class BrowserTryOnProvider {
  async processGarment(product) {
    const vto = product.virtualTryOn || {};
    return {
      provider: 'browser-landmark',
      garmentImage: vto.transparentGarmentImage || vto.garmentImage || (product.images && product.images[0]),
      garmentType: vto.garmentType || product.category || 'T-shirts',
      anchorPoints: vto.anchorPoints || {
        leftShoulder: 0.35,
        rightShoulder: 0.65,
        leftHip: 0.40,
        rightHip: 0.60
      },
      supported: true
    };
  }
}

module.exports = new BrowserTryOnProvider();
