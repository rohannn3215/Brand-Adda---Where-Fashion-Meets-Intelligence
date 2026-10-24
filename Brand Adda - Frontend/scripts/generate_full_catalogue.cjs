const fs = require('fs');
const path = require('path');

const PRODUCTS = [
  // ==========================================
  // 👕 1. T-SHIRTS CATEGORY (20 Items: p1 - p20)
  // ==========================================
  {
    id: "p1", _id: "p1",
    name: "Japanese Typo Oversized Tee",
    slug: "japanese-typo-oversized-tee",
    category: "T-Shirts",
    price: 799, originalPrice: 1499, rating: 4.8, reviewsCount: 42,
    badge: "Bestseller Drop", discount: "46% OFF",
    image: "/images/shirt_1_primary_1788269664711.png",
    secondaryImage: "/images/shirt_1_secondary_1788269686561.png",
    images: ["/images/shirt_1_primary_1788269664711.png", "/images/shirt_1_secondary_1788269686561.png"],
    colors: [
      { name: "Beige Sand", hex: "#E3D5CA" },
      { name: "Obsidian Black", hex: "#111111" },
      { name: "Sage Green", hex: "#778873" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Oversized Drop Shoulder",
    description: "Heavyweight 240 GSM combed cotton featuring custom Japanese kanji streetwear typography.",
    stockCount: 45, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p2", _id: "p2",
    name: "Vintage Charcoal Acid Wash Heavy Tee",
    slug: "vintage-charcoal-acid-wash-heavy-tee",
    category: "T-Shirts",
    price: 899, originalPrice: 1599, rating: 4.9, reviewsCount: 38,
    badge: "Acid Wash", discount: "44% OFF",
    image: "/images/shirt_2_primary_1788269705283.png",
    secondaryImage: "/images/shirt_2_secondary_1788269723492.png",
    images: ["/images/shirt_2_primary_1788269705283.png", "/images/shirt_2_secondary_1788269723492.png"],
    colors: [
      { name: "Acid Charcoal", hex: "#333333" },
      { name: "Faded Olive", hex: "#556B2F" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Boxy Street Fit",
    description: "Custom garment dyed vintage acid wash tee with reinforced collar and relaxed silhouette.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p3", _id: "p3",
    name: "Anime Cipher Heavyweight Oversized Tee",
    slug: "anime-cipher-heavyweight-oversized-tee",
    category: "T-Shirts",
    price: 849, originalPrice: 1499, rating: 4.7, reviewsCount: 29,
    badge: "Limited Drop", discount: "43% OFF",
    image: "/images/fest_black_tee.jpg",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: ["/images/fest_black_tee.jpg", "/images/shirt_1_primary_1788269664711.png"],
    colors: [
      { name: "Onyx Black", hex: "#0A0A0A" },
      { name: "Crimson Red", hex: "#881337" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Loose Boxy Fit",
    description: "Heavy 260 GSM single jersey cotton with anime cyber graphic rear print.",
    stockCount: 25, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p4", _id: "p4",
    name: "Tokyo Cyberpunk Graphic Drop Tee",
    slug: "tokyo-cyberpunk-graphic-drop-tee",
    category: "T-Shirts",
    price: 799, originalPrice: 1399, rating: 4.8, reviewsCount: 31,
    badge: "Streetwear Icon", discount: "42% OFF",
    image: "/images/shirt_2_secondary_1788269723492.png",
    secondaryImage: "/images/shirt_2_primary_1788269705283.png",
    images: ["/images/shirt_2_secondary_1788269723492.png", "/images/shirt_2_primary_1788269705283.png"],
    colors: [
      { name: "Cyber Grey", hex: "#4A4A4A" },
      { name: "Neon Cyber White", hex: "#F3F4F6" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Street Drop",
    description: "High-density puff ink front and back futuristic neon graphics on 240 GSM organic cotton.",
    stockCount: 50, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p5", _id: "p5",
    name: "Raw Chalk Japanese Drop Shoulder Tee",
    slug: "raw-chalk-japanese-drop-shoulder-tee",
    category: "T-Shirts",
    price: 899, originalPrice: 1599, rating: 4.9, reviewsCount: 22,
    badge: "Minimalist Drop", discount: "44% OFF",
    image: "/images/shirt_1_secondary_1788269686561.png",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: ["/images/shirt_1_secondary_1788269686561.png", "/images/shirt_1_primary_1788269664711.png"],
    colors: [
      { name: "Chalk Ecru", hex: "#F5F5DC" },
      { name: "Muted Olive", hex: "#5C6B50" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Drop Shoulder",
    description: "Minimalist Japanese typography chest hit with wide ribbed crew neck collar and drop sleeves.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p6", _id: "p6",
    name: "Urban Paradox Studio White Minimalist Tee",
    slug: "urban-paradox-studio-white-tee",
    category: "T-Shirts",
    price: 749, originalPrice: 1299, rating: 4.6, reviewsCount: 19,
    badge: "Core Essential", discount: "42% OFF",
    image: "/images/tee_urban_paradox.jpg",
    secondaryImage: "/images/shirt_1_secondary_1788269686561.png",
    images: ["/images/tee_urban_paradox.jpg", "/images/shirt_1_secondary_1788269686561.png"],
    colors: [
      { name: "Studio Pure White", hex: "#FFFFFF" },
      { name: "Pitch Black", hex: "#000000" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Relaxed Everyday Fit",
    description: "Ultra-clean heavyweight blank tee with micro-typography branding at the back neckline.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p7", _id: "p7",
    name: "Street Matrix Heavy Cotton Graphic Tee",
    slug: "street-matrix-heavy-cotton-graphic-tee",
    category: "T-Shirts",
    price: 849, originalPrice: 1499, rating: 4.8, reviewsCount: 27,
    badge: "Trending Drop", discount: "43% OFF",
    image: "/images/fest_black_tee.jpg",
    secondaryImage: "/images/shirt_2_primary_1788269705283.png",
    images: ["/images/fest_black_tee.jpg", "/images/shirt_2_primary_1788269705283.png"],
    colors: [
      { name: "Matte Black", hex: "#1A1A1A" },
      { name: "Forest Camo", hex: "#2E473B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Street Fit",
    description: "250 GSM French Terry cotton tee engineered for extreme durability and effortless drape.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p8", _id: "p8",
    name: "Midnight Phantom Vintage Wash Boxy Tee",
    slug: "midnight-phantom-vintage-wash-boxy-tee",
    category: "T-Shirts",
    price: 929, originalPrice: 1699, rating: 4.9, reviewsCount: 33,
    badge: "Hand Bleached", discount: "45% OFF",
    image: "/images/shirt_2_primary_1788269705283.png",
    secondaryImage: "/images/fest_black_tee.jpg",
    images: ["/images/shirt_2_primary_1788269705283.png", "/images/fest_black_tee.jpg"],
    colors: [
      { name: "Mineral Charcoal", hex: "#262626" },
      { name: "Steel Grey", hex: "#4B5563" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Boxy Vintage Silhouette",
    description: "Distressed enzyme-washed organic jersey cotton with reinforced double stitching.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p9", _id: "p9",
    name: "Neo Tokyo Kanji Streetwear Drop Tee",
    slug: "neo-tokyo-kanji-streetwear-drop-tee",
    category: "T-Shirts",
    price: 799, originalPrice: 1449, rating: 4.7, reviewsCount: 26,
    badge: "Street Graphic", discount: "45% OFF",
    image: "/images/shirt_1_primary_1788269664711.png",
    secondaryImage: "/images/shirt_2_secondary_1788269723492.png",
    images: ["/images/shirt_1_primary_1788269664711.png", "/images/shirt_2_secondary_1788269723492.png"],
    colors: [
      { name: "Khaki Sand", hex: "#C2B280" },
      { name: "Slate Navy", hex: "#1E293B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Street Drop",
    description: "Screen printed bold cyber-Kanji calligraphy with high breathability weave.",
    stockCount: 42, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p10", _id: "p10",
    name: "Distressed Mineral Wash Skate Tee",
    slug: "distressed-mineral-wash-skate-tee",
    category: "T-Shirts",
    price: 879, originalPrice: 1549, rating: 4.8, reviewsCount: 35,
    badge: "Skate Series", discount: "43% OFF",
    image: "/images/shirt_2_secondary_1788269723492.png",
    secondaryImage: "/images/shirt_2_primary_1788269705283.png",
    images: ["/images/shirt_2_secondary_1788269723492.png", "/images/shirt_2_primary_1788269705283.png"],
    colors: [
      { name: "Washed Slate", hex: "#374151" },
      { name: "Rusty Bronze", hex: "#7C2D12" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Skate Cut",
    description: "Heavy 240 GSM combed cotton with hand-treated distressed wash.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p11", _id: "p11",
    name: "Cybernetics Core Heavyweight Drop Tee",
    slug: "cybernetics-core-heavyweight-drop-tee",
    category: "T-Shirts",
    price: 899, originalPrice: 1599, rating: 4.8, reviewsCount: 31,
    badge: "Futuristic", discount: "44% OFF",
    image: "/images/fest_black_tee.jpg",
    secondaryImage: "/images/shirt_1_secondary_1788269686561.png",
    images: ["/images/fest_black_tee.jpg", "/images/shirt_1_secondary_1788269686561.png"],
    colors: [
      { name: "Obsidian", hex: "#0F172A" },
      { name: "Glacier White", hex: "#F8FAFC" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Oversized Street Drop",
    description: "Cybernetic wireframe back typography print with premium ribbed crew neckline.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p12", _id: "p12",
    name: "Desert Sand Mirage Oversized Tee",
    slug: "desert-sand-mirage-oversized-tee",
    category: "T-Shirts",
    price: 799, originalPrice: 1399, rating: 4.7, reviewsCount: 24,
    badge: "Summer Drop", discount: "43% OFF",
    image: "/images/shirt_1_primary_1788269664711.png",
    secondaryImage: "/images/tee_urban_paradox.jpg",
    images: ["/images/shirt_1_primary_1788269664711.png", "/images/tee_urban_paradox.jpg"],
    colors: [
      { name: "Desert Dune", hex: "#D4B996" },
      { name: "Clay Brown", hex: "#854D0E" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Boxy Fit",
    description: "Breathable open-end yarn heavy cotton tee tailored for hot summer streetwear.",
    stockCount: 45, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p13", _id: "p13",
    name: "Obsidian Acid Wash Street Silhouette Tee",
    slug: "obsidian-acid-wash-street-silhouette-tee",
    category: "T-Shirts",
    price: 949, originalPrice: 1699, rating: 4.9, reviewsCount: 40,
    badge: "Bestseller Drop", discount: "44% OFF",
    image: "/images/shirt_2_primary_1788269705283.png",
    secondaryImage: "/images/shirt_2_secondary_1788269723492.png",
    images: ["/images/shirt_2_primary_1788269705283.png", "/images/shirt_2_secondary_1788269723492.png"],
    colors: [
      { name: "Charcoal Obsidian", hex: "#1F2937" },
      { name: "Deep Indigo Wash", hex: "#1E1B4B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Oversized Street Drop",
    description: "Intense enzyme wash creates a 90s vintage grunge patina across premium 260 GSM fabric.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p14", _id: "p14",
    name: "Retro Sunset Nostalgia Heavyweight Tee",
    slug: "retro-sunset-nostalgia-heavyweight-tee",
    category: "T-Shirts",
    price: 829, originalPrice: 1499, rating: 4.6, reviewsCount: 19,
    badge: "Retro Vibes", discount: "45% OFF",
    image: "/images/tee_urban_paradox.jpg",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: ["/images/tee_urban_paradox.jpg", "/images/shirt_1_primary_1788269664711.png"],
    colors: [
      { name: "Sunset Cream", hex: "#FFFBEB" },
      { name: "Vintage Peach", hex: "#FED7AA" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Boxy Fit",
    description: "Warm gradient rear artwork inspired by 80s California skate culture.",
    stockCount: 27, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p15", _id: "p15",
    name: "Osaka Drift Graphic Boxy Cotton Tee",
    slug: "osaka-drift-graphic-boxy-cotton-tee",
    category: "T-Shirts",
    price: 899, originalPrice: 1599, rating: 4.8, reviewsCount: 34,
    badge: "Speed Series", discount: "44% OFF",
    image: "/images/shirt_2_secondary_1788269723492.png",
    secondaryImage: "/images/fest_black_tee.jpg",
    images: ["/images/shirt_2_secondary_1788269723492.png", "/images/fest_black_tee.jpg"],
    colors: [
      { name: "Racing Charcoal", hex: "#111827" },
      { name: "Asphalt Grey", hex: "#475569" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Boxy Skate Cut",
    description: "Motorsport typography on heavy combed single jersey cotton.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p16", _id: "p16",
    name: "Minimalist Monogram Drop Shoulder Tee",
    slug: "minimalist-monogram-drop-shoulder-tee",
    category: "T-Shirts",
    price: 769, originalPrice: 1399, rating: 4.7, reviewsCount: 28,
    badge: "Minimal Luxe", discount: "45% OFF",
    image: "/images/shirt_1_secondary_1788269686561.png",
    secondaryImage: "/images/tee_urban_paradox.jpg",
    images: ["/images/shirt_1_secondary_1788269686561.png", "/images/tee_urban_paradox.jpg"],
    colors: [
      { name: "Off-White Chalk", hex: "#F3F4F6" },
      { name: "Pitch Black", hex: "#000000" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Drop Shoulder",
    description: "High-density embossed silicone brand insignia on luxury modal cotton blend.",
    stockCount: 44, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p17", _id: "p17",
    name: "Raw Edge Grunge Pigment Dyed Tee",
    slug: "raw-edge-grunge-pigment-dyed-tee",
    category: "T-Shirts",
    price: 899, originalPrice: 1599, rating: 4.9, reviewsCount: 37,
    badge: "Grunge Drop", discount: "44% OFF",
    image: "/images/shirt_2_primary_1788269705283.png",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: ["/images/shirt_2_primary_1788269705283.png", "/images/shirt_1_primary_1788269664711.png"],
    colors: [
      { name: "Washed Bronze", hex: "#451A03" },
      { name: "Charcoal Dust", hex: "#262626" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Raw Boxy Fit",
    description: "Raw hem and collar distress styling with individual pigment dye saturation.",
    stockCount: 20, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p18", _id: "p18",
    name: "Glitch Matrix Cyber Oversized Tee",
    slug: "glitch-matrix-cyber-oversized-tee",
    category: "T-Shirts",
    price: 849, originalPrice: 1499, rating: 4.7, reviewsCount: 23,
    badge: "Cyberpunk", discount: "43% OFF",
    image: "/images/fest_black_tee.jpg",
    secondaryImage: "/images/shirt_2_secondary_1788269723492.png",
    images: ["/images/fest_black_tee.jpg", "/images/shirt_2_secondary_1788269723492.png"],
    colors: [
      { name: "Matrix Black", hex: "#0A0A0A" },
      { name: "Electric Purple", hex: "#581C87" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Oversized Street Drop",
    description: "Reflective chromatic print that shifts color under flash photography.",
    stockCount: 31, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p19", _id: "p19",
    name: "Heritage Typography Heavyweight Boxy Tee",
    slug: "heritage-typography-heavyweight-boxy-tee",
    category: "T-Shirts",
    price: 799, originalPrice: 1449, rating: 4.8, reviewsCount: 26,
    badge: "Core Drop", discount: "45% OFF",
    image: "/images/shirt_1_primary_1788269664711.png",
    secondaryImage: "/images/tee_urban_paradox.jpg",
    images: ["/images/shirt_1_primary_1788269664711.png", "/images/tee_urban_paradox.jpg"],
    colors: [
      { name: "Warm Cream", hex: "#FEF3C7" },
      { name: "Coffee Brown", hex: "#3E2723" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Street Fit",
    description: "Classic typography celebrating Brand Adda's College Road Nashik flagship roots.",
    stockCount: 42, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    id: "p20", _id: "p20",
    name: "Cobalt Blue Street Culture Heavy Tee",
    slug: "cobalt-blue-street-culture-heavy-tee",
    category: "T-Shirts",
    price: 849, originalPrice: 1499, rating: 4.8, reviewsCount: 30,
    badge: "Vibrant Drop", discount: "43% OFF",
    image: "/images/shirt_2_secondary_1788269723492.png",
    secondaryImage: "/images/shirt_1_secondary_1788269686561.png",
    images: ["/images/shirt_2_secondary_1788269723492.png", "/images/shirt_1_secondary_1788269686561.png"],
    colors: [
      { name: "Royal Cobalt", hex: "#1D4ED8" },
      { name: "Jet Black", hex: "#111111" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Oversized Street Drop",
    description: "Deep reactive dyed cobalt blue 250 GSM heavy jersey with smooth hand feel.",
    stockCount: 39, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },

  // ==========================================
  // 👔 2. SHIRTS CATEGORY (20 Items: p21 - p40)
  // ==========================================
  {
    id: "p21", _id: "p21",
    name: "Cuban Collar Olive Linen Resort Shirt",
    slug: "cuban-collar-olive-linen-resort-shirt",
    category: "Shirts",
    price: 1199, originalPrice: 1999, rating: 4.9, reviewsCount: 56,
    badge: "Trending Resort", discount: "40% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: ["/images/shirt_3_primary_1788269743274.png", "/images/shirt_3_secondary_1788269762352.png"],
    colors: [
      { name: "Olive Moss", hex: "#556B2F" },
      { name: "Sand Ecru", hex: "#C2B280" },
      { name: "Terracotta", hex: "#E07A5F" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Relaxed Resort",
    description: "100% pure European flax linen woven with a breezy slub texture and relaxed Cuban open collar.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p22", _id: "p22",
    name: "Pastel Gingham Cotton Check Shirt",
    slug: "pastel-gingham-cotton-check-shirt",
    category: "Shirts",
    price: 899, originalPrice: 1699, rating: 4.9, reviewsCount: 45,
    badge: "Nashik Store Exclusive", discount: "47% OFF",
    image: "/images/shirt_4_primary_1788269780765.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: ["/images/shirt_4_primary_1788269780765.png", "/images/shirt_4_secondary_1788269800013.png"],
    colors: [
      { name: "Powder Blue", hex: "#7DD3FC" },
      { name: "Blush Pink", hex: "#F472B6" },
      { name: "Sage Mint", hex: "#86EFAC" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Modern Regular Fit",
    description: "Ultra-breathable 60s count compact yarn gingham check shirt tailored with mother-of-pearl buttons.",
    stockCount: 42, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p23", _id: "p23",
    name: "Monochrome Shadow Stripe Oxford Shirt",
    slug: "monochrome-shadow-stripe-oxford-shirt",
    category: "Shirts",
    price: 1099, originalPrice: 1899, rating: 4.8, reviewsCount: 34,
    badge: "Smart Casual", discount: "42% OFF",
    image: "/images/solid_shirts_stack.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: ["/images/solid_shirts_stack.png", "/images/shirt_3_secondary_1788269762352.png"],
    colors: [
      { name: "Slate Stripe", hex: "#334155" },
      { name: "Classic White", hex: "#FFFFFF" }
    ],
    sizes: ["M", "L", "XL"],
    fit: "Relaxed Fit",
    description: "Subtle woven shadow stripes on heavyweight Oxford basketweave cotton with button-down collar.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p24", _id: "p24",
    name: "Vintage Madras Plaid Flannel Shirt",
    slug: "vintage-madras-plaid-flannel-shirt",
    category: "Shirts",
    price: 949, originalPrice: 1699, rating: 4.9, reviewsCount: 48,
    badge: "Flannel Classic", discount: "44% OFF",
    image: "/images/madras_plaid_shirts.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: ["/images/madras_plaid_shirts.png", "/images/shirt_4_secondary_1788269800013.png"],
    colors: [
      { name: "Sunset Madras", hex: "#FB923C" },
      { name: "Forest Plaid", hex: "#166534" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular Overshirt Fit",
    description: "Brushed twill flannel cotton featuring authentic multi-color vintage Madras checks.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p25", _id: "p25",
    name: "Classic Solid Oxford Cotton Shirt",
    slug: "classic-solid-oxford-cotton-shirt",
    category: "Shirts",
    price: 999, originalPrice: 1799, rating: 4.8, reviewsCount: 52,
    badge: "Wardrobe Anchor", discount: "44% OFF",
    image: "/images/shirt_3_secondary_1788269762352.png",
    secondaryImage: "/images/solid_shirts_stack.png",
    images: ["/images/shirt_3_secondary_1788269762352.png", "/images/solid_shirts_stack.png"],
    colors: [
      { name: "Navy Blue", hex: "#1E3A8A" },
      { name: "Chalk White", hex: "#F8FAFC" },
      { name: "Olive Khaki", hex: "#656D4A" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Tailored Smart Fit",
    description: "Premium pinpoint Oxford weave with subtle luster, ideal for smart styling under jackets.",
    stockCount: 48, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p26", _id: "p26",
    name: "Retro Boxy Camp Collar Bowling Shirt",
    slug: "retro-boxy-camp-collar-bowling-shirt",
    category: "Shirts",
    price: 1149, originalPrice: 1999, rating: 4.7, reviewsCount: 39,
    badge: "Retro Drop", discount: "43% OFF",
    image: "/images/shirt_4_secondary_1788269800013.png",
    secondaryImage: "/images/shirt_4_primary_1788269780765.png",
    images: ["/images/shirt_4_secondary_1788269800013.png", "/images/shirt_4_primary_1788269780765.png"],
    colors: [
      { name: "Lemon Cream", hex: "#FEF08A" },
      { name: "Mint Pistachio", hex: "#A7F3D0" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Camp Fit",
    description: "Vintage 50s bowling-inspired silhouette with open camp collar and contrast piping.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p27", _id: "p27",
    name: "Royal Blue Textured Linen Vacation Shirt",
    slug: "royal-blue-textured-linen-vacation-shirt",
    category: "Shirts",
    price: 1249, originalPrice: 2099, rating: 4.9, reviewsCount: 41,
    badge: "Resort Elite", discount: "40% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: ["/images/shirt_3_primary_1788269743274.png", "/images/shirt_3_secondary_1788269762352.png"],
    colors: [
      { name: "Aegean Royal Blue", hex: "#2563EB" },
      { name: "Ivory Linen", hex: "#FAF8F5" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Vacation Fit",
    description: "Breathable textured pure linen shirt crafted for coastal breeze and high summer.",
    stockCount: 32, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p28", _id: "p28",
    name: "Sage Green Boxy Cotton Poplin Shirt",
    slug: "sage-green-boxy-cotton-poplin-shirt",
    category: "Shirts",
    price: 999, originalPrice: 1799, rating: 4.8, reviewsCount: 33,
    badge: "Clean Tailored", discount: "44% OFF",
    image: "/images/shirt_3_secondary_1788269762352.png",
    secondaryImage: "/images/solid_shirts_stack.png",
    images: ["/images/shirt_3_secondary_1788269762352.png", "/images/solid_shirts_stack.png"],
    colors: [
      { name: "Sage Mist", hex: "#9CA3AF" },
      { name: "Forest Olive", hex: "#3F6212" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Modern Fit",
    description: "High-density combed poplin with silky touch and crisp structured collar.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p29", _id: "p29",
    name: "Terracotta Washed Heavy Linen Overshirt",
    slug: "terracotta-washed-heavy-linen-overshirt",
    category: "Shirts",
    price: 1399, originalPrice: 2299, rating: 4.9, reviewsCount: 47,
    badge: "Heavy Linen", discount: "39% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: ["/images/shirt_3_primary_1788269743274.png", "/images/shirt_4_secondary_1788269800013.png"],
    colors: [
      { name: "Terracotta Earth", hex: "#C2410C" },
      { name: "Sand Khaki", hex: "#D97706" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Relaxed Layering Overshirt",
    description: "Substantial 280 GSM heavy French linen overshirt with twin chest utility pockets.",
    stockCount: 26, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p30", _id: "p30",
    name: "Indigo Chambray Casual Button-Down Shirt",
    slug: "indigo-chambray-casual-button-down-shirt",
    category: "Shirts",
    price: 949, originalPrice: 1699, rating: 4.8, reviewsCount: 38,
    badge: "Heritage Weave", discount: "44% OFF",
    image: "/images/solid_shirts_stack.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: ["/images/solid_shirts_stack.png", "/images/shirt_3_secondary_1788269762352.png"],
    colors: [
      { name: "Washed Indigo", hex: "#3B82F6" },
      { name: "Deep Navy Chambray", hex: "#1D4ED8" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular Fit",
    description: "Authentic ring-spun cotton chambray with white contrast selvedge stitch accents.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p31", _id: "p31",
    name: "Forest Green Corduroy Overshirt",
    slug: "forest-green-corduroy-overshirt",
    category: "Shirts",
    price: 1349, originalPrice: 2299, rating: 4.9, reviewsCount: 42,
    badge: "Winter Warmth", discount: "41% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_4_primary_1788269780765.png",
    images: ["/images/shirt_3_primary_1788269743274.png", "/images/shirt_4_primary_1788269780765.png"],
    colors: [
      { name: "Pine Forest Green", hex: "#14532D" },
      { name: "Espresso Brown", hex: "#3E2723" }
    ],
    sizes: ["M", "L", "XL", "XXL"],
    fit: "Overshirt Regular Fit",
    description: "12-wale ribbed heavy cotton corduroy shirt with horn buttons and brushed interior.",
    stockCount: 25, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p32", _id: "p32",
    name: "Off-White Resort Open Knit Crochet Shirt",
    slug: "off-white-resort-open-knit-crochet-shirt",
    category: "Shirts",
    price: 1399, originalPrice: 2399, rating: 4.8, reviewsCount: 30,
    badge: "Luxury Knit", discount: "42% OFF",
    image: "/images/shirt_4_secondary_1788269800013.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: ["/images/shirt_4_secondary_1788269800013.png", "/images/shirt_3_secondary_1788269762352.png"],
    colors: [
      { name: "Natural Ecru", hex: "#FEF3C7" },
      { name: "Midnight Onyx", hex: "#0F172A" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Boxy Silhouette",
    description: "Geometric open-stitch crochet weave for breezy comfort and European resort aesthetic.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p33", _id: "p33",
    name: "Navy Micro Houndstooth Casual Shirt",
    slug: "navy-micro-houndstooth-casual-shirt",
    category: "Shirts",
    price: 999, originalPrice: 1749, rating: 4.7, reviewsCount: 35,
    badge: "Smart Classic", discount: "43% OFF",
    image: "/images/solid_shirts_stack.png",
    secondaryImage: "/images/madras_plaid_shirts.png",
    images: ["/images/solid_shirts_stack.png", "/images/madras_plaid_shirts.png"],
    colors: [
      { name: "Navy & White", hex: "#1E293B" },
      { name: "Grey & Charcoal", hex: "#475569" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular Tailored",
    description: "Intricately woven micro houndstooth pattern on fine-spun breathable combed cotton.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p34", _id: "p34",
    name: "Sunset Gradient Camp Collar Silk Blend Shirt",
    slug: "sunset-gradient-camp-collar-silk-blend-shirt",
    category: "Shirts",
    price: 1299, originalPrice: 2199, rating: 4.8, reviewsCount: 28,
    badge: "Designer Silk", discount: "41% OFF",
    image: "/images/shirt_4_primary_1788269780765.png",
    secondaryImage: "/images/shirt_3_primary_1788269743274.png",
    images: ["/images/shirt_4_primary_1788269780765.png", "/images/shirt_3_primary_1788269743274.png"],
    colors: [
      { name: "Golden Sunset", hex: "#F59E0B" },
      { name: "Coral Blush", hex: "#FB7185" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Camp Fit",
    description: "Flowy rayon-silk blend shirt with subtle ombre gradient print and mother-of-pearl buttons.",
    stockCount: 27, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p35", _id: "p35",
    name: "Charcoal Brushed Cotton Buffalo Check Shirt",
    slug: "charcoal-brushed-cotton-buffalo-check-shirt",
    category: "Shirts",
    price: 999, originalPrice: 1799, rating: 4.9, reviewsCount: 46,
    badge: "Heavy Flannel", discount: "44% OFF",
    image: "/images/madras_plaid_shirts.png",
    secondaryImage: "/images/solid_shirts_stack.png",
    images: ["/images/madras_plaid_shirts.png", "/images/solid_shirts_stack.png"],
    colors: [
      { name: "Charcoal & Black", hex: "#18181B" },
      { name: "Red & Black Buffalo", hex: "#991B1B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Relaxed Overshirt",
    description: "Double-brushed heavy twill flannel shirt with dual chest pockets and buttoned cuffs.",
    stockCount: 34, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p36", _id: "p36",
    name: "French Cuff Luxury Oxford Dress Shirt",
    slug: "french-cuff-luxury-oxford-dress-shirt",
    category: "Shirts",
    price: 1199, originalPrice: 1999, rating: 4.8, reviewsCount: 29,
    badge: "Formal Luxe", discount: "40% OFF",
    image: "/images/shirt_3_secondary_1788269762352.png",
    secondaryImage: "/images/solid_shirts_stack.png",
    images: ["/images/shirt_3_secondary_1788269762352.png", "/images/solid_shirts_stack.png"],
    colors: [
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Ice Blue", hex: "#E0F2FE" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Slim Tailored Fit",
    description: "100% two-ply Egyptian cotton fabric with spread collar and premium double french cuffs.",
    stockCount: 31, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p37", _id: "p37",
    name: "Sand Beige Breathable Linen Blend Shirt",
    slug: "sand-beige-breathable-linen-blend-shirt",
    category: "Shirts",
    price: 1049, originalPrice: 1799, rating: 4.7, reviewsCount: 32,
    badge: "Summer Essential", discount: "42% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: ["/images/shirt_3_primary_1788269743274.png", "/images/shirt_4_secondary_1788269800013.png"],
    colors: [
      { name: "Sand Khaki", hex: "#E2D4B7" },
      { name: "Warm Olive", hex: "#808000" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Regular",
    description: "Linen-cotton blend offering high airflow, minimal wrinkling, and effortless drape.",
    stockCount: 42, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p38", _id: "p38",
    name: "Utility Dual Flap Pocket Workwear Shirt",
    slug: "utility-dual-flap-pocket-workwear-shirt",
    category: "Shirts",
    price: 1149, originalPrice: 1949, rating: 4.8, reviewsCount: 36,
    badge: "Utility Style", discount: "41% OFF",
    image: "/images/solid_shirts_stack.png",
    secondaryImage: "/images/shirt_3_primary_1788269743274.png",
    images: ["/images/solid_shirts_stack.png", "/images/shirt_3_primary_1788269743274.png"],
    colors: [
      { name: "Navy Tactical", hex: "#1E3A8A" },
      { name: "Olive Surplus", hex: "#3F6212" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Workwear Regular Fit",
    description: "Sturdy cotton twill overshirt with twin gusseted flap pockets and reinforced elbow patches.",
    stockCount: 29, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p39", _id: "p39",
    name: "Dusty Rose Minimalist Poplin Shirt",
    slug: "dusty-rose-minimalist-poplin-shirt",
    category: "Shirts",
    price: 949, originalPrice: 1699, rating: 4.8, reviewsCount: 25,
    badge: "Pastel Chic", discount: "44% OFF",
    image: "/images/shirt_4_primary_1788269780765.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: ["/images/shirt_4_primary_1788269780765.png", "/images/shirt_4_secondary_1788269800013.png"],
    colors: [
      { name: "Dusty Rose Pink", hex: "#FDA4AF" },
      { name: "Pearl Cream", hex: "#FDF2F8" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Clean Boxy Fit",
    description: "Smooth 80s combed cotton poplin in a muted contemporary dusty pastel palette.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p40", _id: "p40",
    name: "Midnight Black Silk Finish Resort Shirt",
    slug: "midnight-black-silk-finish-resort-shirt",
    category: "Shirts",
    price: 1299, originalPrice: 2199, rating: 4.9, reviewsCount: 51,
    badge: "Evening Elite", discount: "41% OFF",
    image: "/images/shirt_3_secondary_1788269762352.png",
    secondaryImage: "/images/shirt_3_primary_1788269743274.png",
    images: ["/images/shirt_3_secondary_1788269762352.png", "/images/shirt_3_primary_1788269743274.png"],
    colors: [
      { name: "Jet Obsidian", hex: "#0A0A0A" },
      { name: "Deep Charcoal", hex: "#262626" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Fluid Relaxed Fit",
    description: "Silky matte lyocell fabric that drapes effortlessly for night outs and club wear.",
    stockCount: 37, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },

  // ==========================================
  // 👖 3. JEANS CATEGORY (20 Items: p41 - p60)
  // ==========================================
  {
    id: "p41", _id: "p41",
    name: "14oz Light Wash Wide-Leg Skate Denim",
    slug: "light-wash-baggy-wide-leg-denim",
    category: "Jeans",
    price: 1499, originalPrice: 2499, rating: 4.9, reviewsCount: 68,
    badge: "14oz Heavy Denim", discount: "40% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: ["/images/jeans_1_primary_1788269824857.png", "/images/jeans_1_secondary_1788269843731.png"],
    colors: [
      { name: "Ice Blue Wash", hex: "#93C5FD" },
      { name: "Vintage Indigo", hex: "#3B82F6" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Wide-Leg Skater Cut",
    description: "100% rigid non-stretch heavy 14oz denim with 90s vintage stonewash and relaxed puddling hem.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p42", _id: "p42",
    name: "Obsidian Acid Wash Skate Denim",
    slug: "obsidian-acid-wash-skate-denim",
    category: "Jeans",
    price: 1549, originalPrice: 2599, rating: 4.8, reviewsCount: 54,
    badge: "Acid Wash", discount: "40% OFF",
    image: "/images/jeans_2_primary_1788269863621.png",
    secondaryImage: "/images/jeans_2_secondary_1788269880248.png",
    images: ["/images/jeans_2_primary_1788269863621.png", "/images/jeans_2_secondary_1788269880248.png"],
    colors: [
      { name: "Acid Obsidian", hex: "#1F2937" },
      { name: "Charcoal Grey", hex: "#374151" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Baggy Street Fit",
    description: "Heavily washed black denim featuring authentic acid splash treatment and brass hardware.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p43", _id: "p43",
    name: "Raw Hem Carpenter Baggy Denim",
    slug: "raw-hem-carpenter-baggy-denim",
    category: "Jeans",
    price: 1599, originalPrice: 2699, rating: 4.9, reviewsCount: 42,
    badge: "Carpenter Fit", discount: "41% OFF",
    image: "/images/jeans_3_primary_1788270097793.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: ["/images/jeans_3_primary_1788270097793.png", "/images/jeans_1_secondary_1788269843731.png"],
    colors: [
      { name: "Medium Stonewash", hex: "#60A5FA" },
      { name: "Ecru Carpenter", hex: "#F3F4F6" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Loose Carpenter",
    description: "Signature utility hammer loop with dual tool pockets and raw frayed leg opening.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p44", _id: "p44",
    name: "Vintage Washed Indigo Baggy Denim",
    slug: "vintage-washed-indigo-baggy-denim",
    category: "Jeans",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 39,
    badge: "Retro Core", discount: "40% OFF",
    image: "/images/baggy_jeans_flannel.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/baggy_jeans_flannel.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Retro Indigo", hex: "#2563EB" },
      { name: "Deep Indigo", hex: "#1D4ED8" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Relaxed Wide Leg",
    description: "Classic five-pocket styling on pure ring-spun indigo cotton with light vintage fading.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p45", _id: "p45",
    name: "Heavyweight Raw Indigo Selvedge Denim",
    slug: "heavyweight-raw-indigo-selvedge-denim",
    category: "Jeans",
    price: 1899, originalPrice: 3299, rating: 5.0, reviewsCount: 61,
    badge: "Selvedge Craft", discount: "42% OFF",
    image: "/images/jeans_1_secondary_1788269843731.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/jeans_1_secondary_1788269843731.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Raw Deep Indigo", hex: "#172554" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Straight Selvedge Fit",
    description: "Shuttle-loom woven 15oz Japanese selvedge denim featuring red ID ticker tape cuffs.",
    stockCount: 20, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p46", _id: "p46",
    name: "Bleached Destroyed Baggy Street Denim",
    slug: "bleached-destroyed-baggy-street-denim",
    category: "Jeans",
    price: 1599, originalPrice: 2699, rating: 4.7, reviewsCount: 35,
    badge: "Distressed Drop", discount: "41% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/jeans_3_primary_1788270097793.png",
    images: ["/images/jeans_1_primary_1788269824857.png", "/images/jeans_3_primary_1788270097793.png"],
    colors: [
      { name: "Bleach Cloud Blue", hex: "#BAE6FD" },
      { name: "Chalk White", hex: "#F3F4F6" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Baggy Skate Cut",
    description: "Hand-shredded knee abrasions and heavy bleach stonewash with wide flared leg openings.",
    stockCount: 26, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p47", _id: "p47",
    name: "Vintage Charcoal Grey Loose Straight Jeans",
    slug: "vintage-charcoal-grey-loose-straight-jeans",
    category: "Jeans",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 44,
    badge: "Core Denim", discount: "39% OFF",
    image: "/images/jeans_2_secondary_1788269880248.png",
    secondaryImage: "/images/jeans_2_primary_1788269863621.png",
    images: ["/images/jeans_2_secondary_1788269880248.png", "/images/jeans_2_primary_1788269863621.png"],
    colors: [
      { name: "Charcoal Mineral", hex: "#4B5563" },
      { name: "Pitch Black", hex: "#111827" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Loose Straight",
    description: "Clean non-distressed washed grey denim that pairs smoothly with hoodies and boots.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p48", _id: "p48",
    name: "Deep Ocean Classic Relaxed Fit Jeans",
    slug: "deep-ocean-classic-relaxed-fit-jeans",
    category: "Jeans",
    price: 1299, originalPrice: 2199, rating: 4.8, reviewsCount: 32,
    badge: "Everyday Staple", discount: "41% OFF",
    image: "/images/baggy_jeans_flannel.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/baggy_jeans_flannel.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Ocean Indigo", hex: "#1E40AF" },
      { name: "Mid Blue", hex: "#3B82F6" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Straight",
    description: "Classic medium rise denim with soft garment rinse for instant lived-in comfort.",
    stockCount: 45, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p49", _id: "p49",
    name: "Distressed Knee-Slit Grunge Skate Denim",
    slug: "distressed-knee-slit-grunge-skate-denim",
    category: "Jeans",
    price: 1549, originalPrice: 2599, rating: 4.7, reviewsCount: 29,
    badge: "Grunge Wave", discount: "40% OFF",
    image: "/images/jeans_3_primary_1788270097793.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: ["/images/jeans_3_primary_1788270097793.png", "/images/jeans_1_secondary_1788269843731.png"],
    colors: [
      { name: "Faded Stonewash", hex: "#93C5FD" },
      { name: "Washed Black", hex: "#374151" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Baggy Skate Cut",
    description: "Horizontal razor knee slits and reinforced pocket rivets on 13.5oz ring-spun denim.",
    stockCount: 27, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p50", _id: "p50",
    name: "Ice Blue Vintage Fade Loose Skater Jeans",
    slug: "ice-blue-vintage-fade-loose-skater-jeans",
    category: "Jeans",
    price: 1499, originalPrice: 2499, rating: 4.9, reviewsCount: 50,
    badge: "Skater Icon", discount: "40% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: ["/images/jeans_1_primary_1788269824857.png", "/images/jeans_1_secondary_1788269843731.png"],
    colors: [
      { name: "Ice Blue", hex: "#BFDBFE" },
      { name: "Chalk Tint", hex: "#F3F4F6" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Wide-Leg Skater",
    description: "Heavy puckering at the seams with natural marble stone wash fade.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p51", _id: "p51",
    name: "Washed Black Relaxed Tapered Fit Jeans",
    slug: "washed-black-relaxed-tapered-fit-jeans",
    category: "Jeans",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 38,
    badge: "Tapered Cut", discount: "39% OFF",
    image: "/images/jeans_2_primary_1788269863621.png",
    secondaryImage: "/images/jeans_2_secondary_1788269880248.png",
    images: ["/images/jeans_2_primary_1788269863621.png", "/images/jeans_2_secondary_1788269880248.png"],
    colors: [
      { name: "Faded Onyx", hex: "#1F2937" },
      { name: "True Black", hex: "#000000" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Relaxed Tapered",
    description: "Roomy through the thigh with a subtle taper from knee to ankle.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p52", _id: "p52",
    name: "Double Knee Workwear Carpenter Baggy Jeans",
    slug: "double-knee-workwear-carpenter-baggy-jeans",
    category: "Jeans",
    price: 1649, originalPrice: 2799, rating: 4.9, reviewsCount: 45,
    badge: "Workwear Series", discount: "41% OFF",
    image: "/images/jeans_3_primary_1788270097793.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: ["/images/jeans_3_primary_1788270097793.png", "/images/jeans_1_secondary_1788269843731.png"],
    colors: [
      { name: "Workwear Tan", hex: "#D97706" },
      { name: "Stonewash Indigo", hex: "#2563EB" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Loose Double Knee",
    description: "Reinforced front double knee panels with metal rivets and utilitarian hammer loop.",
    stockCount: 24, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p53", _id: "p53",
    name: "Rigid Indigo 15oz Heavyweight Raw Jeans",
    slug: "rigid-indigo-15oz-heavyweight-raw-jeans",
    category: "Jeans",
    price: 1799, originalPrice: 2999, rating: 4.9, reviewsCount: 52,
    badge: "15oz Armor", discount: "40% OFF",
    image: "/images/jeans_1_secondary_1788269843731.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/jeans_1_secondary_1788269843731.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Raw Dark Indigo", hex: "#1E1B4B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Classic Regular Fit",
    description: "Crisp unwashed heavy 15oz denim destined to form custom honeycombs and whiskers.",
    stockCount: 19, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p54", _id: "p54",
    name: "Retro Acid Splash Wide Silhouette Denim",
    slug: "retro-acid-splash-wide-silhouette-denim",
    category: "Jeans",
    price: 1549, originalPrice: 2599, rating: 4.8, reviewsCount: 31,
    badge: "Statement Denim", discount: "40% OFF",
    image: "/images/jeans_2_primary_1788269863621.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/jeans_2_primary_1788269863621.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Acid Black & White", hex: "#374151" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Wide Skater Cut",
    description: "Marbled acid splash pattern offering one-of-a-kind streetwear visual impact.",
    stockCount: 23, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p55", _id: "p55",
    name: "Classic Light Stonewash Boyfriend Denim",
    slug: "classic-light-stonewash-boyfriend-denim",
    category: "Jeans",
    price: 1399, originalPrice: 2299, rating: 4.7, reviewsCount: 37,
    badge: "Clean Everyday", discount: "39% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/baggy_jeans_flannel.png",
    images: ["/images/jeans_1_primary_1788269824857.png", "/images/baggy_jeans_flannel.png"],
    colors: [
      { name: "Light Wash", hex: "#93C5FD" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Relaxed Boyfriend Fit",
    description: "Slouchy mid-rise silhouette crafted with high-comfort combed cotton yarn.",
    stockCount: 42, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p56", _id: "p56",
    name: "Earth Brown Overdyed Relaxed Jeans",
    slug: "earth-brown-overdyed-relaxed-jeans",
    category: "Jeans",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 33,
    badge: "Overdyed Series", discount: "40% OFF",
    image: "/images/jeans_3_primary_1788270097793.png",
    secondaryImage: "/images/jeans_2_secondary_1788269880248.png",
    images: ["/images/jeans_3_primary_1788270097793.png", "/images/jeans_2_secondary_1788269880248.png"],
    colors: [
      { name: "Earth Umber", hex: "#78350F" },
      { name: "Olive Tint", hex: "#3F6212" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Wide Leg",
    description: "Pigment overdyed denim yielding rich earthy tones that age gracefully with wear.",
    stockCount: 29, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p57", _id: "p57",
    name: "Whisker Fade Vintage 90s Relaxed Jeans",
    slug: "whisker-fade-vintage-90s-relaxed-jeans",
    category: "Jeans",
    price: 1499, originalPrice: 2499, rating: 4.9, reviewsCount: 41,
    badge: "90s Revival", discount: "40% OFF",
    image: "/images/baggy_jeans_flannel.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: ["/images/baggy_jeans_flannel.png", "/images/jeans_1_primary_1788269824857.png"],
    colors: [
      { name: "Vintage Mid Blue", hex: "#3B82F6" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "90s Loose Fit",
    description: "Artisanal hand-scraped whiskers at lap and knees with authentic vintage honeycombs.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p58", _id: "p58",
    name: "Charcoal Grey Stonewash Baggy Skater Jeans",
    slug: "charcoal-grey-stonewash-baggy-skater-jeans",
    category: "Jeans",
    price: 1549, originalPrice: 2599, rating: 4.8, reviewsCount: 38,
    badge: "Street Hit", discount: "40% OFF",
    image: "/images/jeans_2_secondary_1788269880248.png",
    secondaryImage: "/images/jeans_2_primary_1788269863621.png",
    images: ["/images/jeans_2_secondary_1788269880248.png", "/images/jeans_2_primary_1788269863621.png"],
    colors: [
      { name: "Stonewash Charcoal", hex: "#374151" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Baggy Skater Cut",
    description: "Deep textured pumice stone wash on 14oz black cotton warp.",
    stockCount: 31, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p59", _id: "p59",
    name: "Indigo Patchwork Artisan Denim",
    slug: "indigo-patchwork-artisan-denim",
    category: "Jeans",
    price: 1699, originalPrice: 2899, rating: 4.9, reviewsCount: 46,
    badge: "Artisan Drop", discount: "41% OFF",
    image: "/images/jeans_1_secondary_1788269843731.png",
    secondaryImage: "/images/jeans_3_primary_1788270097793.png",
    images: ["/images/jeans_1_secondary_1788269843731.png", "/images/jeans_3_primary_1788270097793.png"],
    colors: [
      { name: "Multi-Tone Indigo", hex: "#1D4ED8" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Straight",
    description: "Sashiko style contrast stitching with tonal multi-denim patch insets.",
    stockCount: 18, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    id: "p60", _id: "p60",
    name: "Raw Edge Flared Skate Denim",
    slug: "raw-edge-flared-skate-denim",
    category: "Jeans",
    price: 1599, originalPrice: 2699, rating: 4.8, reviewsCount: 39,
    badge: "Flared Cut", discount: "41% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/jeans_2_primary_1788269863621.png",
    images: ["/images/jeans_1_primary_1788269824857.png", "/images/jeans_2_primary_1788269863621.png"],
    colors: [
      { name: "Vintage Bleach", hex: "#93C5FD" },
      { name: "Washed Black", hex: "#1F2937" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Flared Wide Opening",
    description: "Slight flare at the lower leg engineered to drape cleanly over chunky sneakers.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },

  // ==========================================
  // 🩳 4. CARGO PANTS CATEGORY (20 Items: p61 - p80)
  // ==========================================
  {
    id: "p61", _id: "p61",
    name: "Tactical Multi-Pocket Ripstop Cargo Pants",
    slug: "tactical-multi-pocket-ripstop-cargo-pants",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.9, reviewsCount: 48,
    badge: "Modular Utility", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Olive Green", hex: "#4B5320" },
      { name: "Stealth Black", hex: "#111111" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Tactical Cargo",
    description: "Durable military ripstop cotton cargo pants with 6 functional flap pockets and modular buckle straps.",
    stockCount: 32, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p62", _id: "p62",
    name: "Obsidian Washed Baggy Tech Trousers",
    slug: "obsidian-washed-baggy-tech-trousers",
    category: "Cargo Pants",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 37,
    badge: "Street Essential", discount: "40% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/pants_tactical_cargo.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/pants_tactical_cargo.jpg"],
    colors: [
      { name: "Washed Obsidian", hex: "#18181B" },
      { name: "Graphite", hex: "#374151" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Wide-Leg Parachute",
    description: "Wide-leg relaxed streetwear trousers in washed obsidian cotton with cargo buckle details and drawstring waist.",
    stockCount: 26, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p63", _id: "p63",
    name: "Heavyweight Twill Skater Wide Cargo Pants",
    slug: "heavyweight-twill-skater-wide-cargo-pants",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.9, reviewsCount: 44,
    badge: "Skater Drop", discount: "39% OFF",
    image: "/images/fest_black_pants.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/fest_black_pants.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Onyx Black", hex: "#0A0A0A" },
      { name: "Khaki Stone", hex: "#D4A373" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Skater Wide Leg",
    description: "Substantial 320 GSM cotton twill with deep pleated bellows pockets and reinforced knees.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p64", _id: "p64",
    name: "Military Olive Dual Bungee Parachute Cargos",
    slug: "military-olive-dual-bungee-parachute-cargos",
    category: "Cargo Pants",
    price: 1499, originalPrice: 2499, rating: 4.8, reviewsCount: 39,
    badge: "Parachute Fit", discount: "40% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Military Olive", hex: "#3F6212" },
      { name: "Desert Khaki", hex: "#B45309" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Parachute Baggy Cut",
    description: "Elastic waist with bungee toggle ankle cinch allowing instant conversion between baggy and jogger silhouette.",
    stockCount: 29, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p65", _id: "p65",
    name: "Techwear Waterproof Zippered Utility Cargos",
    slug: "techwear-waterproof-zippered-utility-cargos",
    category: "Cargo Pants",
    price: 1699, originalPrice: 2899, rating: 5.0, reviewsCount: 52,
    badge: "Techwear Pro", discount: "41% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Matte Cyber Black", hex: "#111827" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Articulated Knee Techwear",
    description: "DWR water-resistant nylon shell with welded waterproof zippers and magnetic flap stash compartments.",
    stockCount: 21, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p66", _id: "p66",
    name: "Desert Sand 8-Pocket Relaxed Combat Cargos",
    slug: "desert-sand-8-pocket-relaxed-combat-cargos",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 36,
    badge: "Combat Ready", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Desert Sand", hex: "#E2D4B7" },
      { name: "Charcoal Grey", hex: "#4B5563" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Combat Fit",
    description: "Heavy cotton canvas with 8 functional compartments including knife clip slot and rear bellows.",
    stockCount: 34, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p67", _id: "p67",
    name: "Charcoal Grey Drawstring Hem Baggy Cargos",
    slug: "charcoal-grey-drawstring-hem-baggy-cargos",
    category: "Cargo Pants",
    price: 1349, originalPrice: 2199, rating: 4.7, reviewsCount: 31,
    badge: "Minimalist Utility", discount: "39% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Slate Charcoal", hex: "#374151" },
      { name: "Jet Black", hex: "#000000" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Loose Streetwear",
    description: "Brushed cotton peach finish with concealed zip pockets and internal drawstring cuff adjusters.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p68", _id: "p68",
    name: "Tactical Cyber Webbed Strap Cargo Pants",
    slug: "tactical-cyber-webbed-strap-cargo-pants",
    category: "Cargo Pants",
    price: 1599, originalPrice: 2699, rating: 4.9, reviewsCount: 46,
    badge: "Cyber Strap", discount: "41% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Tactical Obsidian", hex: "#0F172A" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Baggy Street Cargo",
    description: "Detachable military webbing straps with quick-release Cobra style tactical buckles.",
    stockCount: 23, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p69", _id: "p69",
    name: "Washed Khaki Heavy Duty Ripstop Cargos",
    slug: "washed-khaki-heavy-duty-ripstop-cargos",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 34,
    badge: "Rugged Work", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Vintage Khaki", hex: "#A3A380" },
      { name: "Dark Olive", hex: "#2E473B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Regular Combat Fit",
    description: "Cross-hatched ripstop grid weaving prevents tears while maintaining light mobility.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p70", _id: "p70",
    name: "Stealth Black Minimalist Pleated Utility Cargos",
    slug: "stealth-black-minimalist-pleated-utility-cargos",
    category: "Cargo Pants",
    price: 1499, originalPrice: 2499, rating: 4.9, reviewsCount: 43,
    badge: "Clean Tech", discount: "40% OFF",
    image: "/images/fest_black_pants.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/fest_black_pants.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Stealth Black", hex: "#111111" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Wide Cargo",
    description: "Blends formal single front pleat tailoring with flush architectural cargo pockets.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p71", _id: "p71",
    name: "Camouflage Woodland Heavy Canvas Cargos",
    slug: "camouflage-woodland-heavy-canvas-cargos",
    category: "Cargo Pants",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 37,
    badge: "Camo Drop", discount: "40% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Woodland Camo", hex: "#4B5320" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Wide Leg Combat",
    description: "Authentic military 4-color woodland camouflage pattern on heavyweight duck canvas.",
    stockCount: 27, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p72", _id: "p72",
    name: "Stone Grey Modular Convertible Cargo Pants",
    slug: "stone-grey-modular-convertible-cargo-pants",
    category: "Cargo Pants",
    price: 1599, originalPrice: 2699, rating: 4.7, reviewsCount: 32,
    badge: "2-in-1 Tech", discount: "41% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/pants_tactical_cargo.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/pants_tactical_cargo.jpg"],
    colors: [
      { name: "Stone Grey", hex: "#9CA3AF" },
      { name: "Tactical Black", hex: "#1F2937" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Convertible Regular",
    description: "Concealed YKK knee zips easily detach the lower legs to transform pants into cargo shorts.",
    stockCount: 25, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p73", _id: "p73",
    name: "Baggy Carpenter Loop Utility Cargo Pants",
    slug: "baggy-carpenter-loop-utility-cargo-pants",
    category: "Cargo Pants",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 35,
    badge: "Skater Carpenter", discount: "40% OFF",
    image: "/images/fest_black_pants.jpg",
    secondaryImage: "/images/pants_tactical_cargo.jpg",
    images: ["/images/fest_black_pants.jpg", "/images/pants_tactical_cargo.jpg"],
    colors: [
      { name: "Raw Ecru", hex: "#F5F5DC" },
      { name: "Charcoal Slate", hex: "#374151" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Loose Carpenter Cut",
    description: "Triple-needle contrast stitching throughout with heavy canvas utility side slings.",
    stockCount: 31, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p74", _id: "p74",
    name: "Dark Navy Multi-Pocket Tactical Trousers",
    slug: "dark-navy-multi-pocket-tactical-trousers",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 39,
    badge: "Navy Tactical", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Deep Navy", hex: "#1E3A8A" },
      { name: "Pitch Black", hex: "#111111" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Fit",
    description: "Deep storm pockets with snap flap closures and gusseted crotch for unrestricted motion.",
    stockCount: 37, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p75", _id: "p75",
    name: "Oversized Skater Corduroy Utility Cargo Pants",
    slug: "oversized-skater-corduroy-utility-cargo-pants",
    category: "Cargo Pants",
    price: 1549, originalPrice: 2599, rating: 4.9, reviewsCount: 42,
    badge: "Corduroy Hit", discount: "40% OFF",
    image: "/images/fest_black_pants.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/fest_black_pants.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Espresso Brown", hex: "#451A03" },
      { name: "Forest Pine", hex: "#14532D" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Baggy Skater Cut",
    description: "Plush 8-wale textured corduroy with deep side utility pockets and relaxed leg drop.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p76", _id: "p76",
    name: "Olive Drab Vintage Surplus Combat Cargos",
    slug: "olive-drab-vintage-surplus-combat-cargos",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.8, reviewsCount: 36,
    badge: "Surplus Heritage", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Olive Drab", hex: "#556B2F" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Straight",
    description: "Enzyme washed for soft drape with authentic M-65 inspired flap cargo pockets.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p77", _id: "p77",
    name: "Urban Tech Drawstring Ankle Parachute Cargos",
    slug: "urban-tech-drawstring-ankle-parachute-cargos",
    category: "Cargo Pants",
    price: 1499, originalPrice: 2499, rating: 4.9, reviewsCount: 47,
    badge: "Parachute Trend", discount: "40% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Graphite Charcoal", hex: "#1F2937" },
      { name: "Fog Grey", hex: "#6B7280" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Baggy Parachute",
    description: "Lightweight crisp poplin with double knee pleating and rapid toggle ankle cinches.",
    stockCount: 29, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p78", _id: "p78",
    name: "Washed Obsidian Flap Pocket Baggy Trousers",
    slug: "washed-obsidian-flap-pocket-baggy-trousers",
    category: "Cargo Pants",
    price: 1449, originalPrice: 2399, rating: 4.8, reviewsCount: 33,
    badge: "Street Hit", discount: "40% OFF",
    image: "/images/fest_black_pants.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: ["/images/fest_black_pants.jpg", "/images/pants_black_baggy.jpg"],
    colors: [
      { name: "Washed Obsidian", hex: "#18181B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Wide Baggy",
    description: "Slanted side flap pockets with double magnetic closure and reinforced seat.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p79", _id: "p79",
    name: "Earth Tan Heavy Twill Workwear Cargos",
    slug: "earth-tan-heavy-twill-workwear-cargos",
    category: "Cargo Pants",
    price: 1399, originalPrice: 2299, rating: 4.7, reviewsCount: 30,
    badge: "Workwear Core", discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_tactical_cargo.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Earth Tan", hex: "#D4A373" },
      { name: "Mocha", hex: "#78350F" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Straight",
    description: "Heavy brushed twill cotton with brass riveted stress points.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },
  {
    id: "p80", _id: "p80",
    name: "Cyberpunk High-Density Stealth Cargos",
    slug: "cyberpunk-high-density-stealth-cargos",
    category: "Cargo Pants",
    price: 1699, originalPrice: 2899, rating: 5.0, reviewsCount: 56,
    badge: "Cyber Flagship", discount: "41% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/fest_black_pants.jpg",
    images: ["/images/pants_black_baggy.jpg", "/images/fest_black_pants.jpg"],
    colors: [
      { name: "Stealth Onyx", hex: "#000000" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Engineered Articulated Fit",
    description: "High-density micro-ripstop shell with custom modular carabiners and multi-angle zips.",
    stockCount: 19, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Cargo Pants" }
  },

  // ==========================================
  // 👔 5. FORMAL PANTS CATEGORY (20 Items: p81 - p100)
  // ==========================================
  {
    id: "p81", _id: "p81",
    name: "Tailored Pleated Formal Trousers in Deep Charcoal",
    slug: "tailored-pleated-formal-trousers-deep-charcoal",
    category: "Formal Pants",
    price: 1399, originalPrice: 2499, rating: 4.9, reviewsCount: 42,
    badge: "Executive Tailored", discount: "44% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Deep Charcoal Black", hex: "#1A1A1A" },
      { name: "Slate Grey", hex: "#4A4A4A" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Tailored Single Pleat",
    description: "Impeccably tailored trousers featuring double reverse pleats, extended tab waistband, and sharp permanent crease.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p82", _id: "p82",
    name: "Slim-Fit Italian Stretch Dress Trousers in Beige Stone",
    slug: "slim-fit-italian-stretch-dress-trousers-beige-stone",
    category: "Formal Pants",
    price: 1299, originalPrice: 2299, rating: 4.8, reviewsCount: 38,
    badge: "Smart Office", discount: "43% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Beige Stone", hex: "#D4C5B9" },
      { name: "Warm Khaki", hex: "#C2B280" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Modern Slim Tapered",
    description: "4-way bi-stretch cotton blend fabric tailored for flexible movement and crisp board-meeting elegance.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p83", _id: "p83",
    name: "Classic Midnight Black Single Pleat Formal Pants",
    slug: "classic-midnight-black-single-pleat-formal-pants",
    category: "Formal Pants",
    price: 1249, originalPrice: 2199, rating: 4.9, reviewsCount: 55,
    badge: "Formal Staple", discount: "43% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Midnight Black", hex: "#000000" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Classic Regular Fit",
    description: "Wrinkle-resistant poly-viscose blend with inner shirt-gripper silicone waistband band.",
    stockCount: 50, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p84", _id: "p84",
    name: "Luxury Wool-Blend Houndstooth Glen Check Trousers",
    slug: "luxury-wool-blend-houndstooth-glen-check-trousers",
    category: "Formal Pants",
    price: 1699, originalPrice: 2999, rating: 5.0, reviewsCount: 47,
    badge: "Sartorial Elite", discount: "43% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Charcoal Glen Check", hex: "#333333" },
      { name: "Navy Houndstooth", hex: "#1E293B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Tapered",
    description: "Subtle Glenurquhart check woven from fine Australian merino wool blend with side buckle adjusters.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p85", _id: "p85",
    name: "Navy Blue Tailored Business Formal Trousers",
    slug: "navy-blue-tailored-business-formal-trousers",
    category: "Formal Pants",
    price: 1349, originalPrice: 2399, rating: 4.8, reviewsCount: 41,
    badge: "Business Essential", discount: "44% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Navy Blue", hex: "#1E3A8A" },
      { name: "Midnight Navy", hex: "#172554" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Tailored Slim Fit",
    description: "Deep dyed royal navy trousers with tailored coin pocket and reinforced belt loops.",
    stockCount: 44, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p86", _id: "p86",
    name: "Olive Green Modern Fit Pleated Dress Trousers",
    slug: "olive-green-modern-fit-pleated-dress-trousers",
    category: "Formal Pants",
    price: 1399, originalPrice: 2499, rating: 4.8, reviewsCount: 33,
    badge: "Modern Formal", discount: "44% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Olive Moss", hex: "#556B2F" },
      { name: "Earthy Taupe", hex: "#8B8589" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Modern Pleated Tapered",
    description: "Contemporary olive formal trousers that effortlessly bridge business and elevated evening wear.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p87", _id: "p87",
    name: "Heather Grey Premium Flannel Formal Trousers",
    slug: "heather-grey-premium-flannel-formal-trousers",
    category: "Formal Pants",
    price: 1499, originalPrice: 2599, rating: 4.9, reviewsCount: 39,
    badge: "Winter Flannel", discount: "42% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Heather Grey", hex: "#9CA3AF" },
      { name: "Charcoal Melange", hex: "#4B5563" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Regular",
    description: "Brushed wool-touch flannel trousers that drape luxuriously with gentle warmth and texture.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p88", _id: "p88",
    name: "Textured Micro-Check Slim Fit Office Trousers",
    slug: "textured-micro-check-slim-fit-office-trousers",
    category: "Formal Pants",
    price: 1299, originalPrice: 2299, rating: 4.7, reviewsCount: 31,
    badge: "Office Ready", discount: "43% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Grey Micro Check", hex: "#6B7280" },
      { name: "Navy Micro Check", hex: "#1E3A8A" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Slim Fit",
    description: "Subtle micro-geometric weave adding visual depth under plain formal blazers and shirts.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p89", _id: "p89",
    name: "Dark Slate High-Waist Double Pleated Trousers",
    slug: "dark-slate-high-waist-double-pleated-trousers",
    category: "Formal Pants",
    price: 1549, originalPrice: 2699, rating: 4.9, reviewsCount: 46,
    badge: "Vintage Gurkha", discount: "43% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Dark Slate", hex: "#1E293B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "High-Rise Double Pleat",
    description: "Gurkha-inspired high rise waist with buckle side tabs and generous drape through the leg.",
    stockCount: 24, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p90", _id: "p90",
    name: "Mocha Brown Wool Blend Formal Suit Trousers",
    slug: "mocha-brown-wool-blend-formal-suit-trousers",
    category: "Formal Pants",
    price: 1449, originalPrice: 2499, rating: 4.8, reviewsCount: 28,
    badge: "Luxe Earth", discount: "42% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Mocha Brown", hex: "#5C3A21" },
      { name: "Rich Caramel", hex: "#9A3412" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Tapered",
    description: "Warm mocha brown wool-viscose blend with clean jetted back pockets and satin pocket linings.",
    stockCount: 29, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p91", _id: "p91",
    name: "Cream Ecru Tailored Belgian Linen Trousers",
    slug: "cream-ecru-tailored-belgian-linen-trousers",
    category: "Formal Pants",
    price: 1599, originalPrice: 2799, rating: 4.9, reviewsCount: 37,
    badge: "Summer Luxury", discount: "43% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Cream Ecru", hex: "#FDFBF7" },
      { name: "Sand Khaki", hex: "#E7DFD5" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Relaxed Fit",
    description: "Pure Belgian flax linen tailored with a pleated front for summer weddings and black-tie evenings.",
    stockCount: 25, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p92", _id: "p92",
    name: "Royal Blue Slim Tapered Formal Dress Pants",
    slug: "royal-blue-slim-tapered-formal-dress-pants",
    category: "Formal Pants",
    price: 1349, originalPrice: 2399, rating: 4.8, reviewsCount: 34,
    badge: "Bold Formal", discount: "44% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Royal Cobalt", hex: "#1D4ED8" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Slim Tapered",
    description: "Sleek tapered flat front trousers with double welt rear pockets and blind stitched hems.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p93", _id: "p93",
    name: "Classic Pinstripe Charcoal Executive Trousers",
    slug: "classic-pinstripe-charcoal-executive-trousers",
    category: "Formal Pants",
    price: 1499, originalPrice: 2599, rating: 4.9, reviewsCount: 42,
    badge: "Wall Street Classic", discount: "42% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Charcoal Pinstripe", hex: "#262626" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Executive Tailored Fit",
    description: "Subtle white chalk pinstripes running through deep charcoal worsted suiting fabric.",
    stockCount: 32, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p94", _id: "p94",
    name: "Steel Grey Wrinkle-Free Travel Dress Trousers",
    slug: "steel-grey-wrinkle-free-travel-dress-trousers",
    category: "Formal Pants",
    price: 1299, originalPrice: 2299, rating: 4.8, reviewsCount: 39,
    badge: "Travel Pro", discount: "43% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Steel Grey", hex: "#6B7280" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Comfort Slim",
    description: "Engineered high-recovery fibers resist creases even after 14-hour flights and meetings.",
    stockCount: 45, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p95", _id: "p95",
    name: "Forest Green Modern Pleated Formal Pants",
    slug: "forest-green-modern-pleated-formal-pants",
    category: "Formal Pants",
    price: 1449, originalPrice: 2499, rating: 4.8, reviewsCount: 27,
    badge: "Modern Palette", discount: "42% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Deep Forest Green", hex: "#14532D" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Pleated",
    description: "Distinguished deep forest green tone that pairs handsomely with cream knits and loafers.",
    stockCount: 26, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p96", _id: "p96",
    name: "French Blue Stretch Wool Business Trousers",
    slug: "french-blue-stretch-wool-business-trousers",
    category: "Formal Pants",
    price: 1399, originalPrice: 2399, rating: 4.7, reviewsCount: 30,
    badge: "Executive Fit", discount: "42% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "French Blue", hex: "#2563EB" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Tailored Fit",
    description: "Finely woven stretch wool twill offering immaculate drape and crisp leg lines.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p97", _id: "p97",
    name: "Jet Black Ultra-Fine Formal Dinner Trousers",
    slug: "jet-black-ultra-fine-formal-dinner-trousers",
    category: "Formal Pants",
    price: 1699, originalPrice: 2999, rating: 5.0, reviewsCount: 48,
    badge: "Black Tie", discount: "43% OFF",
    image: "/images/formal_pants_charcoal.jpg",
    secondaryImage: "/images/formal_pants_beige.jpg",
    images: ["/images/formal_pants_charcoal.jpg", "/images/formal_pants_beige.jpg"],
    colors: [
      { name: "Ultra Jet Black", hex: "#000000" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tuxedo Formal Tailored",
    description: "Tuxedo-grade formal dinner trousers with discrete satin side seam galon ribbon trim.",
    stockCount: 20, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p98", _id: "p98",
    name: "Camel Tan Tailored Smart Chino Formal Pants",
    slug: "camel-tan-tailored-smart-chino-formal-pants",
    category: "Formal Pants",
    price: 1199, originalPrice: 2099, rating: 4.8, reviewsCount: 36,
    badge: "Smart Chino", discount: "43% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Camel Tan", hex: "#C2A382" },
      { name: "Off White", hex: "#FAF8F5" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Slim Smart Chino",
    description: "Dense mercerized cotton twill chinos tailored with formal waistband and welt pockets.",
    stockCount: 41, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p99", _id: "p99",
    name: "Espresso Brown Textured Weave Formal Trousers",
    slug: "espresso-brown-textured-weave-formal-trousers",
    category: "Formal Pants",
    price: 1399, originalPrice: 2499, rating: 4.8, reviewsCount: 29,
    badge: "Rich Texture", discount: "44% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Espresso Brown", hex: "#3E2723" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Tailored Tapered",
    description: "Woven bird-eye texture in rich deep espresso brown tailored for winter galas.",
    stockCount: 27, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },
  {
    id: "p100", _id: "p100",
    name: "Light Pearl Grey Luxury Formal Trousers",
    slug: "light-pearl-grey-luxury-formal-trousers",
    category: "Formal Pants",
    price: 1349, originalPrice: 2399, rating: 4.9, reviewsCount: 40,
    badge: "Summer Formal", discount: "44% OFF",
    image: "/images/formal_pants_beige.jpg",
    secondaryImage: "/images/formal_pants_charcoal.jpg",
    images: ["/images/formal_pants_beige.jpg", "/images/formal_pants_charcoal.jpg"],
    colors: [
      { name: "Light Pearl Grey", hex: "#E5E7EB" }
    ],
    sizes: ["28", "30", "32", "34", "36"],
    fit: "Tailored Regular",
    description: "Lightweight summer suiting fabric in soft pearl grey with silk-lined waistband.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Pants" }
  },

  // ==========================================
  // 🥻 6. ETHNIC WEAR / KURTAS FOR MEN & BOYS (20 Items: p101 - p120)
  // ==========================================
  {
    id: "p101", _id: "p101",
    name: "Handcrafted Lucknowi Chikankari Embroidered Silk Kurta",
    slug: "handcrafted-lucknowi-chikankari-embroidered-silk-kurta",
    category: "Ethnic Wear",
    price: 1899, originalPrice: 3499, rating: 4.9, reviewsCount: 78,
    badge: "Heritage Chikankari", discount: "46% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Royal Ivory Cream", hex: "#FDFBF7" },
      { name: "Powder Blue", hex: "#BAE6FD" },
      { name: "Pastel Mint", hex: "#A7F3D0" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Traditional Straight Knee-Length",
    description: "Intricately hand-embroidered authentic Lucknowi Chikankari motifs on pure silk-cotton with mandarin bandhgala collar.",
    stockCount: 35, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p102", _id: "p102",
    name: "Royal Navy Blue Silk Festive Embroidered Kurta",
    slug: "royal-navy-blue-silk-festive-embroidered-kurta",
    category: "Ethnic Wear",
    price: 1999, originalPrice: 3699, rating: 5.0, reviewsCount: 65,
    badge: "Festive Grandeur", discount: "46% OFF",
    image: "/images/kurta_royal_navy.jpg",
    secondaryImage: "/images/kurta_chikankari_ivory.jpg",
    images: ["/images/kurta_royal_navy.jpg", "/images/kurta_chikankari_ivory.jpg"],
    colors: [
      { name: "Royal Navy", hex: "#1E3A8A" },
      { name: "Midnight Black", hex: "#111827" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Traditional Straight Cut",
    description: "Rich mulberry art silk kurta with gold zari thread embroidery detailing on the placket and cuffs for wedding celebrations.",
    stockCount: 40, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p103", _id: "p103",
    name: "Rich Maroon Ruby Silk Designer Festive Kurta",
    slug: "rich-maroon-ruby-silk-designer-festive-kurta",
    category: "Ethnic Wear",
    price: 2199, originalPrice: 3999, rating: 4.9, reviewsCount: 54,
    badge: "Wedding Edition", discount: "45% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Ruby Maroon", hex: "#881337" },
      { name: "Deep Crimson", hex: "#991B1B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Regal Straight Kurta",
    description: "Opulent ruby maroon raw silk kurta tailored with exquisite hand embroidery along collar, button band, and wrist hems.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p104", _id: "p104",
    name: "Royal Ivory Cream Silk Wedding Pathani Kurta",
    slug: "royal-ivory-cream-silk-wedding-pathani-kurta",
    category: "Ethnic Wear",
    price: 1799, originalPrice: 3299, rating: 4.8, reviewsCount: 44,
    badge: "Pathani Royal", discount: "45% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_maroon_festive.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_maroon_festive.jpg"],
    colors: [
      { name: "Ivory Cream", hex: "#FFFBEB" },
      { name: "Rich Pearl", hex: "#F3F4F6" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Pathani Flap Pocket Cut",
    description: "Classic Pathani silhouette with shirt collar, chest flaps, epaulettes on shoulders, and curved hemline.",
    stockCount: 38, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p105", _id: "p105",
    name: "Emerald Green Jacquard Embroidered Silk Kurta",
    slug: "emerald-green-jacquard-embroidered-silk-kurta",
    category: "Ethnic Wear",
    price: 1899, originalPrice: 3499, rating: 4.9, reviewsCount: 39,
    badge: "Festive Shine", discount: "46% OFF",
    image: "/images/kurta_royal_navy.jpg",
    secondaryImage: "/images/kurta_chikankari_ivory.jpg",
    images: ["/images/kurta_royal_navy.jpg", "/images/kurta_chikankari_ivory.jpg"],
    colors: [
      { name: "Emerald Green", hex: "#065F46" },
      { name: "Bottle Green", hex: "#064E3B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Straight Knee-Length",
    description: "Woven self-jacquard floral motifs on emerald green art silk with delicate antique gold thread work.",
    stockCount: 32, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p106", _id: "p106",
    name: "Mustard Gold Festive Raw Silk Kurta Set",
    slug: "mustard-gold-festive-raw-silk-kurta-set",
    category: "Ethnic Wear",
    price: 2299, originalPrice: 4299, rating: 5.0, reviewsCount: 62,
    badge: "Haldi Special", discount: "47% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_maroon_festive.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_maroon_festive.jpg"],
    colors: [
      { name: "Mustard Gold", hex: "#D97706" },
      { name: "Haldi Yellow", hex: "#F59E0B" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Festive Straight Kurta",
    description: "Designed for Haldi and festive celebrations; crafted in textured raw silk with matching churidar pajamas included.",
    stockCount: 28, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p107", _id: "p107",
    name: "Mandarin Collar Pure Cotton Slub Casual Kurta",
    slug: "mandarin-collar-pure-cotton-slub-casual-kurta",
    category: "Ethnic Wear",
    price: 999, originalPrice: 1799, rating: 4.8, reviewsCount: 51,
    badge: "Everyday Ethnic", discount: "44% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "White Cotton Slub", hex: "#FFFFFF" },
      { name: "Slate Blue", hex: "#3B82F6" },
      { name: "Earth Khaki", hex: "#A16207" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Comfort Short Kurta",
    description: "Short length daily wear casual cotton kurta engineered for pairing directly with blue jeans or chinos.",
    stockCount: 45, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p108", _id: "p108",
    name: "Powder Blue Mirror Work Designer Festive Kurta",
    slug: "powder-blue-mirror-work-designer-festive-kurta",
    category: "Ethnic Wear",
    price: 1949, originalPrice: 3599, rating: 4.9, reviewsCount: 43,
    badge: "Mirror Craft", discount: "46% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Powder Blue", hex: "#93C5FD" },
      { name: "Pastel Lavender", hex: "#DDD6FE" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Straight Designer Cut",
    description: "Gleaming real mirror foil hand embroidery across chest yoke on high quality georgette silk with cotton lining.",
    stockCount: 26, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p109", _id: "p109",
    name: "Jet Black Royal Silk Kurta with Gold Thread Zari",
    slug: "jet-black-royal-silk-kurta-gold-thread-zari",
    category: "Ethnic Wear",
    price: 2099, originalPrice: 3899, rating: 5.0, reviewsCount: 59,
    badge: "Royal Sangeet", discount: "46% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Jet Black Zari", hex: "#0A0A0A" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Royal Knee-Length",
    description: "The quintessential Sangeet night ensemble; obsidian black silk accented with gold resham zari work.",
    stockCount: 33, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p110", _id: "p110",
    name: "Rose Gold Brocade Textured Sherwani Kurta",
    slug: "rose-gold-brocade-textured-sherwani-kurta",
    category: "Ethnic Wear",
    price: 2499, originalPrice: 4699, rating: 4.9, reviewsCount: 48,
    badge: "Brocade Royal", discount: "47% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_maroon_festive.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_maroon_festive.jpg"],
    colors: [
      { name: "Rose Gold", hex: "#FB7185" },
      { name: "Copper Bronze", hex: "#B45309" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Structured Sherwani Silhouette",
    description: "Heavy Banarasi brocade weave with woven metallic sheen, side slits, and jewel encrusted buttons.",
    stockCount: 20, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p111", _id: "p111",
    name: "Sage Green Handwoven Linen Festive Kurta",
    slug: "sage-green-handwoven-linen-festive-kurta",
    category: "Ethnic Wear",
    price: 1599, originalPrice: 2899, rating: 4.8, reviewsCount: 35,
    badge: "Eco Linen", discount: "45% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Sage Green", hex: "#84CC16" },
      { name: "Earthy Taupe", hex: "#78716C" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Linen Cut",
    description: "Breathable pure linen handloom kurta with subtle wooden buttons for daytime pooja and celebrations.",
    stockCount: 37, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p112", _id: "p112",
    name: "Royal Purple Banarasi Silk Kurta",
    slug: "royal-purple-banarasi-silk-kurta",
    category: "Ethnic Wear",
    price: 2199, originalPrice: 3999, rating: 4.9, reviewsCount: 41,
    badge: "Banarasi Heritage", discount: "45% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Deep Imperial Purple", hex: "#581C87" },
      { name: "Aubergine", hex: "#3B0764" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Regal Straight Kurta",
    description: "Banarasi katan silk woven with traditional paisley bootas in gold zari throughout.",
    stockCount: 22, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p113", _id: "p113",
    name: "Rust Orange Asymmetrical Hem Festive Kurta",
    slug: "rust-orange-asymmetrical-hem-festive-kurta",
    category: "Ethnic Wear",
    price: 1749, originalPrice: 3199, rating: 4.8, reviewsCount: 36,
    badge: "Indo-Western", discount: "45% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_chikankari_ivory.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_chikankari_ivory.jpg"],
    colors: [
      { name: "Rust Terracotta", hex: "#C2410C" },
      { name: "Deep Marigold", hex: "#D97706" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Asymmetric Modern Draped",
    description: "High-low diagonal hemline with cross-over front placket combining traditional craftsmanship with modern edge.",
    stockCount: 31, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p114", _id: "p114",
    name: "Crisp White Pure Khadi Cotton Classic Kurta",
    slug: "crisp-white-pure-khadi-cotton-classic-kurta",
    category: "Ethnic Wear",
    price: 1099, originalPrice: 1999, rating: 4.9, reviewsCount: 68,
    badge: "Pure Khadi", discount: "45% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Pure Khadi White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Classic Straight Cut",
    description: "Hand-spun khadi cotton offering incredible all-weather breathability and timeless Indian distinction.",
    stockCount: 48, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p115", _id: "p115",
    name: "Wine Velvet Accented Nehru Jacket & Kurta Set",
    slug: "wine-velvet-accented-nehru-jacket-kurta-set",
    category: "Ethnic Wear",
    price: 2799, originalPrice: 4999, rating: 5.0, reviewsCount: 57,
    badge: "Complete 2-Piece Set", discount: "44% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_chikankari_ivory.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_chikankari_ivory.jpg"],
    colors: [
      { name: "Burgundy Wine & Ivory", hex: "#4C0519" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Layered Kurta & Waistcoat",
    description: "Includes pure raw silk ivory kurta paired with a tailored micro-velvet sleeveless Nehru jacket with metal crest buttons.",
    stockCount: 25, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p116", _id: "p116",
    name: "Mint Green Thread Embroidered Boys Kurta",
    slug: "mint-green-thread-embroidered-boys-kurta",
    category: "Ethnic Wear",
    price: 1399, originalPrice: 2499, rating: 4.8, reviewsCount: 32,
    badge: "Youth & Boys Festive", discount: "44% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Mint Pastel", hex: "#A7F3D0" },
      { name: "Soft Sky", hex: "#BAE6FD" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Slim Youth Fit",
    description: "Tailored specifically for teenagers and boys with soft cotton lining, lightweight silk blend, and itch-free seams.",
    stockCount: 36, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p117", _id: "p117",
    name: "Golden Beige Tussar Silk Formal Festive Kurta",
    slug: "golden-beige-tussar-silk-formal-festive-kurta",
    category: "Ethnic Wear",
    price: 1899, originalPrice: 3499, rating: 4.9, reviewsCount: 40,
    badge: "Tussar Silk", discount: "46% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Golden Beige", hex: "#D4A373" },
      { name: "Champagne", hex: "#F5EBE0" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Regular Straight",
    description: "Natural golden sheen of wild Tussar silk featuring fine Kantha stitch accents on collarband.",
    stockCount: 30, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p118", _id: "p118",
    name: "Deep Crimson Angrakha Style Traditional Kurta",
    slug: "deep-crimson-angrakha-style-traditional-kurta",
    category: "Ethnic Wear",
    price: 2049, originalPrice: 3799, rating: 4.9, reviewsCount: 44,
    badge: "Angrakha Royal", discount: "46% OFF",
    image: "/images/kurta_maroon_festive.jpg",
    secondaryImage: "/images/kurta_royal_navy.jpg",
    images: ["/images/kurta_maroon_festive.jpg", "/images/kurta_royal_navy.jpg"],
    colors: [
      { name: "Crimson Maroon", hex: "#991B1B" },
      { name: "Royal Ochre", hex: "#B45309" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Angrakha Overlap Fit",
    description: "Historic Rajasthani Angrakha crossover cut with silk tassel tie-ups and gold foil border.",
    stockCount: 24, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p119", _id: "p119",
    name: "Teal Blue Floral Motif Jacquard Kurta",
    slug: "teal-blue-floral-motif-jacquard-kurta",
    category: "Ethnic Wear",
    price: 1799, originalPrice: 3299, rating: 4.8, reviewsCount: 38,
    badge: "Jacquard Weave", discount: "45% OFF",
    image: "/images/kurta_royal_navy.jpg",
    secondaryImage: "/images/kurta_chikankari_ivory.jpg",
    images: ["/images/kurta_royal_navy.jpg", "/images/kurta_chikankari_ivory.jpg"],
    colors: [
      { name: "Teal Blue", hex: "#0E7490" },
      { name: "Deep Cyan", hex: "#155E75" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Straight Classic Cut",
    description: "Intricately woven floral jaal pattern on art silk with concealed placket and side pockets.",
    stockCount: 34, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    id: "p120", _id: "p120",
    name: "Pastel Peach Chikankari Cotton Silk Kurta",
    slug: "pastel-peach-chikankari-cotton-silk-kurta",
    category: "Ethnic Wear",
    price: 1699, originalPrice: 2999, rating: 4.9, reviewsCount: 49,
    badge: "Pastel Festive", discount: "43% OFF",
    image: "/images/kurta_chikankari_ivory.jpg",
    secondaryImage: "/images/kurta_maroon_festive.jpg",
    images: ["/images/kurta_chikankari_ivory.jpg", "/images/kurta_maroon_festive.jpg"],
    colors: [
      { name: "Pastel Peach", hex: "#FFEDD5" },
      { name: "Ivory White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fit: "Straight Knee-Length",
    description: "Tonal white thread needlework on soft pastel peach Chanderi silk fabric with comfortable mulmul lining.",
    stockCount: 39, inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  }
];

// Write Frontend products.js
const frontendPath = path.join(__dirname, '..', 'src', 'data', 'products.js');
const frontendContent = `export const PRODUCTS = ${JSON.stringify(PRODUCTS, null, 2)};\n`;
fs.writeFileSync(frontendPath, frontendContent, 'utf-8');
console.log(`Successfully generated ${PRODUCTS.length} products to ${frontendPath}`);

// Write Backend seedData.js
const backendPath = path.join(__dirname, '..', '..', 'Brand Adda - Backend', 'src', 'seed', 'seedData.js');
const backendContent = `const mongoose = require('mongoose');
const env = require('../config/env');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const INITIAL_PRODUCTS = ${JSON.stringify(PRODUCTS.map(p => {
  const { id, ...rest } = p;
  return rest;
}), null, 2)};

const seedDatabase = async () => {
  try {
    const mongoUri = env.MONGO_URI || 'mongodb://localhost:27017/brandadda';
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected for seeding...');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const createdProducts = await Product.insertMany(INITIAL_PRODUCTS);
    console.log(\`Successfully seeded \${createdProducts.length} products!\`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = { INITIAL_PRODUCTS, seedDatabase };
`;

fs.writeFileSync(backendPath, backendContent, 'utf-8');
console.log(`Successfully generated seed data to ${backendPath}`);
