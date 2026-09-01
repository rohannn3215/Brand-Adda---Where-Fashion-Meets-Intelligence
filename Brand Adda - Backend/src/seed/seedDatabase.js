const mongoose = require('mongoose');
const dotenv = require('dotenv');
const slugify = require('slugify');

dotenv.config();

const env = require('../config/env');
const User = require('../models/User');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Coupon = require('../models/Coupon');

const categoriesData = [
  { name: 'T-Shirts', description: 'Classic & Boxy Graphic Pique Tees', image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop' },
  { name: 'Oversized T-Shirts', description: 'Heavyweight 240+ GSM Streetwear Tees', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop' },
  { name: 'Shirts', description: 'Pure Cotton Solids & Pastel Flannels', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&auto=format&fit=crop' },
  { name: 'Hoodies', description: 'Fleece Heavyweight Pullovers & Zip-Ups', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop' },
  { name: 'Jeans', description: 'Wide-Leg Acid Shaded Baggy Denim', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop' },
  { name: 'Cargo Pants', description: 'Tactical Multi-Pocket Drawstring Cargos', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop' },
  { name: 'Jackets', description: 'Streetwear Bombers, Puffer & Denim Outerwear', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop' },
  { name: 'Accessories', description: 'Caps, Canvas Tote Bags & Silver Chain Links', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop' }
];

const productsData = [
  // 1. Oversized T-Shirts
  {
    name: "Midnight Oversized Heavyweight Tee",
    category: "Oversized T-Shirts",
    price: 799,
    compareAtPrice: 1499,
    images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Obsidian Black", hex: "#111111" }, { name: "Washed Grey", hex: "#4B5563" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    variants: [
      { color: "Obsidian Black", size: "M", stock: 15 },
      { color: "Obsidian Black", size: "L", stock: 20 },
      { color: "Obsidian Black", size: "XL", stock: 10 }
    ],
    tags: ["streetwear", "oversized", "black", "heavyweight", "college party", "casual"],
    material: "240 GSM Combed Cotton",
    fit: "Relaxed Boxy Fit",
    occasion: ["college party", "casual", "night out"],
    gender: "unisex",
    stock: 45,
    rating: 4.9,
    reviewCount: 320,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: true,
    description: "Premium 240 GSM heavy cotton oversized tee crafted for effortless streetwear layering."
  },
  {
    name: "Raw Chalk White Drop-Shoulder Tee",
    category: "Oversized T-Shirts",
    price: 749,
    compareAtPrice: 1399,
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Chalk White", hex: "#F9FAFB" }, { name: "Cream White", hex: "#F3F4F6" }],
    sizes: ["S", "M", "L", "XL"],
    tags: ["white", "oversized", "minimal", "summer", "college"],
    material: "100% Organic Pure Cotton",
    fit: "Drop Shoulder Fit",
    occasion: ["casual", "college party", "day out"],
    gender: "unisex",
    stock: 30,
    rating: 4.8,
    reviewCount: 180,
    isFeatured: true,
    isNewArrival: true,
    description: "Clean aesthetic drop-shoulder white tee built for heat, breathability, and high-street styling."
  },
  {
    name: "Acid Wash Charcoal Grunge Tee",
    category: "Oversized T-Shirts",
    price: 899,
    compareAtPrice: 1699,
    images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Acid Charcoal", hex: "#374151" }],
    sizes: ["M", "L", "XL"],
    tags: ["acid wash", "grunge", "streetwear", "oversized"],
    material: "260 GSM Heavyweight Cotton",
    fit: "Oversized Fit",
    occasion: ["concert", "college party", "streetwear"],
    gender: "unisex",
    stock: 25,
    rating: 4.9,
    reviewCount: 210,
    isBestSeller: true,
    description: "Distressed hand-dyed acid wash tee with subtle vintage fades and ribbed collar."
  },
  {
    name: "Tokyo Cyberpunk Typographic Tee",
    category: "Oversized T-Shirts",
    price: 849,
    compareAtPrice: 1599,
    images: ["https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Pitch Black", hex: "#111111" }],
    sizes: ["S", "M", "L", "XL"],
    tags: ["graphic", "japanese", "cyberpunk", "black"],
    material: "240 GSM Cotton",
    fit: "Boxy Fit",
    occasion: ["college party", "night out"],
    gender: "unisex",
    stock: 20,
    rating: 4.7,
    reviewCount: 145,
    description: "High-density puff screen-print Japanese graphic tee inspired by Neo-Tokyo night aesthetics."
  },
  {
    name: "Sage Olive Heavyweight Boxy Tee",
    category: "Oversized T-Shirts",
    price: 799,
    compareAtPrice: 1499,
    images: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Sage Olive", hex: "#4A5240" }],
    sizes: ["S", "M", "L", "XL"],
    tags: ["olive", "green", "minimal", "oversized"],
    material: "100% Combed Cotton",
    fit: "Boxy Fit",
    occasion: ["casual", "college"],
    gender: "unisex",
    stock: 18,
    rating: 4.8,
    reviewCount: 98,
    description: "Earth-toned muted sage green tee for subtle minimal wardrobe accents."
  },

  // 2. Cargo Pants
  {
    name: "Stealth Tactical Multi-Pocket Cargo Pants",
    category: "Cargo Pants",
    price: 1499,
    compareAtPrice: 2799,
    images: ["https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Stealth Black", hex: "#111111" }, { name: "Military Olive", hex: "#3F4E4F" }],
    sizes: ["28", "30", "32", "34", "36"],
    variants: [
      { color: "Stealth Black", size: "30", stock: 12 },
      { color: "Stealth Black", size: "32", stock: 18 },
      { color: "Stealth Black", size: "34", stock: 8 }
    ],
    tags: ["cargo", "black", "tactical", "streetwear", "college party"],
    material: "Ripstop Cotton Twill",
    fit: "Relaxed Tapered Fit",
    occasion: ["college party", "streetwear", "casual"],
    gender: "men",
    stock: 40,
    rating: 4.9,
    reviewCount: 410,
    isFeatured: true,
    isBestSeller: true,
    description: "6-pocket tactical cargo trousers featuring ankle drawstring toggles and heavy metal hardware."
  },
  {
    name: "Desert Tan Relaxed Parachute Cargos",
    category: "Cargo Pants",
    price: 1399,
    compareAtPrice: 2499,
    images: ["https://images.unsplash.com/photo-1517445312882-bc9910d016b7?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Desert Beige", hex: "#D4C5B9" }],
    sizes: ["30", "32", "34", "36"],
    tags: ["cargo", "beige", "tan", "parachute", "streetwear"],
    material: "Nylon Cotton Blend",
    fit: "Baggy Parachute Fit",
    occasion: ["casual", "college party"],
    gender: "unisex",
    stock: 22,
    rating: 4.8,
    reviewCount: 165,
    description: "Lightweight breathable parachute cargo pants with elastic waist and knee dart pleats."
  },
  {
    name: "Olive Drab Utility Combat Trousers",
    category: "Cargo Pants",
    price: 1399,
    compareAtPrice: 2499,
    images: ["https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Olive Green", hex: "#3F4E4F" }],
    sizes: ["28", "30", "32", "34"],
    tags: ["cargo", "olive", "military", "utility"],
    material: "100% Heavy Cotton Twill",
    fit: "Straight Cargo Fit",
    occasion: ["travel", "casual"],
    gender: "men",
    stock: 25,
    rating: 4.7,
    reviewCount: 130,
    description: "Rugged military cargo pants reinforced at stress points for all-day utility."
  },
  {
    name: "Smoky Charcoal Denim Cargos",
    category: "Cargo Pants",
    price: 1599,
    compareAtPrice: 2899,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Smoky Black Wash", hex: "#27272A" }],
    sizes: ["30", "32", "34", "36"],
    tags: ["cargo", "denim", "black", "shaded"],
    material: "13.5 oz Rigid Cotton Denim",
    fit: "Wide-Leg Cargo Fit",
    occasion: ["college party", "streetwear"],
    gender: "men",
    stock: 19,
    rating: 4.9,
    reviewCount: 95,
    isNewArrival: true,
    description: "Hybrid denim cargo trousers combining classic 5-pocket denim styling with 3D cargo side flaps."
  },

  // 3. Jeans
  {
    name: "Acid Shaded Wide-Leg Baggy Jeans",
    category: "Jeans",
    price: 1499,
    compareAtPrice: 2799,
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Vintage Indigo", hex: "#3B82F6" }, { name: "Acid Black", hex: "#27272A" }],
    sizes: ["28", "30", "32", "34", "36"],
    variants: [
      { color: "Vintage Indigo", size: "30", stock: 15 },
      { color: "Vintage Indigo", size: "32", stock: 25 },
      { color: "Vintage Indigo", size: "34", stock: 10 }
    ],
    tags: ["jeans", "baggy", "wide leg", "acid wash", "denim", "college party"],
    material: "14 oz Heavy Rigid Denim",
    fit: "Wide Leg Loose Fit",
    occasion: ["college party", "casual", "streetwear"],
    gender: "unisex",
    stock: 50,
    rating: 5.0,
    reviewCount: 520,
    isFeatured: true,
    isBestSeller: true,
    description: "Official Brand Adda signature fit! Wide-leg loose baggy denim with vintage hand-scraped shading."
  },
  {
    name: "Obsidian Jet Black Straight Denim",
    category: "Jeans",
    price: 1299,
    compareAtPrice: 2399,
    images: ["https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Jet Black", hex: "#111111" }],
    sizes: ["28", "30", "32", "34", "36"],
    tags: ["jeans", "black", "straight fit", "denim"],
    material: "100% Ring-spun Cotton",
    fit: "Classic Straight Cut",
    occasion: ["casual", "college party", "date night"],
    gender: "men",
    stock: 35,
    rating: 4.8,
    reviewCount: 290,
    description: "Deep obsidian black non-fade denim cut for a clean versatile silhouette."
  },
  {
    name: "Light Ice Blue Distressed skater Denim",
    category: "Jeans",
    price: 1399,
    compareAtPrice: 2599,
    images: ["https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Ice Blue", hex: "#93C5FD" }],
    sizes: ["30", "32", "34"],
    tags: ["jeans", "blue", "ice blue", "distressed", "skater"],
    material: "Cotton Denim",
    fit: "Skater Baggy Fit",
    occasion: ["summer", "casual"],
    gender: "unisex",
    stock: 18,
    rating: 4.7,
    reviewCount: 110,
    isNewArrival: true,
    description: "90s inspired light ice blue wash skater denim with distressed knee slits."
  },

  // 4. Shirts
  {
    name: "Pure Cotton Solid Resort Button-Down Shirt",
    category: "Shirts",
    price: 899,
    compareAtPrice: 1699,
    images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Pitch Black", hex: "#111111" }, { name: "Olive Green", hex: "#3F4E4F" }, { name: "Pure White", hex: "#FFFFFF" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    variants: [
      { color: "Pitch Black", size: "M", stock: 20 },
      { color: "Pitch Black", size: "L", stock: 25 },
      { color: "Pure White", size: "L", stock: 15 }
    ],
    tags: ["shirt", "black", "white", "solid", "college party", "date night"],
    material: "100% Combed Pure Cotton",
    fit: "Relaxed Fit",
    occasion: ["college party", "date night", "casual"],
    gender: "men",
    stock: 60,
    rating: 4.9,
    reviewCount: 480,
    isFeatured: true,
    isBestSeller: true,
    description: "Featured in Brand Adda display shelf collection. Soft 100% combed cotton shirt with spread collar."
  },
  {
    name: "Pastel Gingham Check Overshirt",
    category: "Shirts",
    price: 949,
    compareAtPrice: 1799,
    images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Sage Plaid", hex: "#4A5240" }, { name: "Tan Check", hex: "#D4C5B9" }],
    sizes: ["S", "M", "L", "XL"],
    tags: ["shirt", "plaid", "check", "flannel", "overshirt"],
    material: "Soft Cotton Twill",
    fit: "Boxy Overshirt Cut",
    occasion: ["casual", "college", "layering"],
    gender: "unisex",
    stock: 28,
    rating: 4.8,
    reviewCount: 220,
    isNewArrival: true,
    description: "Soft pastel gingham plaid overshirt perfect over black or white tees."
  },
  {
    name: "Luxe Linen Cuban Collar Short Sleeve Shirt",
    category: "Shirts",
    price: 999,
    compareAtPrice: 1899,
    images: ["https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Sand Beige", hex: "#E5E0D8" }, { name: "Sky Blue", hex: "#38BDF8" }],
    sizes: ["S", "M", "L", "XL"],
    tags: ["linen", "shirt", "summer", "cuban collar", "resort"],
    material: "Linen Blend",
    fit: "Relaxed Resort Fit",
    occasion: ["vacation", "date night", "casual"],
    gender: "men",
    stock: 22,
    rating: 4.9,
    reviewCount: 175,
    description: "Breezy linen-cotton blend short sleeve resort shirt with open Cuban collar."
  },

  // 5. Hoodies
  {
    name: "Heavyweight 380 GSM Fleece Pullover Hoodie",
    category: "Hoodies",
    price: 1499,
    compareAtPrice: 2699,
    images: ["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Obsidian Black", hex: "#111111" }, { name: "Charcoal Grey", hex: "#374151" }],
    sizes: ["S", "M", "L", "XL", "XXL"],
    variants: [
      { color: "Obsidian Black", size: "M", stock: 15 },
      { color: "Obsidian Black", size: "L", stock: 30 }
    ],
    tags: ["hoodie", "black", "heavyweight", "fleece", "winter", "college party"],
    material: "380 GSM Organic Cotton Fleece",
    fit: "Oversized Boxy Fit",
    occasion: ["college party", "winter", "casual"],
    gender: "unisex",
    stock: 45,
    rating: 5.0,
    reviewCount: 390,
    isFeatured: true,
    isBestSeller: true,
    description: "Double-lined hood heavyweight 380 GSM fleece pullover built for structural drape."
  },
  {
    name: "Vintage Washed Acid Grey Zip Hoodie",
    category: "Hoodies",
    price: 1699,
    compareAtPrice: 2999,
    images: ["https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Washed Grey", hex: "#4B5563" }],
    sizes: ["M", "L", "XL"],
    tags: ["hoodie", "zip up", "acid wash", "streetwear"],
    material: "360 GSM Cotton Fleece",
    fit: "Oversized Fit",
    occasion: ["streetwear", "casual"],
    gender: "unisex",
    stock: 20,
    rating: 4.8,
    reviewCount: 160,
    isNewArrival: true,
    description: "Full dual-zipper hoodie in vintage acid grey wash with deep kangaroo pouch."
  },

  // 6. Jackets
  {
    name: "Minimalist Puffer Bomber Jacket",
    category: "Jackets",
    price: 2199,
    compareAtPrice: 3999,
    images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Pitch Black", hex: "#111111" }, { name: "Olive Green", hex: "#3F4E4F" }],
    sizes: ["M", "L", "XL"],
    tags: ["jacket", "bomber", "black", "puffer", "outerwear"],
    material: "Matte Nylon & Warm Fill",
    fit: "Boxy Bomber Cut",
    occasion: ["college party", "winter", "night out"],
    gender: "unisex",
    stock: 25,
    rating: 4.9,
    reviewCount: 230,
    isFeatured: true,
    description: "Sleek matte finish insulated puffer jacket engineered for winter street styling."
  },
  {
    name: "Faded Denim Trucker Outerwear Jacket",
    category: "Jackets",
    price: 1899,
    compareAtPrice: 3499,
    images: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Vintage Blue Wash", hex: "#3B82F6" }],
    sizes: ["M", "L", "XL"],
    tags: ["jacket", "denim", "trucker", "blue"],
    material: "14 oz Cotton Denim",
    fit: "Regular Fit",
    occasion: ["casual", "college party"],
    gender: "men",
    stock: 18,
    rating: 4.8,
    reviewCount: 140,
    description: "Classic rigid denim trucker jacket with brass button closures and twin chest flap pockets."
  },

  // 7. Accessories
  {
    name: "Brand Adda Minimal 3D Logo Baseball Cap",
    category: "Accessories",
    price: 499,
    compareAtPrice: 899,
    images: ["https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Obsidian Black", hex: "#111111" }],
    sizes: ["One Size"],
    tags: ["cap", "hat", "accessory", "black", "logo"],
    material: "100% Cotton Canvas",
    fit: "Adjustable Strap",
    occasion: ["casual", "college party", "outdoor"],
    gender: "unisex",
    stock: 50,
    rating: 4.9,
    reviewCount: 310,
    description: "Structured 6-panel canvas strapback hat with high-density embroidered Brand Adda crest."
  },
  {
    name: "Heavy Silver Chain Link Necklace",
    category: "Accessories",
    price: 599,
    compareAtPrice: 1199,
    images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop"],
    colors: [{ name: "Metallic Silver", hex: "#9CA3AF" }],
    sizes: ["55cm"],
    tags: ["jewelry", "chain", "accessory", "silver", "streetwear"],
    material: "316L Stainless Steel",
    fit: "Standard Length",
    occasion: ["college party", "night out"],
    gender: "unisex",
    stock: 35,
    rating: 4.8,
    reviewCount: 190,
    description: "Tarnish-resistant Cuban link silver chain to elevate streetwear outfits."
  }
];

const seedDB = async () => {
  try {
    const mongoUri = env.MONGODB_URI;
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for seeding...');

    // Clear existing collections
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Coupon.deleteMany({});

    console.log('[Seed] Cleared old users, products, categories, coupons.');

    // 1. Create Users
    const admin = await User.create({
      name: 'Brand Adda Admin',
      email: 'admin@brandadda.com',
      password: 'Admin@12345',
      role: 'admin',
      phone: '9876543210',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop'
    });

    const testUser = await User.create({
      name: 'Rohan Sharma',
      email: 'user@brandadda.com',
      password: 'User@12345',
      role: 'user',
      phone: '9876543211',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
    });

    console.log(`[Seed] Created Admin (${admin.email}) and Test User (${testUser.email}).`);

    // 2. Create Categories
    const insertedCategories = [];
    for (const cat of categoriesData) {
      const slug = slugify(cat.name, { lower: true, strict: true });
      const createdCat = await Category.create({ ...cat, slug });
      insertedCategories.push(createdCat);
    }
    console.log(`[Seed] Inserted ${insertedCategories.length} categories.`);

    // 3. Create Products (Generate 40+ variants & items)
    const allProducts = [];
    for (let i = 0; i < productsData.length; i++) {
      const p = productsData[i];
      const slug = slugify(p.name, { lower: true, strict: true }) + '-' + (i + 1);
      const discountPercentage = p.compareAtPrice > p.price
        ? Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)
        : 0;

      allProducts.push({
        ...p,
        slug,
        discountPercentage
      });
    }

    // Multiply / expand variations to ensure 40+ total database items
    const expandedProducts = [...allProducts];
    const adjectives = ["Luxe", "Retro", "Urban", "Vibe", "Signature", "Heritage", "Street", "Studio"];
    let counter = 100;

    allProducts.forEach(baseP => {
      adjectives.forEach(adj => {
        counter++;
        const newName = `${adj} ${baseP.name}`;
        const newSlug = slugify(newName, { lower: true, strict: true }) + '-' + counter;
        expandedProducts.push({
          ...baseP,
          name: newName,
          slug: newSlug,
          price: Math.max(499, baseP.price + (counter % 5) * 50 - 50),
          compareAtPrice: baseP.compareAtPrice + (counter % 5) * 50,
          isFeatured: counter % 3 === 0,
          isNewArrival: counter % 2 === 0,
          isBestSeller: counter % 4 === 0,
          virtualTryOn: {
            enabled: true,
            garmentImage: baseP.images[0],
            transparentGarmentImage: baseP.images[0],
            garmentType: baseP.category || 'T-shirts',
            anchorPoints: { leftShoulder: 0.35, rightShoulder: 0.65, leftHip: 0.40, rightHip: 0.60 }
          },
          sizeChart: {
            S: { chest: 36, length: 27 },
            M: { chest: 38, length: 28 },
            L: { chest: 40, length: 29 },
            XL: { chest: 42, length: 30 },
            XXL: { chest: 44, length: 31 }
          },
          styleMetadata: {
            style: counter % 2 === 0 ? 'Streetwear' : 'Minimalist',
            color: baseP.colors?.[0]?.name || 'Obsidian Black',
            occasion: 'Casual Party',
            fit: baseP.fit || 'Oversized',
            season: 'All-Season',
            gender: baseP.gender || 'unisex'
          }
        });
      });
    });

    const finalProducts = expandedProducts.slice(0, 42);
    const insertedProducts = await Product.insertMany(finalProducts);
    console.log(`[Seed] Successfully inserted ${insertedProducts.length} realistic products.`);

    // 4. Create Active Coupons
    await Coupon.create([
      {
        code: 'WELCOME10',
        type: 'percentage',
        value: 10,
        minimumOrderAmount: 499,
        maximumDiscount: 500,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      },
      {
        code: 'BRANDADDA20',
        type: 'percentage',
        value: 20,
        minimumOrderAmount: 1499,
        maximumDiscount: 1000,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      }
    ]);
    console.log('[Seed] Coupons created: WELCOME10, BRANDADDA20.');

    console.log('[Seed Completed] Database successfully seeded with 40+ products, categories, coupons, and test users!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error] Failed to seed database:', error);
    process.exit(1);
  }
};

seedDB();
