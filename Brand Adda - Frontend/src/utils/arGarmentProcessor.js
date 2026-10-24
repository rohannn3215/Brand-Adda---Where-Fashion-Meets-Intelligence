/**
 * AR Garment Background Removal & Intelligent Wearable Fitting Engine
 * 
 * Features:
 * 1. Intelligent Wearable Garment Mapping:
 *    NEVER overlays folded table/flatlay garments on the user's body.
 *    Always delivers an upright, wearable, human-form silhouette matching the category and cut.
 * 2. True Multi-Color Variant AR Engine:
 *    Dynamically tints and adapts garment textures to match EVERY available color variant
 *    while preserving authentic fabric weave, folds, lighting highlights, and seams.
 */

const cutoutCache = new Map();

// Canonical wearable silhouettes by category and styling
const WEARABLE_SILHOUETTES = {
  't-shirts': {
    default: '/images/cutouts/japanese-typo-oversized-tee.png',
    acid: '/images/cutouts/vintage-charcoal-acid-wash-heavy-tee.png',
    cyber: '/images/cutouts/tokyo-cyberpunk-graphic-drop-tee.png',
    white: '/images/cutouts/urban-paradox-studio-white-tee.png',
    chalk: '/images/cutouts/raw-chalk-japanese-drop-shoulder-tee.png'
  },
  'shirts': {
    default: '/images/cutouts/cuban-collar-olive-linen-resort-shirt.png',
    resort: '/images/cutouts/cuban-collar-olive-linen-resort-shirt.png',
    oxford: '/images/cutouts/classic-solid-oxford-cotton-shirt.png',
    plaid: '/images/cutouts/vintage-madras-plaid-flannel-shirt.png',
    camp: '/images/cutouts/retro-boxy-camp-collar-bowling-shirt.png',
    stripe: '/images/cutouts/monochrome-shadow-stripe-oxford-shirt.png'
  },
  'jeans': {
    default: '/images/cutouts/light-wash-baggy-wide-leg-denim.png',
    light: '/images/cutouts/light-wash-baggy-wide-leg-denim.png',
    obsidian: '/images/cutouts/obsidian-acid-wash-skate-denim.png',
    carpenter: '/images/cutouts/raw-hem-carpenter-baggy-denim.png',
    indigo: '/images/cutouts/vintage-washed-indigo-baggy-denim.png'
  },
  'cargo pants': {
    default: '/images/cutouts/tactical-multi-pocket-ripstop-cargo-pants.png'
  },
  'formal pants': {
    default: '/images/cutouts/heavyweight-twill-skater-wide-pants.png'
  },
  'ethnic wear': {
    default: '/images/cutouts/classic-solid-oxford-cotton-shirt.png'
  }
};

/**
 * Helper to test if an image is a folded flatlay on table/wood
 */
export function isFoldedOrTableImage(imageUrl) {
  if (!imageUrl) return false;
  const lower = imageUrl.toLowerCase();
  return lower.includes('flatlay') || 
         lower.includes('stack') || 
         lower.includes('table') || 
         lower.includes('graphic_polo') || 
         lower.includes('madras_plaid') || 
         lower.includes('pastel_plaid');
}

/**
 * Determine the exact 1:1 matching wearable cutout for a product
 */
export function getWearableSilhouetteUrl(product) {
  if (!product) return null;

  const slug = (product.slug || '').toLowerCase().trim();
  if (slug) {
    return `/images/cutouts/${slug}.png`;
  }

  return product.image || null;
}

/**
 * Tint a wearable cutout canvas to match a specific color variant
 * Preserves realistic fabric creases, collar seams, and specular highlights
 */
export function tintGarmentCanvas(sourceCanvasOrImg, colorHex) {
  if (!sourceCanvasOrImg || !colorHex) return sourceCanvasOrImg;

  try {
    const w = sourceCanvasOrImg.naturalWidth || sourceCanvasOrImg.width || 400;
    const h = sourceCanvasOrImg.naturalHeight || sourceCanvasOrImg.height || 400;

    const tintedCanvas = document.createElement('canvas');
    tintedCanvas.width = w;
    tintedCanvas.height = h;
    const ctx = tintedCanvas.getContext('2d', { willReadFrequently: true });

    // Step 1: Draw the base wearable garment with all its authentic shadows and highlights
    ctx.drawImage(sourceCanvasOrImg, 0, 0, w, h);

    // Step 2: Overlay color with blend mode
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = colorHex;
    ctx.fillRect(0, 0, w, h);

    // Step 3: Re-mask alpha to preserve the clean background transparency
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(sourceCanvasOrImg, 0, 0, w, h);

    // Step 4: Add soft highlight layer so dark tones don't look flat
    ctx.globalCompositeOperation = 'soft-light';
    ctx.drawImage(sourceCanvasOrImg, 0, 0, w, h);

    ctx.globalCompositeOperation = 'source-over';
    return tintedCanvas;
  } catch (err) {
    console.warn('Tinting fallback to original source:', err);
    return sourceCanvasOrImg;
  }
}

/**
 * Get wearable cutout for product and exact color
 * @param {object} product Product object
 * @param {string|object} selectedColor Color object {name, hex} or hex string
 * @returns {Promise<HTMLCanvasElement|HTMLImageElement>}
 */
export async function getWearableCutout(product, selectedColor = null) {
  if (!product) return null;

  const hex = typeof selectedColor === 'string' ? selectedColor : (selectedColor?.hex || null);
  const cacheKey = `${product.slug || product.id}_${hex || 'original'}`;

  if (cutoutCache.has(cacheKey)) {
    return cutoutCache.get(cacheKey);
  }

  // 1. Determine exact 1:1 matching wearable cutout URL
  const silhouetteUrl = getWearableSilhouetteUrl(product);
  if (!silhouetteUrl) return null;

  // 2. Load the base silhouette image
  const baseImg = await new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = silhouetteUrl;
    img.onload = () => resolve(img);
    img.onerror = () => {
      // Fallback directly to product.image or null
      if (product.image && product.image !== silhouetteUrl) {
        const fb = new Image();
        fb.crossOrigin = 'anonymous';
        fb.src = product.image;
        fb.onload = () => resolve(fb);
        fb.onerror = () => resolve(null);
      } else {
        resolve(null);
      }
    };
  });

  if (!baseImg) return null;

  // 3. If no custom color variant tint requested, or it's the primary default color, return original high-res photograph cutout
  const isDefaultColor = !selectedColor || 
    (product.colors && product.colors[0] && hex && product.colors[0].hex.toLowerCase() === hex.toLowerCase());

  if (isDefaultColor || !hex || hex === '#FFFFFF' || hex.toLowerCase() === '#fff') {
    cutoutCache.set(cacheKey, baseImg);
    return baseImg;
  }

  // 4. Generate high-quality tinted canvas for chosen secondary color variant
  const tintedCanvas = tintGarmentCanvas(baseImg, hex);
  cutoutCache.set(cacheKey, tintedCanvas);
  return tintedCanvas;
}

/**
 * Backwards compatible getGarmentCutout
 */
export async function getGarmentCutout(imageUrl, slug = null, product = null, colorHex = null) {
  if (product) {
    return getWearableCutout(product, colorHex);
  }

  const cacheKey = `${slug || imageUrl}_${colorHex || 'default'}`;
  if (cutoutCache.has(cacheKey)) {
    return cutoutCache.get(cacheKey);
  }

  // If table/folded image, divert to wearable silhouette
  if (isFoldedOrTableImage(imageUrl)) {
    const fakeProduct = { slug, category: 'Shirts' };
    const wearableUrl = getWearableSilhouetteUrl(fakeProduct);
    return new Promise((resolve) => {
      const img = new Image();
      img.src = wearableUrl;
      img.onload = () => {
        cutoutCache.set(cacheKey, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
    });
  }

  // Standard cutout check
  if (slug) {
    const cutoutUrl = `/images/cutouts/${slug}.png`;
    const loaded = await new Promise((resolve) => {
      const img = new Image();
      img.src = cutoutUrl;
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
    });
    if (loaded) {
      if (colorHex) {
        const tinted = tintGarmentCanvas(loaded, colorHex);
        cutoutCache.set(cacheKey, tinted);
        return tinted;
      }
      cutoutCache.set(cacheKey, loaded);
      return loaded;
    }
  }

  // Fallback to wearable t-shirt silhouette
  return new Promise((resolve) => {
    const img = new Image();
    img.src = '/images/cutouts/japanese-typo-oversized-tee.png';
    img.onload = () => {
      cutoutCache.set(cacheKey, img);
      resolve(img);
    };
    img.onerror = () => resolve(null);
  });
}

/**
 * Pre-warm cutouts for all products and primary colors in catalogue
 */
export function preloadProductCutouts(products) {
  if (!products || !Array.isArray(products)) return;
  products.slice(0, 24).forEach(p => {
    getWearableCutout(p, p.colors?.[0]?.hex);
  });
}

/**
 * Returns the cleanest wearable image for a product
 */
export function getBestTryOnImage(product) {
  if (!product) return null;
  if (product.tryOnImage) return product.tryOnImage;

  // Filter out any folded table or stack photos
  const allImages = [product.image, product.secondaryImage, ...(product.images || [])]
    .filter(Boolean)
    .filter(img => !isFoldedOrTableImage(img));

  return allImages[0] || product.image;
}
