/**
 * AR Garment Background Removal & Cutout Processor
 * Extracts clean, transparent garment masks from catalog product images
 * so they can be accurately mapped directly onto the user's tracked body in real time.
 */

const cutoutCache = new Map();

/**
 * Remove background from a garment image using neural cutouts or flood fill,
 * surface gradient traversal, wood/floor suppression, and edge feathering.
 * @param {string} imageUrl 
 * @param {string} slug
 * @returns {Promise<HTMLCanvasElement|HTMLImageElement>}
 */
export async function getGarmentCutout(imageUrl, slug = null) {
  if (!imageUrl && !slug) return null;
  const cacheKey = slug || imageUrl;
  if (cutoutCache.has(cacheKey)) {
    return cutoutCache.get(cacheKey);
  }

  // 1. First priority: Check if pre-rendered transparent AI cutout exists
  if (slug) {
    const cutoutUrl = `/images/cutouts/${slug}.png`;
    const loadedCutout = await new Promise((resolve) => {
      const cutoutImg = new Image();
      cutoutImg.src = cutoutUrl;
      cutoutImg.onload = () => resolve(cutoutImg);
      cutoutImg.onerror = () => resolve(null);
    });

    if (loadedCutout) {
      cutoutCache.set(cacheKey, loadedCutout);
      return loadedCutout;
    }
  }

  return new Promise((resolve) => {
    const img = new Image();
    // Only set crossOrigin if absolute external URL
    if (imageUrl && (imageUrl.startsWith('http://') || imageUrl.startsWith('https://'))) {
      img.crossOrigin = 'anonymous';
    }
    img.src = imageUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const origW = img.naturalWidth || img.width || 400;
        const origH = img.naturalHeight || img.height || 400;

        // Process at high resolution (max 640px) for speed and crisp garment detail
        const maxDim = 640;
        const scale = Math.min(1, maxDim / Math.max(origW, origH));
        const w = Math.round(origW * scale);
        const h = Math.round(origH * scale);

        canvas.width = w;
        canvas.height = h;

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        const totalPixels = w * h;

        // Mask: 0 = unclassified, 1 = background (transparent), 2 = garment (keep)
        const mask = new Uint8Array(totalPixels);

        // 1. Gather Border Palette Statistics
        // Sample all 4 edges to detect background floor / surface characteristics
        let sumR = 0, sumG = 0, sumB = 0, count = 0;
        const borderStep = Math.max(1, Math.floor(w / 40));

        const sampleBorder = (idx) => {
          sumR += data[idx * 4];
          sumG += data[idx * 4 + 1];
          sumB += data[idx * 4 + 2];
          count++;
        };

        for (let x = 0; x < w; x += borderStep) {
          sampleBorder(x); // top
          sampleBorder((h - 1) * w + x); // bottom
        }
        for (let y = 0; y < h; y += borderStep) {
          sampleBorder(y * w); // left
          sampleBorder(y * w + (w - 1)); // right
        }

        const avgR = count > 0 ? sumR / count : 160;
        const avgG = count > 0 ? sumG / count : 140;
        const avgB = count > 0 ? sumB / count : 120;

        // Helper: Check if a pixel matches common backdrop types
        // (Wood floors, neutral concrete, studio white/grey floors)
        const isBackdropColor = (r, g, b) => {
          // Color distance to border sample average
          const distToAvg = Math.hypot(r - avgR, g - avgG, b - avgB);
          if (distToAvg < 58) return true;

          // Studio warm wood plank floor (warm tan, golden oak, brownish grain)
          const isWarmWood = (r > 90 && g > 60 && b > 30 && r > g && g > b && (r - b) > 18 && (r - g) < 70);
          if (isWarmWood && distToAvg < 95) return true;

          // Studio White / Light Gray cyclorama
          const isStudioLight = (r > 195 && g > 195 && b > 195 && Math.abs(r - g) < 22 && Math.abs(g - b) < 22);
          if (isStudioLight) return true;

          // Concrete / Dark Studio floor
          const isNeutralFloor = (Math.abs(r - g) < 14 && Math.abs(g - b) < 14 && Math.abs(r - b) < 18);
          if (isNeutralFloor && distToAvg < 75) return true;

          return false;
        };

        // 2. Multi-Source Flood Fill (BFS) from Perimeter
        // Queue for BFS traversal
        const queue = new Int32Array(totalPixels);
        let qHead = 0;
        let qTail = 0;

        // Push border pixels that match background
        const pushBorder = (x, y) => {
          const idx = y * w + x;
          const p = idx * 4;
          if (mask[idx] === 0 && isBackdropColor(data[p], data[p + 1], data[p + 2])) {
            mask[idx] = 1; // background
            queue[qTail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          pushBorder(x, 0);
          pushBorder(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          pushBorder(0, y);
          pushBorder(w - 1, y);
        }

        // BFS expansion: Walk through background surface, stopping at strong contrast garment seams
        const maxStepDiff = 32; // Local gradient tolerance across wood planks/tiles
        while (qHead < qTail) {
          const curr = queue[qHead++];
          const cx = curr % w;
          const cy = Math.floor(curr / w);
          const cp = curr * 4;
          const cr = data[cp];
          const cg = data[cp + 1];
          const cb = data[cp + 2];

          // 4-neighborhood
          const neighbors = [
            cx > 0 ? curr - 1 : -1,
            cx < w - 1 ? curr + 1 : -1,
            cy > 0 ? curr - w : -1,
            cy < h - 1 ? curr + w : -1
          ];

          for (let n = 0; n < 4; n++) {
            const nIdx = neighbors[n];
            if (nIdx !== -1 && mask[nIdx] === 0) {
              const np = nIdx * 4;
              const nr = data[np];
              const ng = data[np + 1];
              const nb = data[np + 2];

              // Local gradient distance between neighbor and current pixel
              const localDiff = Math.hypot(nr - cr, ng - cg, nb - cb);

              if (localDiff < maxStepDiff && isBackdropColor(nr, ng, nb)) {
                mask[nIdx] = 1; // background
                queue[qTail++] = nIdx;
              }
            }
          }
        }

        // 3. Margin Sweep: Any pixel in the outer 8% perimeter matching backdrop is cleared
        const marginX = Math.floor(w * 0.08);
        const marginY = Math.floor(h * 0.08);
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            if (x < marginX || x > w - marginX || y < marginY || y > h - marginY) {
              const idx = y * w + x;
              const p = idx * 4;
              if (isBackdropColor(data[p], data[p + 1], data[p + 2])) {
                mask[idx] = 1;
              }
            }
          }
        }

        // 4. Edge Feathering & Alpha Mask Assignment
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            const p = idx * 4;

            if (mask[idx] === 1) {
              // Background -> 100% transparent
              data[p + 3] = 0;
            } else {
              // Check if pixel is on the perimeter edge of garment for anti-aliasing
              let bgNeighborCount = 0;
              if (x > 0 && mask[idx - 1] === 1) bgNeighborCount++;
              if (x < w - 1 && mask[idx + 1] === 1) bgNeighborCount++;
              if (y > 0 && mask[idx - w] === 1) bgNeighborCount++;
              if (y < h - 1 && mask[idx + w] === 1) bgNeighborCount++;

              if (bgNeighborCount > 0) {
                // Smooth feather edge
                data[p + 3] = Math.round(255 * (1 - (bgNeighborCount * 0.22)));
              } else {
                // Solid garment
                data[p + 3] = 255;
              }
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        cutoutCache.set(imageUrl, canvas);
        resolve(canvas);
      } catch (err) {
        // Fallback to raw image element if canvas is tainted or restricted
        cutoutCache.set(imageUrl, img);
        resolve(img);
      }
    };

    img.onerror = () => {
      resolve(null);
    };
  });
}

/**
 * Pre-warm cutouts for all products in catalogue
 */
export function preloadProductCutouts(products) {
  if (!products || !Array.isArray(products)) return;
  products.forEach(p => {
    const bestImg = getBestTryOnImage(p);
    if (bestImg) getGarmentCutout(bestImg, p.slug);
    if (p.image) getGarmentCutout(p.image, p.slug);
  });
}

/**
 * Returns the best, cleanest garment flatlay image for AR Try-On
 * @param {object} product
 * @returns {string}
 */
export function getBestTryOnImage(product) {
  if (!product) return null;
  if (product.tryOnImage) return product.tryOnImage;
  const allImages = [product.image, product.secondaryImage, ...(product.images || [])].filter(Boolean);
  
  // 1. Prioritize isolated flatlay images
  const flatlay = allImages.find(img => img.toLowerCase().includes('flatlay'));
  if (flatlay) return flatlay;
  
  // 2. Prioritize primary flatlay shots
  const primary = allImages.find(img => img.toLowerCase().includes('primary'));
  if (primary) return primary;
  
  return allImages[0] || null;
}

