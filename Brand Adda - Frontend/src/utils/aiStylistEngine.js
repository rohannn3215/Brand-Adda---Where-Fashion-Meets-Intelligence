import { PRODUCTS } from '../data/products.js';

/**
 * Items that Brand Adda strictly does NOT carry in its portal catalogue.
 * Brand Adda is an exclusive Indian streetwear house manufacturing only:
 * 1. Heavyweight Oversized T-Shirts (240-260 GSM combed cotton)
 * 2. Cuban Collar Resort & Oxford Shirts
 * 3. 14oz Rigid Baggy Skate Denim & Tactical Cargo Pants
 */
export const UNSUPPORTED_GARMENTS = {
  // Footwear
  "shoe": "Footwear (Shoes / Sneakers)",
  "shoes": "Footwear (Shoes / Sneakers)",
  "sneaker": "Sneakers & Athletic Kicks",
  "sneakers": "Sneakers & Athletic Kicks",
  "boot": "Boots & Leather Footwear",
  "boots": "Boots & Leather Footwear",
  "footwear": "Footwear & Shoes",
  "sandal": "Sandals & Slides",
  "sandals": "Sandals & Slides",
  "slide": "Slides & Sliders",
  "slides": "Slides & Sliders",
  "heel": "High Heels",
  "heels": "High Heels",
  "loafer": "Loafers & Formal Shoes",
  "loafers": "Loafers & Formal Shoes",
  "chappal": "Chappals & Slippers",
  "slippers": "Slippers & Footwear",

  // Outerwear & Heavy Winterwear
  "jacket": "Jackets & Outerwear",
  "jackets": "Jackets & Outerwear",
  "leather jacket": "Leather Jackets",
  "denim jacket": "Denim Jackets",
  "bomber": "Bomber Jackets",
  "bomber jacket": "Bomber Jackets",
  "puffer": "Puffer Jackets & Parkas",
  "puffer jacket": "Puffer Jackets",
  "coat": "Overcoats & Trench Coats",
  "overcoat": "Overcoats",
  "windbreaker": "Windbreakers",

  // Formalwear
  "blazer": "Formal Blazers",
  "blazers": "Formal Blazers",
  "suit": "Formal Suits & Tuxedos",
  "suits": "Formal Suits & Tuxedos",
  "tuxedo": "Formal Tuxedos",
  "tie": "Neckties & Bowties",
  "bowtie": "Bowties",
  "waistcoat": "Formal Waistcoats",

  // Knitwear & Sweatshirts
  "hoodie": "Hoodies & Sweatshirts",
  "hoodies": "Hoodies & Sweatshirts",
  "sweatshirt": "Sweatshirts & Pullovers",
  "sweatshirts": "Sweatshirts & Pullovers",
  "sweater": "Sweaters & Knitwear",
  "sweaters": "Sweaters & Knitwear",
  "cardigan": "Cardigans",
  "pullover": "Pullovers & Sweaters",

  // Traditional & Ethnic Indian Wear
  "kurta": "Traditional Kurtas",
  "kurtas": "Traditional Kurtas",
  "saree": "Traditional Sarees",
  "sarees": "Traditional Sarees",
  "lehenga": "Ethnic Lehengas",
  "sherwani": "Formal Sherwanis",
  "ethnic": "Traditional Indian Ethnic Wear",
  "dhoti": "Dhotis & Traditional Wear",
  "kurti": "Kurtis & Ethnic Tops",

  // Non-portal Bottoms & Dresses
  "dress": "Dresses & Gowns",
  "dresses": "Dresses & Gowns",
  "gown": "Evening Gowns",
  "skirt": "Skirts",
  "skirts": "Skirts",
  "short": "Shorts & Bermudas",
  "shorts": "Shorts & Bermudas",
  "tracksuit": "Full Tracksuits",
  "swimsuit": "Swimwear & Bikinis",
  "bikini": "Swimwear",
  "innerwear": "Underwear & Innerwear",

  // Accessories
  "watch": "Watches & Timepieces",
  "watches": "Watches & Timepieces",
  "cap": "Caps & Headwear",
  "caps": "Caps & Headwear",
  "hat": "Hats & Headwear",
  "hats": "Hats & Headwear",
  "sunglasses": "Sunglasses & Shades",
  "shades": "Sunglasses & Eyewear",
  "glasses": "Eyewear",
  "perfume": "Fragrances & Perfumes",
  "cologne": "Fragrances & Perfumes",
  "belt": "Belts & Leather Goods",
  "wallet": "Wallets & Cardholders",
  "jewelry": "Jewelry & Chains"
};

/**
 * Check if the query asks for something Brand Adda does NOT carry.
 */
export function checkUnsupportedGarment(query) {
  const q = (query || '').toLowerCase();
  
  // Multi-word phrases first
  const multiWords = [
    "leather jacket", "denim jacket", "bomber jacket", "puffer jacket",
    "formal suit", "high heels", "trench coat"
  ];
  for (const mw of multiWords) {
    if (q.includes(mw)) return UNSUPPORTED_GARMENTS[mw];
  }

  // Individual tokens
  const tokens = q.replace(/[^a-zA-Z\s]/g, ' ').split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    if (UNSUPPORTED_GARMENTS[token]) {
      return UNSUPPORTED_GARMENTS[token];
    }
  }

  return null;
}

/**
 * Extract intent filters from user query
 */
export function extractStyleIntent(query) {
  const q = (query || '').toLowerCase();

  // Budget extraction
  let budget = null;
  const budgetMatch = q.match(/(?:under|below|less\s+than|budget\s*(?:of|is|:)?)\s*(?:₹|rs\.?|inr)?\s*(\d{3,5})/i) ||
                      q.match(/(?:₹|rs\.?)\s*(\d{3,5})/i) ||
                      q.match(/\b(\d{3,5})\b/);
  if (budgetMatch) {
    const val = parseInt(budgetMatch[1], 10);
    if (val >= 400 && val <= 10000) {
      budget = val;
    }
  }

  // Colors
  const knownColors = [
    { key: 'black', labels: ['black', 'onyx', 'midnight', 'noir', 'dark', 'charcoal', 'stealth'] },
    { key: 'white', labels: ['white', 'cream', 'chalk', 'ecru', 'ivory', 'light'] },
    { key: 'olive', labels: ['olive', 'green', 'army', 'khaki'] },
    { key: 'blue', labels: ['blue', 'indigo', 'ice blue', 'navy', 'denim', 'sky'] },
    { key: 'beige', labels: ['beige', 'sand', 'tan', 'brown'] },
    { key: 'pastel', labels: ['pastel', 'gingham', 'plaid', 'check'] }
  ];

  const matchedColors = [];
  knownColors.forEach(c => {
    if (c.labels.some(l => q.includes(l))) {
      matchedColors.push(c.key);
    }
  });

  // Occasion
  let occasion = 'streetwear';
  if (q.includes('fest') || q.includes('festival') || q.includes('college fest')) occasion = 'college fest';
  else if (q.includes('party') || q.includes('club') || q.includes('night out') || q.includes('rave')) occasion = 'party';
  else if (q.includes('date') || q.includes('dinner') || q.includes('romantic')) occasion = 'date night';
  else if (q.includes('college') || q.includes('campus') || q.includes('uni') || q.includes('class')) occasion = 'college casual';
  else if (q.includes('office') || q.includes('work') || q.includes('formal') || q.includes('meeting') || q.includes('smart')) occasion = 'smart casual';
  else if (q.includes('summer') || q.includes('beach') || q.includes('vacation') || q.includes('resort') || q.includes('trip')) occasion = 'resort vacation';

  // Specific desires
  const wantsShirt = q.includes('shirt') && !q.includes('t-shirt') && !q.includes('tee');
  const wantsTee = q.includes('tee') || q.includes('t-shirt') || q.includes('tshirt');
  const wantsCargo = q.includes('cargo') || q.includes('tactical') || q.includes('parachute');
  const wantsDenim = q.includes('denim') || q.includes('jean') || q.includes('jeans');

  const vibes = [];
  if (q.includes('oversized') || q.includes('drop shoulder')) vibes.push('oversized');
  if (q.includes('baggy') || q.includes('wide leg') || q.includes('skate')) vibes.push('baggy');
  if (q.includes('acid wash') || q.includes('vintage') || q.includes('washed')) vibes.push('vintage');
  if (q.includes('linen') || q.includes('resort') || q.includes('cuban')) vibes.push('linen');
  if (q.includes('cargo') || q.includes('parachute') || q.includes('tactical')) vibes.push('tactical');
  if (q.includes('cyberpunk') || q.includes('anime') || q.includes('graphic')) vibes.push('graphic');
  if (q.includes('minimal') || q.includes('clean') || q.includes('simple')) vibes.push('minimal');

  return {
    budget,
    colors: matchedColors,
    occasion,
    vibes,
    wantsShirt,
    wantsTee,
    wantsCargo,
    wantsDenim,
    rawQuery: query
  };
}

/**
 * Score a product based on user intent
 */
function scoreProduct(product, intent) {
  let score = 50;
  const pName = (product.name || '').toLowerCase();
  const pDesc = (product.description || '').toLowerCase();
  const pFit = (product.fit || '').toLowerCase();
  const pColors = (product.colors || []).map(c => (c.name || '').toLowerCase()).join(' ');
  const pCategory = (product.category || '').toLowerCase();

  // Category matching
  if (intent.wantsShirt && pCategory.includes('shirt') && !pCategory.includes('t-shirt')) score += 40;
  if (intent.wantsTee && (pCategory.includes('t-shirt') || pCategory.includes('tee'))) score += 40;
  if (intent.wantsCargo && (pName.includes('cargo') || pName.includes('trousers') || pDesc.includes('cargo'))) score += 45;
  if (intent.wantsDenim && (pName.includes('denim') || pDesc.includes('denim'))) score += 45;

  // Color matches
  intent.colors.forEach(col => {
    if (pColors.includes(col) || pName.includes(col)) score += 35;
    else if (pDesc.includes(col)) score += 20;
  });

  // Vibe matches
  intent.vibes.forEach(v => {
    if (pName.includes(v) || pFit.includes(v)) score += 30;
    else if (pDesc.includes(v)) score += 15;
  });

  // Occasion heuristics
  if (intent.occasion === 'college fest') {
    if (pName.includes('cyber') || pName.includes('acid') || pName.includes('typo') || pName.includes('skate') || pName.includes('cargo')) {
      score += 30;
    }
  } else if (intent.occasion === 'date night') {
    if (pCategory.includes('shirt') || pName.includes('linen') || pName.includes('cuban') || pName.includes('oxford')) {
      score += 40;
    }
  } else if (intent.occasion === 'party') {
    if (pColors.includes('black') || pName.includes('cyber') || pName.includes('acid') || pName.includes('carpenter')) {
      score += 25;
    }
  } else if (intent.occasion === 'resort vacation') {
    if (pName.includes('linen') || pName.includes('cuban') || pName.includes('gingham') || pName.includes('light wash')) {
      score += 45;
    }
  }

  // Budget bonus
  if (intent.budget && product.price <= intent.budget) {
    score += 20;
  }

  score += (product.rating || 4.5) * 4;
  return score;
}

function getDefaultOutfit(allProducts) {
  const top = allProducts.find(p => p.category === 'T-Shirts') || allProducts[0];
  const bottom = allProducts.find(p => p.category === 'Pants' || p.category === 'Jeans') || allProducts[12] || allProducts[1];
  const totalPrice = (top?.price || 799) + (bottom?.price || 1499);
  const originalPrice = (top?.originalPrice || 1499) + (bottom?.originalPrice || 2499);
  return {
    title: "Cyberfest Noir • Signature Drop",
    top,
    bottom,
    totalPrice,
    originalPrice,
    savings: originalPrice - totalPrice,
    budget: 2000,
    budgetUnder: 2000 - totalPrice,
    matchScore: 98
  };
}

/**
 * Handle conversational discussions (Sizing, GSM, styling advice, greetings)
 */
function handleConversationalQuery(query, allProducts, currentOutfit) {
  const q = (query || '').toLowerCase().trim();
  const safeOutfit = currentOutfit || getDefaultOutfit(allProducts);

  // 1. Greetings
  if (/^(hi|hello|hey|yo|namaste|sup|good morning|good evening|good afternoon)\b/i.test(q) && q.length < 25) {
    return {
      success: true,
      isConversational: true,
      reply: `Yo! 👋 I'm **Aria**, your AI Fashion Director at Brand Adda.\n\nI can style custom streetwear fits, balance your budget, recommend sizes for your height & weight, or curate looks for any upcoming occasion (college fest, party, date night, campus drop).\n\nWhat kind of look are you putting together today?`,
      outfit: safeOutfit,
      recommendations: allProducts.slice(0, 4),
      suggestions: [
        "🎓 College fest outfit under ₹2000 in black",
        "🌴 Cuban collar linen resort shirt for date night",
        "🛹 14oz Baggy skate denim & vintage boxy tee",
        "📏 Sizing advice for my height and weight"
      ]
    };
  }

  // 2. Sizing and Fit Queries (Ensure it doesn't match on "outfit")
  const isSizing = (/\b(size|sizing|what size|my size|measurements?|height|weight)\b/i.test(q) || 
                   (/\b(fit|fits|fitted)\b/i.test(q) && !q.includes('outfit'))) &&
                   !q.includes('fest') && !q.includes('party') && !q.includes('under');

  if (isSizing) {
    // Extract numbers if present
    let sizeRec = "L (Oversized Streetwear Fit)";
    const hMatch = q.match(/(\d{3})\s*cm/i) || q.match(/([56])['’](\d{1,2})?/);
    
    if (hMatch) {
      const h = parseInt(hMatch[1], 10);
      if (h < 168) sizeRec = "M for a relaxed drape (or S for regular fit)";
      else if (h <= 180) sizeRec = "L for the signature drop-shoulder street drape";
      else sizeRec = "XL for true voluminous streetwear drape";
    }

    return {
      success: true,
      isConversational: true,
      reply: `📏 **Brand Adda Sizing & Fit Intelligence**:\n\nBased on your specs, we recommend **Size ${sizeRec}**.\n\n• **T-Shirts**: Designed with an intentional **2-inch drop shoulder** and boxy torso. If you prefer a loose relaxed silhouette, order **true to size**. For a standard tailored look, size down by one.\n• **Pants / Denim**: Cut with high-rise waist and wide 10.5-inch leg openings. Order your standard waist size (30, 32, 34, 36) — the legs are pre-engineered with natural stacking.\n\nWould you like me to open the 3D AR Fitting Room for you to preview?`,
      outfit: safeOutfit,
      recommendations: allProducts.slice(0, 4),
      suggestions: [
        "🪞 Try in AR Fitting Room",
        "👕 Show me oversized tees in Size L",
        "👖 Show me 32 waist baggy denim",
        "💰 Fits under ₹2000"
      ]
    };
  }

  // 3. Fabric, GSM, Wash Care & Quality Questions
  const isFabric = /\b(gsm|fabric|fabrics|material|materials|shrink|shrinkage|wash care|heavyweight)\b/i.test(q);
  if (isFabric) {
    return {
      success: true,
      isConversational: true,
      reply: `🧵 **Brand Adda Fabric & Craftsmanship Specs**:\n\n• **T-Shirts (240–260 GSM)**: Heavyweight 100% combed cotton. High density single-jersey knit that doesn't cling to the body, holds a structured boxy drape, and is pre-shrunk so it won't shrink in normal machine washes.\n• **Shirts**: Breathable pure cotton and linen blends with Cuban notch-lapel collars, ideal for warm climates and breezy layering.\n• **14oz Rigid Denim**: Authentic heavyweight 100% ring-spun cotton denim woven on traditional shuttle looms. It softens over time and molds uniquely to your body.\n\nAll garments are cut, dyed, and finished directly at our Nashik atelier.`,
      outfit: safeOutfit,
      recommendations: allProducts.filter(p => p.category === 'T-Shirts').slice(0, 4),
      suggestions: [
        "👕 Show 260 GSM Heavyweight Tees",
        "🌴 Show Cuban Collar Linen Shirts",
        "🛹 Show 14oz Baggy Skate Denim",
        "⚡ Recommend a full outfit"
      ]
    };
  }

  // 4. Footwear & Sneaker Matching Advice
  const isFootwearAdvice = (/\b(sneakers?|shoes?|footwear)\b/i.test(q) && (q.includes('style') || q.includes('pair') || q.includes('with') || q.includes('match') || q.includes('wear with'))) ||
                          /\b(accessories|silver chain|layering)\b/i.test(q);

  if (isFootwearAdvice) {
    return {
      success: true,
      isConversational: true,
      reply: `👟 **Stylist Footwear & Layering Advice**:\n\nWhile we don't manufacture shoes at Brand Adda, our garments are specifically tailored to highlight streetwear kicks:\n\n1. **With Chunky Skate Kicks / Dunks**: Pair our **14oz Baggy Wide-Leg Denim** (₹1,499). The wide hem rests on the sneaker collar with a clean 90s break.\n2. **With Clean White Tennis Trainers**: Pair our **Cuban Collar Olive Linen Resort Shirt** (₹1,199) layered open over a chalk white tank top.\n3. **Accessories**: Add a 5mm raw silver Cuban link chain and a canvas cross-body sling to finish the fit.\n\nHere is our recommended outfit that best executes this footwear combination:`,
      outfit: safeOutfit,
      recommendations: allProducts.filter(p => p.category === 'Pants').slice(0, 4),
      suggestions: [
        "🛹 Light Wash Baggy Wide-Leg Denim",
        "🌴 Cuban Collar Olive Linen Resort Shirt",
        "⚡ Tokyo Cyberpunk Drop Tee",
        "🎓 College fest outfit under 2000"
      ]
    };
  }


  // 5. Swap Top or Bottom requests on active outfit
  if (currentOutfit && (q.includes('swap') || q.includes('switch') || q.includes('change') || q.includes('instead') || q.includes('replace'))) {
    const isTopSwap = q.includes('top') || q.includes('shirt') || q.includes('tee') || q.includes('t-shirt');
    const isBottomSwap = q.includes('pant') || q.includes('bottom') || q.includes('jean') || q.includes('cargo') || q.includes('trouser');

    if (isTopSwap) {
      // Find a different top than current
      const candidateTops = allProducts.filter(p => {
        const cat = (p.category || '').toLowerCase();
        const isTop = cat.includes('shirt') || cat.includes('tee');
        return isTop && p.id !== currentOutfit.top?.id && p._id !== currentOutfit.top?._id;
      });

      // Filter for shirt if asked for shirt, or tee if asked for tee
      let filteredTops = candidateTops;
      if (q.includes('shirt') && !q.includes('t-shirt') && !q.includes('tee')) {
        filteredTops = candidateTops.filter(p => p.category === 'Shirts');
      } else if (q.includes('tee') || q.includes('t-shirt')) {
        filteredTops = candidateTops.filter(p => p.category === 'T-Shirts');
      }

      const newTop = filteredTops[0] || candidateTops[0];
      if (newTop) {
        const newTotal = newTop.price + (currentOutfit.bottom?.price || 1499);
        const updatedOutfit = {
          ...currentOutfit,
          title: `Refined Drop • ${newTop.name.split(' ')[0]} Edition`,
          top: newTop,
          totalPrice: newTotal,
          originalPrice: (newTop.originalPrice || newTop.price * 1.5) + (currentOutfit.bottom?.originalPrice || 2499),
          budgetUnder: currentOutfit.budget ? currentOutfit.budget - newTotal : null
        };

        return {
          success: true,
          isConversational: true,
          reply: `🔄 **Top Swapped!**\n\nI swapped your top for the **${newTop.name}** (₹${newTop.price}).\n\nIt pairs cleanly with the **${currentOutfit.bottom?.name}**, bringing your updated outfit total to **₹${newTotal}**${currentOutfit.budget ? ` (Budget: ₹${currentOutfit.budget})` : ''}.`,
          outfit: updatedOutfit,
          recommendations: allProducts.filter(p => p.id !== newTop.id && p.id !== currentOutfit.bottom?.id).slice(0, 4),
          suggestions: [
            "👖 Now swap the pants to Cargo",
            "💰 Make it under ₹2000",
            "🪞 Try on in AR Virtual Mirror",
            "🛍️ Add complete look to bag"
          ]
        };
      }
    }

    if (isBottomSwap) {
      const candidateBottoms = allProducts.filter(p => {
        const cat = (p.category || '').toLowerCase();
        const isBot = cat.includes('pant') || cat.includes('jean') || cat.includes('cargo');
        return isBot && p.id !== currentOutfit.bottom?.id && p._id !== currentOutfit.bottom?._id;
      });

      let filteredBots = candidateBottoms;
      if (q.includes('cargo')) {
        filteredBots = candidateBottoms.filter(p => (p.name || '').toLowerCase().includes('cargo') || (p.name || '').toLowerCase().includes('trouser'));
      } else if (q.includes('jean') || q.includes('denim')) {
        filteredBots = candidateBottoms.filter(p => (p.name || '').toLowerCase().includes('denim'));
      }

      const newBottom = filteredBots[0] || candidateBottoms[0];
      if (newBottom) {
        const newTotal = (currentOutfit.top?.price || 799) + newBottom.price;
        const updatedOutfit = {
          ...currentOutfit,
          title: `Refined Drop • ${newBottom.name.split(' ')[0]} Cut`,
          bottom: newBottom,
          totalPrice: newTotal,
          originalPrice: (currentOutfit.top?.originalPrice || 1499) + (newBottom.originalPrice || newBottom.price * 1.5),
          budgetUnder: currentOutfit.budget ? currentOutfit.budget - newTotal : null
        };

        return {
          success: true,
          isConversational: true,
          reply: `🔄 **Pants Swapped!**\n\nI swapped your bottom for the **${newBottom.name}** (₹${newBottom.price}).\n\nCombined with the **${currentOutfit.top?.name}**, the updated silhouette creates a sharp street drape totaling **₹${newTotal}**.`,
          outfit: updatedOutfit,
          recommendations: allProducts.filter(p => p.id !== currentOutfit.top?.id && p.id !== newBottom.id).slice(0, 4),
          suggestions: [
            "👕 Swap the top to a Linen Shirt",
            "💰 Fits under ₹2000",
            "🪞 Try in AR Fitting Room",
            "🛍️ Add complete look to bag"
          ]
        };
      }
    }
  }

  return null;
}

/**
 * Main Client Recommendation Engine: Matches against REAL PRODUCTS on portal
 */
export function generateSmartRecommendation(query, allProducts = PRODUCTS, currentOutfit = null) {
  const cleanQ = (query || '').trim();
  const qLower = cleanQ.toLowerCase();

  // 1. Check for Unsupported / Out-of-Catalogue Cloth
  const unsupportedItem = checkUnsupportedGarment(qLower);
  if (unsupportedItem) {
    const tops = allProducts.filter(p => p.category === 'T-Shirts' || p.category === 'Shirts');
    const bottoms = allProducts.filter(p => p.category === 'Pants' || p.category === 'Jeans');
    const fallbackTop = tops[0] || allProducts[0];
    const fallbackBottom = bottoms[0] || allProducts[12] || allProducts[1];

    const pairedOutfit = {
      title: "Signature Streetwear Drop",
      top: fallbackTop,
      bottom: fallbackBottom,
      totalPrice: (fallbackTop?.price || 799) + (fallbackBottom?.price || 1499),
      originalPrice: (fallbackTop?.originalPrice || 1499) + (fallbackBottom?.originalPrice || 2499),
      savings: Math.round(((fallbackTop?.originalPrice || 1499) + (fallbackBottom?.originalPrice || 2499)) - ((fallbackTop?.price || 799) + (fallbackBottom?.price || 1499))),
      budget: null,
      budgetUnder: null,
      matchScore: 94
    };

    let styleTip = "";
    if (unsupportedItem.includes('Footwear') || unsupportedItem.includes('Sneakers')) {
      styleTip = `While footwear isn't sold on Brand Adda, our **14oz Baggy Skate Denim** is specifically tailored with a 10.5" leg opening to rest with an authentic 90s stack over chunky sneakers.`;
    } else if (unsupportedItem.includes('Jacket') || unsupportedItem.includes('Outerwear')) {
      styleTip = `Instead of heavy outerwear, our **260 GSM Heavyweight Oversized Tees** and **Brushed Cotton Flannels** provide that structured streetwear silhouette without overheating in Indian climates.`;
    } else if (unsupportedItem.includes('Blazer') || unsupportedItem.includes('Suit')) {
      styleTip = `For an elevated occasion, our **Monochrome Shadow Stripe Oxford Shirt** and **Cuban Collar Resort Shirts** deliver a refined, sharp aesthetic that completely modernizes formal dress codes.`;
    } else {
      styleTip = `Explore our core drops below to discover how our heavyweight combed cotton and rigid denim elevate your streetwear wardrobe.`;
    }

    const reply = `⚠️ **Item Not Available in Brand Adda Portal Catalogue**\n\nWe currently do **not** carry **${unsupportedItem}** on our portal.\n\nBrand Adda is an exclusive Indian streetwear house that manufactures strictly:\n• 👕 **Heavyweight Oversized T-Shirts** (240–260 GSM combed cotton)\n• 👔 **Vintage Cuban Collar Resort & Oxford Shirts**\n• 👖 **14oz Rigid Baggy Skate Denim & Tactical Cargo Pants**\n\n💡 **Stylist Tip**: ${styleTip}\n\nHere is our recommended in-stock drop that creates an elite street silhouette:`;

    return {
      success: true,
      isOutOfCatalogue: true,
      unsupportedItem,
      reply,
      outfit: pairedOutfit,
      recommendations: allProducts.slice(0, 4),
      suggestions: [
        "🎓 College fest outfit under ₹2000 in black",
        "🛹 Show me 14oz baggy skate denim",
        "🌴 Cuban collar olive resort shirt for date night",
        "⚡ Oversized acid-wash graphic tees"
      ]
    };
  }

  // 2. Check for Conversational Dialogues (Sizing, GSM, foot matching, swaps)
  const conversationalReply = handleConversationalQuery(cleanQ, allProducts, currentOutfit);
  if (conversationalReply) {
    return conversationalReply;
  }

  // 3. Parse intent
  const intent = extractStyleIntent(cleanQ);

  // 4. Separate available tops & bottoms from catalog
  const tops = allProducts.filter(p => {
    const cat = (p.category || '').toLowerCase();
    return cat.includes('shirt') || cat.includes('tee') || cat.includes('t-shirt');
  });

  const bottoms = allProducts.filter(p => {
    const cat = (p.category || '').toLowerCase();
    return cat.includes('pant') || cat.includes('jean') || cat.includes('cargo') || cat.includes('denim');
  });

  // Score all tops & bottoms
  const scoredTops = tops.map(t => ({ item: t, score: scoreProduct(t, intent) })).sort((a, b) => b.score - a.score);
  const scoredBottoms = bottoms.map(b => ({ item: b, score: scoreProduct(b, intent) })).sort((a, b) => b.score - a.score);

  // 5. Budget Validation: Check if budget is impossibly low
  if (intent.budget && intent.budget < 1200 && !intent.wantsTee && !intent.wantsShirt && !intent.wantsCargo && !intent.wantsDenim) {
    const cheapestTop = [...tops].sort((a, b) => a.price - b.price)[0];
    const cheapestBottom = [...bottoms].sort((a, b) => a.price - b.price)[0];
    const minCombo = (cheapestTop?.price || 799) + (cheapestBottom?.price || 1399);

    const reply = `💡 **Budget Notice (Under ₹${intent.budget})**\n\nOur single oversized tees start at **₹799** and 14oz rigid denim/cargos start at **₹1,399**. A complete 2-piece outfit cannot be produced under ₹${intent.budget} without compromising on 240 GSM combed cotton or rigid 14oz denim.\n\nHowever, our **best value combination** is the **${cheapestTop?.name}** (₹${cheapestTop?.price}) with **${cheapestBottom?.name}** (₹${cheapestBottom?.price}) totaling **₹${minCombo}**. Here is how we recommend putting it together:`;

    const outfit = {
      title: "Value Streetwear Drop",
      top: cheapestTop,
      bottom: cheapestBottom,
      totalPrice: minCombo,
      originalPrice: (cheapestTop?.originalPrice || 1499) + (cheapestBottom?.originalPrice || 2299),
      savings: Math.round(((cheapestTop?.originalPrice || 1499) + (cheapestBottom?.originalPrice || 2299)) - minCombo),
      budget: intent.budget,
      budgetUnder: intent.budget - minCombo,
      matchScore: 92
    };

    return {
      success: true,
      isBudgetTight: true,
      reply,
      outfit,
      recommendations: allProducts.filter(p => p.id !== cheapestTop?.id && p.id !== cheapestBottom?.id).slice(0, 4),
      suggestions: [
        "View tees under ₹900",
        "View cargo pants under ₹1500",
        "College fest outfit under ₹2500",
        "Try on in AR Fitting Room"
      ]
    };
  }

  // 6. Build optimal Top + Bottom combination
  let bestTop = scoredTops[0]?.item || tops[0];
  let bestBottom = scoredBottoms[0]?.item || bottoms[0];

  // If budget specified, pick the best combo that fits under budget if possible
  if (intent.budget) {
    let validCombos = [];
    for (const t of scoredTops) {
      for (const b of scoredBottoms) {
        const total = t.item.price + b.item.price;
        if (total <= intent.budget) {
          validCombos.push({
            top: t.item,
            bottom: b.item,
            totalPrice: total,
            score: t.score + b.score
          });
        }
      }
    }

    if (validCombos.length > 0) {
      validCombos.sort((a, b) => b.score - a.score);
      bestTop = validCombos[0].top;
      bestBottom = validCombos[0].bottom;
    }
  }

  const totalPrice = bestTop.price + bestBottom.price;
  const originalPrice = (bestTop.originalPrice || bestTop.price * 1.6) + (bestBottom.originalPrice || bestBottom.price * 1.6);
  const savings = Math.round(originalPrice - totalPrice);
  const budgetUnder = intent.budget ? intent.budget - totalPrice : null;

  // 7. Generate dynamic contextual title & reply
  let title = "Brand Adda Signature Fit";
  if (intent.occasion === 'college fest') title = "Cyberfest Noir • College Fest Set";
  else if (intent.occasion === 'date night') title = "Resort Dusk • Linen Date Night Drop";
  else if (intent.occasion === 'party') title = "Midnight Street • Party Statement Look";
  else if (intent.occasion === 'resort vacation') title = "Riviera Breeze • Resort Linen Set";
  else if (intent.vibes.includes('baggy')) title = "90s Skater Baggy Denim Uniform";
  else if (intent.colors.includes('black')) title = "Obsidian Stealth • Monochromatic Fit";

  // Build conversational commentary
  let commentary = "";
  if (intent.occasion === 'college fest') {
    commentary = `Here's an elite, stage-ready festival look! We paired the **${bestTop.name}** (₹${bestTop.price}) with the **${bestBottom.name}** (₹${bestBottom.price}). The drop-shoulder graphic silhouette contrasts sharply against the wide-leg drape, delivering unmatched campus and stage presence.`;
  } else if (intent.occasion === 'date night') {
    commentary = `For date night, subtle texture beats loud graphics. The **${bestTop.name}** (₹${bestTop.price}) delivers relaxed Italian resort energy, perfectly grounded by the structured drape of our **${bestBottom.name}** (₹${bestBottom.price}).`;
  } else if (intent.colors.includes('black')) {
    commentary = `A complete all-black monochromatic drop! The **${bestTop.name}** features heavy 240 GSM combed cotton paired with the washed drape of **${bestBottom.name}**. Total look comes to **₹${totalPrice}** with zero color clash.`;
  } else if (intent.occasion === 'resort vacation') {
    commentary = `Here is your holiday resort combination! We matched the **${bestTop.name}** (₹${bestTop.price}) with the **${bestBottom.name}** (₹${bestBottom.price}) for breezy, breathable all-day comfort.`;
  } else {
    commentary = `Here is your custom curated Brand Adda fit matching "${cleanQ}":\n\nWe paired the **${bestTop.name}** (₹${bestTop.price}) with the **${bestBottom.name}** (₹${bestBottom.price}). Total outfit cost is **₹${totalPrice}** (saving ₹${savings} off retail price).`;
  }

  if (budgetUnder !== null) {
    if (budgetUnder >= 0) {
      commentary += `\n\n💰 **Budget Breakdown**: Stays comfortably **₹${budgetUnder} under your ₹${intent.budget} budget!**`;
    } else {
      commentary += `\n\n💰 **Budget Note**: Total comes to **₹${totalPrice}** (slightly above ₹${intent.budget} to ensure 100% heavy 14oz cotton/denim quality).`;
    }
  }

  const outfit = {
    title,
    top: bestTop,
    bottom: bestBottom,
    totalPrice,
    originalPrice: Math.round(originalPrice),
    savings,
    budget: intent.budget,
    budgetUnder,
    matchScore: budgetUnder !== null && budgetUnder >= 0 ? 99 : 95
  };

  // Alternative recommendations
  const usedIds = new Set([bestTop.id, bestTop._id, bestBottom.id, bestBottom._id]);
  const remainingProducts = allProducts.filter(p => !usedIds.has(p.id) && !usedIds.has(p._id));
  const alternatives = remainingProducts
    .map(p => ({ item: p, score: scoreProduct(p, intent) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(x => x.item);

  return {
    success: true,
    isOutOfCatalogue: false,
    reply: commentary,
    outfit,
    recommendations: alternatives,
    criteria: intent,
    suggestions: [
      "🔄 Swap top for a linen shirt",
      "👖 Switch pants to tactical cargo",
      "💰 Find an outfit under ₹2000",
      "📏 What size fits 175cm / 72kg?",
      "🪞 Try this on in AR Virtual Mirror"
    ]
  };
}
