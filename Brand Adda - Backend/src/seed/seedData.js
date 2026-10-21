const mongoose = require('mongoose');
const env = require('../config/env');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const INITIAL_PRODUCTS = [
  // 👕 1. T-SHIRTS CATEGORY (6 Items - 100% Genuine T-Shirt Images)
  {
    name: "Japanese Typo Oversized Tee",
    slug: "japanese-typo-oversized-tee",
    category: "T-Shirts",
    price: 799,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 42,
    badge: "Bestseller Drop",
    discount: "46% OFF",
    image: "/images/shirt_1_primary_1788269664711.png",
    secondaryImage: "/images/shirt_1_secondary_1788269686561.png",
    images: [
      "/images/shirt_1_primary_1788269664711.png",
      "/images/shirt_1_secondary_1788269686561.png"
    ],
    colors: [
      { name: "Beige Sand", hex: "#E3D5CA" },
      { name: "Obsidian Black", hex: "#111111" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Drop Shoulder",
    description: "Heavyweight 240 GSM combed cotton featuring custom Japanese kanji streetwear typography.",
    stockCount: 45,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    name: "Vintage Charcoal Acid Wash Heavy Tee",
    slug: "vintage-charcoal-acid-wash-heavy-tee",
    category: "T-Shirts",
    price: 899,
    originalPrice: 1599,
    rating: 4.9,
    reviewsCount: 38,
    badge: "Acid Wash",
    discount: "44% OFF",
    image: "/images/shirt_2_primary_1788269705283.png",
    secondaryImage: "/images/shirt_2_secondary_1788269723492.png",
    images: [
      "/images/shirt_2_primary_1788269705283.png",
      "/images/shirt_2_secondary_1788269723492.png"
    ],
    colors: [
      { name: "Acid Charcoal", hex: "#333333" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Street Fit",
    description: "Custom garment dyed vintage acid wash tee with reinforced collar and relaxed silhouette.",
    stockCount: 30,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    name: "Anime Cipher Heavyweight Oversized Tee",
    slug: "anime-cipher-heavyweight-oversized-tee",
    category: "T-Shirts",
    price: 849,
    originalPrice: 1499,
    rating: 4.7,
    reviewsCount: 29,
    badge: "Limited Drop",
    discount: "43% OFF",
    image: "/images/graphic_polo_flatlay.png",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: [
      "/images/graphic_polo_flatlay.png",
      "/images/shirt_1_primary_1788269664711.png"
    ],
    colors: [
      { name: "Onyx Black", hex: "#0A0A0A" }
    ],
    sizes: ["M", "L", "XL"],
    fit: "Loose Boxy Fit",
    description: "Heavy 260 GSM single jersey cotton with anime cyber graphic rear print.",
    stockCount: 25,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    name: "Tokyo Cyberpunk Graphic Drop Tee",
    slug: "tokyo-cyberpunk-graphic-drop-tee",
    category: "T-Shirts",
    price: 799,
    originalPrice: 1399,
    rating: 4.8,
    reviewsCount: 31,
    badge: "Streetwear Icon",
    discount: "42% OFF",
    image: "/images/shirt_2_secondary_1788269723492.png",
    secondaryImage: "/images/shirt_2_primary_1788269705283.png",
    images: [
      "/images/shirt_2_secondary_1788269723492.png",
      "/images/shirt_2_primary_1788269705283.png"
    ],
    colors: [
      { name: "Off White", hex: "#F8F9FA" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Relaxed Streetwear",
    description: "Raw cut hemline and cyber neon graphic back panel for maximum urban impact.",
    stockCount: 40,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    name: "Urban Paradox Studio White Tee",
    slug: "urban-paradox-studio-white-tee",
    category: "T-Shirts",
    price: 899,
    originalPrice: 1599,
    rating: 4.9,
    reviewsCount: 54,
    badge: "Studio Edition",
    discount: "44% OFF",
    image: "/images/tee_urban_paradox.jpg",
    secondaryImage: "/images/shirt_1_primary_1788269664711.png",
    images: [
      "/images/tee_urban_paradox.jpg",
      "/images/shirt_1_primary_1788269664711.png"
    ],
    colors: [
      { name: "Chalk White", hex: "#FFFFFF" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Studio Cut",
    description: "Clean studio white heavyweight 240 GSM cotton tee with architectural typography print.",
    stockCount: 35,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },
  {
    name: "Raw Chalk Japanese Drop-Shoulder Tee",
    slug: "raw-chalk-japanese-drop-shoulder-tee",
    category: "T-Shirts",
    price: 849,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 33,
    badge: "Minimal Drop",
    discount: "43% OFF",
    image: "/images/shirt_1_secondary_1788269686561.png",
    secondaryImage: "/images/tee_urban_paradox.jpg",
    images: [
      "/images/shirt_1_secondary_1788269686561.png",
      "/images/tee_urban_paradox.jpg"
    ],
    colors: [
      { name: "Raw Ecru", hex: "#F4F1EA" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Oversized Drop Shoulder",
    description: "Minimalist drop-shoulder tee with high density kanji print and wide reinforced crew neckline.",
    stockCount: 28,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "T-shirts" }
  },

  // 👔 2. SHIRTS CATEGORY (6 Items - 100% Genuine Button-Down / Resort / Flannel Shirt Images)
  {
    name: "Cuban Collar Olive Linen Resort Shirt",
    slug: "cuban-collar-olive-linen-resort-shirt",
    category: "Shirts",
    price: 1199,
    originalPrice: 1999,
    rating: 4.9,
    reviewsCount: 52,
    badge: "Trending Resort",
    discount: "40% OFF",
    image: "/images/shirt_3_primary_1788269743274.png",
    secondaryImage: "/images/shirt_3_secondary_1788269762352.png",
    images: [
      "/images/shirt_3_primary_1788269743274.png",
      "/images/shirt_3_secondary_1788269762352.png"
    ],
    colors: [
      { name: "Olive Green", hex: "#556B2F" },
      { name: "Sand Ecru", hex: "#D8C7B0" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Boxy Relaxed Resort",
    description: "Breathable pure linen-cotton blend with notch lapel Cuban collar, ideal for casual layering.",
    stockCount: 35,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    name: "Pastel Gingham Cotton Check Shirt",
    slug: "pastel-gingham-cotton-check-shirt",
    category: "Shirts",
    price: 899,
    originalPrice: 1699,
    rating: 4.9,
    reviewsCount: 51,
    badge: "Nashik Store Exclusive",
    discount: "47% OFF",
    image: "/images/shirt_4_primary_1788269780765.png",
    secondaryImage: "/images/shirt_4_secondary_1788269800013.png",
    images: [
      "/images/shirt_4_primary_1788269780765.png",
      "/images/shirt_4_secondary_1788269800013.png"
    ],
    colors: [
      { name: "Pastel Sky Check", hex: "#AEC6CF" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Modern Regular Fit",
    description: "100% combed cotton yarn-dyed check shirt crafted for all-day breathability and clean look.",
    stockCount: 30,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    name: "Monochrome Shadow Stripe Oxford Shirt",
    slug: "monochrome-shadow-stripe-oxford-shirt",
    category: "Shirts",
    price: 1099,
    originalPrice: 1899,
    rating: 4.8,
    reviewsCount: 22,
    badge: "Smart Casual",
    discount: "42% OFF",
    image: "/images/pastel_plaid_flatlay.png",
    secondaryImage: "/images/madras_plaid_shirts.png",
    images: [
      "/images/pastel_plaid_flatlay.png",
      "/images/madras_plaid_shirts.png"
    ],
    colors: [
      { name: "Shadow Stripe", hex: "#2C3E50" }
    ],
    sizes: ["M", "L", "XL"],
    fit: "Relaxed Fit",
    description: "Premium heavy oxford cotton shirt featuring subtle vertical shadow stripes.",
    stockCount: 26,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    name: "Vintage Madras Plaid Flannel Shirt",
    slug: "vintage-madras-plaid-flannel-shirt",
    category: "Shirts",
    price: 949,
    originalPrice: 1699,
    rating: 4.9,
    reviewsCount: 35,
    badge: "Flannel Classic",
    discount: "44% OFF",
    image: "/images/madras_plaid_shirts.png",
    secondaryImage: "/images/shirt_4_primary_1788269780765.png",
    images: [
      "/images/madras_plaid_shirts.png",
      "/images/shirt_4_primary_1788269780765.png"
    ],
    colors: [
      { name: "Multicolor Plaid", hex: "#C0392B" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Regular Overshirt Fit",
    description: "Brushed cotton heavy flannel shirt designed to be worn standalone or layered.",
    stockCount: 22,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    name: "Classic Solid Oxford Cotton Shirt",
    slug: "classic-solid-oxford-cotton-shirt",
    category: "Shirts",
    price: 1049,
    originalPrice: 1799,
    rating: 4.8,
    reviewsCount: 40,
    badge: "Wardrobe Essential",
    discount: "42% OFF",
    image: "/images/solid_shirts_stack.png",
    secondaryImage: "/images/shirt_3_primary_1788269743274.png",
    images: [
      "/images/solid_shirts_stack.png",
      "/images/shirt_3_primary_1788269743274.png"
    ],
    colors: [
      { name: "Crisp Oxford Blue", hex: "#3A75C4" }
    ],
    sizes: ["S", "M", "L", "XL"],
    fit: "Modern Tailored Fit",
    description: "Tailored smart-casual button-down in heavyweight woven cotton with buttoned point collar.",
    stockCount: 32,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },
  {
    name: "Retro Boxy Camp Collar Bowling Shirt",
    slug: "retro-boxy-camp-collar-bowling-shirt",
    category: "Shirts",
    price: 1099,
    originalPrice: 1899,
    rating: 4.7,
    reviewsCount: 34,
    badge: "Retro Cut",
    discount: "42% OFF",
    image: "/images/shirt_4_secondary_1788269800013.png",
    secondaryImage: "/images/pastel_plaid_flatlay.png",
    images: [
      "/images/shirt_4_secondary_1788269800013.png",
      "/images/pastel_plaid_flatlay.png"
    ],
    colors: [
      { name: "Monochrome Bowling", hex: "#222222" }
    ],
    sizes: ["M", "L", "XL"],
    fit: "Boxy Camp Collar",
    description: "Draped twill fabric bowling shirt with retro colorblocking and relaxed drop shoulders.",
    stockCount: 20,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Shirts" }
  },

  // 👖 3. PANTS CATEGORY (6 Items - 100% Genuine Denim, Skater Baggy, Cargo, Carpenter Pants Images)
  {
    name: "Light Wash Baggy Wide-Leg Denim",
    slug: "light-wash-baggy-wide-leg-denim",
    category: "Pants",
    price: 1499,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 67,
    badge: "Trend #1",
    discount: "40% OFF",
    image: "/images/jeans_1_primary_1788269824857.png",
    secondaryImage: "/images/jeans_1_secondary_1788269843731.png",
    images: [
      "/images/jeans_1_primary_1788269824857.png",
      "/images/jeans_1_secondary_1788269843731.png"
    ],
    colors: [
      { name: "Vintage Light Blue", hex: "#7EC0EE" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Extra Wide Baggy Fit",
    description: "Heavyweight 14oz rigid denim cut with high waist and voluminous wide leg skater silhouette.",
    stockCount: 35,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    name: "Obsidian Acid Wash Skate Denim",
    slug: "obsidian-acid-wash-skate-denim",
    category: "Pants",
    price: 1599,
    originalPrice: 2699,
    rating: 4.8,
    reviewsCount: 44,
    badge: "Skate Edition",
    discount: "41% OFF",
    image: "/images/jeans_2_primary_1788269863621.png",
    secondaryImage: "/images/jeans_2_secondary_1788269880248.png",
    images: [
      "/images/jeans_2_primary_1788269863621.png",
      "/images/jeans_2_secondary_1788269880248.png"
    ],
    colors: [
      { name: "Obsidian Acid Wash", hex: "#1C1C1C" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Loose Skate Fit",
    description: "90s inspired acid washed dark denim featuring relaxed thigh room and subtle ankle stack.",
    stockCount: 28,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    name: "Raw Hem Carpenter Baggy Denim",
    slug: "raw-hem-carpenter-baggy-denim",
    category: "Pants",
    price: 1699,
    originalPrice: 2799,
    rating: 4.9,
    reviewsCount: 39,
    badge: "Carpenter Detail",
    discount: "39% OFF",
    image: "/images/jeans_3_primary_1788270097793.png",
    secondaryImage: "/images/jeans_2_secondary_1788269880248.png",
    images: [
      "/images/jeans_3_primary_1788270097793.png",
      "/images/jeans_2_secondary_1788269880248.png"
    ],
    colors: [
      { name: "Vintage Indigo", hex: "#1A3A5C" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Straight Carpenter Baggy",
    description: "Authentic hammer loop and dual utility side pockets with heavy contrast stitching.",
    stockCount: 24,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    name: "Vintage Washed Indigo Baggy Denim",
    slug: "vintage-washed-indigo-baggy-denim",
    category: "Pants",
    price: 1549,
    originalPrice: 2599,
    rating: 4.8,
    reviewsCount: 52,
    badge: "Heritage Wash",
    discount: "40% OFF",
    image: "/images/baggy_jeans_flannel.png",
    secondaryImage: "/images/jeans_1_primary_1788269824857.png",
    images: [
      "/images/baggy_jeans_flannel.png",
      "/images/jeans_1_primary_1788269824857.png"
    ],
    colors: [
      { name: "Mid-Wash Indigo", hex: "#2B4C7E" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Wide Leg",
    description: "Deep indigo vintage wash denim crafted from 100% cotton with classic 5-pocket styling.",
    stockCount: 30,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    name: "Tactical Multi-Pocket Ripstop Cargo Pants",
    slug: "tactical-multi-pocket-ripstop-cargo-pants",
    category: "Pants",
    price: 1399,
    originalPrice: 2299,
    rating: 4.9,
    reviewsCount: 48,
    badge: "Modular Utility",
    discount: "39% OFF",
    image: "/images/pants_tactical_cargo.jpg",
    secondaryImage: "/images/pants_black_baggy.jpg",
    images: [
      "/images/pants_tactical_cargo.jpg",
      "/images/pants_black_baggy.jpg"
    ],
    colors: [
      { name: "Olive & Stealth Black", hex: "#4B5320" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Relaxed Tactical Cargo",
    description: "Durable military ripstop cotton cargo pants with 6 functional flap pockets and modular buckle straps.",
    stockCount: 32,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  },
  {
    name: "Obsidian Washed Baggy Tech Trousers",
    slug: "obsidian-washed-baggy-tech-trousers",
    category: "Pants",
    price: 1449,
    originalPrice: 2399,
    rating: 4.8,
    reviewsCount: 37,
    badge: "Street Essential",
    discount: "40% OFF",
    image: "/images/pants_black_baggy.jpg",
    secondaryImage: "/images/pants_tactical_cargo.jpg",
    images: [
      "/images/pants_black_baggy.jpg",
      "/images/pants_tactical_cargo.jpg"
    ],
    colors: [
      { name: "Washed Obsidian", hex: "#18181B" }
    ],
    sizes: ["30", "32", "34", "36"],
    fit: "Wide-Leg Parachute",
    description: "Wide-leg relaxed streetwear trousers in washed obsidian cotton with cargo buckle details and drawstring waist.",
    stockCount: 26,
    inStock: true,
    virtualTryOn: { enabled: true, garmentType: "Jeans" }
  }
];

const seedDatabase = async (forceReset = false) => {
  try {
    console.log('[Seed] Checking and seeding database...');

    // 1. Seed Admin User
    let admin = await User.findOne({ email: 'admin@brandadda.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Brand Adda Admin',
        email: 'admin@brandadda.com',
        password: 'admin123',
        role: 'admin',
        phone: '+91 98765 43210',
        shippingAddress: {
          street: 'Brand Adda Flagship Studio, College Road',
          city: 'Nashik',
          state: 'Maharashtra',
          pincode: '422005'
        }
      });
      console.log('[Seed] Admin user created: admin@brandadda.com / admin123');
    } else {
      admin.password = 'admin123';
      admin.role = 'admin';
      await admin.save();
    }

    // 2. Seed Customer User
    let customer = await User.findOne({ email: 'customer@brandadda.com' });
    if (!customer) {
      customer = await User.create({
        name: 'Rohan Sharma',
        email: 'customer@brandadda.com',
        password: 'customer123',
        role: 'customer',
        phone: '+91 91234 56789',
        shippingAddress: {
          street: 'Plot 42, Anand Nagar, Gangapur Road',
          city: 'Nashik',
          state: 'Maharashtra',
          pincode: '422013'
        }
      });
      console.log('[Seed] Customer user created: customer@brandadda.com / customer123');
    }

    // 3. Reset / Synchronize Products with 100% Accurate Categorization & Garment Photos
    if (forceReset) {
      await Product.deleteMany({});
      await Product.insertMany(INITIAL_PRODUCTS);
      console.log(`[Seed] Purged and cleanly seeded ${INITIAL_PRODUCTS.length} authentic drops`);
    } else {
      const productCount = await Product.countDocuments();
      if (productCount === 0) {
        await Product.insertMany(INITIAL_PRODUCTS);
        console.log(`[Seed] Seeded ${INITIAL_PRODUCTS.length} authentic drops`);
      }
    }

    // 4. Seed initial sample order for customer if no orders exist
    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      await Order.create({
        orderNumber: 'BA-2026-8812',
        user: customer._id,
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        shippingAddress: customer.shippingAddress,
        items: [
          {
            productId: 'p1',
            name: 'Japanese Typo Oversized Tee',
            price: 799,
            quantity: 1,
            size: 'L',
            color: 'Beige Sand',
            image: '/images/shirt_1_primary_1788269664711.png'
          },
          {
            productId: 'p13',
            name: 'Light Wash Baggy Wide-Leg Denim',
            price: 1499,
            quantity: 1,
            size: '32',
            color: 'Vintage Light Blue',
            image: '/images/jeans_1_primary_1788269824857.png'
          }
        ],
        subtotal: 2298,
        shippingFee: 0,
        discount: 200,
        totalAmount: 2098,
        paymentMethod: 'upi',
        paymentStatus: 'completed',
        orderStatus: 'Placed',
        timeline: [
          {
            status: 'Placed',
            timestamp: new Date(Date.now() - 3600000 * 4),
            note: 'Order placed successfully by customer via UPI'
          },
          {
            status: 'Processing',
            timestamp: new Date(Date.now() - 3600000 * 2),
            note: 'Quality inspection passed at Nashik fulfillment hub'
          }
        ]
      });
      console.log('[Seed] Sample order seeded for demo user');
    }

    console.log('[Seed] Database initialization complete!');
  } catch (error) {
    console.error('[Seed Error] Failed to seed database:', error.message);
  }
};

module.exports = seedDatabase;
