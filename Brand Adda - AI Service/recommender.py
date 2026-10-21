import os
import re
import json
import logging
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv
import pymongo
from google import genai

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("brandadda.ai.recommender")

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(__file__), "..", "Brand Adda - Backend", ".env"))
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://127.0.0.1:27017/brandadda")

GEMINI_MODELS = [
    "gemini-3.5-flash",
    "gemini-flash-latest"
]

# Initialize Gemini Client
gemini_client = None
if GEMINI_API_KEY:
    try:
        gemini_client = genai.Client(api_key=GEMINI_API_KEY)
        logger.info("Gemini Client successfully initialized with API key")
    except Exception as e:
        logger.error(f"Failed to initialize Gemini Client: {e}")

# What Brand Adda strictly does NOT carry
UNSUPPORTED_KEYWORDS = {
    "shoe": "Footwear (Sneakers/Shoes/Boots)",
    "shoes": "Footwear (Sneakers/Shoes/Boots)",
    "sneaker": "Sneakers",
    "sneakers": "Sneakers",
    "boot": "Boots",
    "boots": "Boots",
    "jacket": "Jackets/Outerwear",
    "jackets": "Jackets/Outerwear",
    "leather jacket": "Leather Jackets",
    "puffer": "Puffer Jackets",
    "hoodie": "Hoodies/Sweatshirts",
    "hoodies": "Hoodies/Sweatshirts",
    "sweatshirt": "Sweatshirts",
    "sweater": "Sweaters/Knitwear",
    "suit": "Formal Suits & Tuxedos",
    "suits": "Formal Suits & Tuxedos",
    "tuxedo": "Tuxedos",
    "blazer": "Formal Blazers",
    "tie": "Neckties",
    "watch": "Watches",
    "watches": "Watches",
    "cap": "Caps/Hats",
    "hat": "Hats/Caps",
    "beanie": "Beanies",
    "belt": "Belts",
    "saree": "Traditional Sarees",
    "kurta": "Ethnic Kurtas",
    "lehenga": "Ethnic Wear",
    "dress": "Dresses/Gowns",
    "skirt": "Skirts",
    "short": "Shorts",
    "shorts": "Shorts",
    "glasses": "Eyewear/Sunglasses",
    "sunglasses": "Sunglasses",
    "perfume": "Fragrances"
}

# Static Fallback Catalogue
DEFAULT_CATALOGUE = [
    {
        "id": "fest_tee_1",
        "_id": "fest_tee_1",
        "name": "Cyberfest Noir Drop-Shoulder Graphic Tee",
        "slug": "cyberfest-noir-drop-shoulder-graphic-tee",
        "category": "T-Shirts",
        "price": 799,
        "originalPrice": 1499,
        "rating": 4.9,
        "reviewsCount": 58,
        "badge": "College Fest Drop",
        "discount": "47% OFF",
        "image": "/images/fest_black_tee.jpg",
        "secondaryImage": "/images/fest_black_tee.jpg",
        "colors": [{"name": "Obsidian Black", "hex": "#111111"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Oversized Street Drip",
        "description": "College Fest limited edition 240 GSM combed cotton tee featuring cyber-techno festival typography and drop shoulder drape.",
        "tags": ["college fest", "fest", "streetwear", "black", "festival", "graphic", "oversized", "tee", "tshirt"],
        "inStock": True
    },
    {
        "id": "fest_pants_1",
        "_id": "fest_pants_1",
        "name": "Festival Utility Wide-Leg Parachute Pants",
        "slug": "festival-utility-wide-leg-parachute-pants",
        "category": "Pants",
        "price": 1199,
        "originalPrice": 2299,
        "rating": 4.9,
        "reviewsCount": 64,
        "badge": "Tactical Fest Drop",
        "discount": "48% OFF",
        "image": "/images/fest_black_pants.jpg",
        "secondaryImage": "/images/fest_black_pants.jpg",
        "colors": [{"name": "Midnight Black", "hex": "#0a0a0a"}],
        "sizes": ["30", "32", "34", "36"],
        "fit": "Baggy Tactical Parachute",
        "description": "Ultra-relaxed parachute cargo pants with tactical buckle straps, deep utility pockets, and cinch cuffs for all-day festival moves.",
        "tags": ["college fest", "fest", "streetwear", "black", "cargo", "parachute", "baggy", "pants", "tactical"],
        "inStock": True
    },
    {
        "id": "p1",
        "_id": "p1",
        "name": "Japanese Typo Oversized Tee",
        "slug": "japanese-typo-oversized-tee",
        "category": "T-Shirts",
        "price": 799,
        "originalPrice": 1499,
        "rating": 4.8,
        "reviewsCount": 42,
        "badge": "Bestseller Drop",
        "discount": "46% OFF",
        "image": "/images/shirt_1_primary_1788269664711.png",
        "secondaryImage": "/images/shirt_1_secondary_1788269686561.png",
        "colors": [{"name": "Obsidian Black", "hex": "#111111"}, {"name": "Beige Sand", "hex": "#E3D5CA"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Oversized Drop Shoulder",
        "description": "Heavyweight 240 GSM combed cotton featuring custom Japanese kanji streetwear typography.",
        "tags": ["streetwear", "black", "japanese", "oversized", "tee", "casual"],
        "inStock": True
    },
    {
        "id": "p2",
        "_id": "p2",
        "name": "Vintage Charcoal Acid Wash Heavy Tee",
        "slug": "vintage-charcoal-acid-wash-heavy-tee",
        "category": "T-Shirts",
        "price": 899,
        "originalPrice": 1599,
        "rating": 4.9,
        "reviewsCount": 38,
        "badge": "Acid Wash",
        "discount": "44% OFF",
        "image": "/images/shirt_2_primary_1788269705283.png",
        "secondaryImage": "/images/shirt_2_secondary_1788269723492.png",
        "colors": [{"name": "Acid Charcoal", "hex": "#333333"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Boxy Street Fit",
        "description": "Custom garment dyed vintage acid wash tee with reinforced collar and relaxed silhouette.",
        "tags": ["streetwear", "black", "charcoal", "acid wash", "grunge", "vintage", "tee"],
        "inStock": True
    },
    {
        "id": "p4",
        "_id": "p4",
        "name": "Tokyo Cyberpunk Graphic Drop Tee",
        "slug": "tokyo-cyberpunk-graphic-drop-tee",
        "category": "T-Shirts",
        "price": 799,
        "originalPrice": 1499,
        "rating": 4.8,
        "reviewsCount": 33,
        "badge": "Cyber Drip",
        "discount": "46% OFF",
        "image": "/images/shirt_2_secondary_1788269723492.png",
        "secondaryImage": "/images/shirt_2_primary_1788269705283.png",
        "colors": [{"name": "Pitch Black", "hex": "#0d0d0d"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Drop Shoulder Oversized",
        "description": "Futuristic Tokyo neon cyber graphics on heavyweight combed cotton.",
        "tags": ["streetwear", "black", "cyberpunk", "college fest", "graphic", "tee"],
        "inStock": True
    },
    {
        "id": "p5",
        "_id": "p5",
        "name": "Urban Paradox Studio White Tee",
        "slug": "urban-paradox-studio-white-tee",
        "category": "T-Shirts",
        "price": 899,
        "originalPrice": 1599,
        "rating": 4.9,
        "reviewsCount": 31,
        "badge": "Clean Fit",
        "discount": "44% OFF",
        "image": "/images/tee_urban_paradox.jpg",
        "secondaryImage": "/images/tee_urban_paradox.jpg",
        "colors": [{"name": "Optic White", "hex": "#FFFFFF"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Boxy Drop Shoulder",
        "description": "Minimalist optic white 240 GSM tee with subtle high-density rubber chest print.",
        "tags": ["streetwear", "white", "minimalist", "clean", "tee", "oversized"],
        "inStock": True
    },
    {
        "id": "p7",
        "_id": "p7",
        "name": "Cuban Collar Olive Linen Resort Shirt",
        "slug": "cuban-collar-olive-linen-resort-shirt",
        "category": "Shirts",
        "price": 1199,
        "originalPrice": 1999,
        "rating": 4.9,
        "reviewsCount": 35,
        "badge": "Linen Drop",
        "discount": "40% OFF",
        "image": "/images/shirt_3_primary_1788269743274.png",
        "secondaryImage": "/images/shirt_3_secondary_1788269762352.png",
        "colors": [{"name": "Olive Drab", "hex": "#556B2F"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Relaxed Boxy",
        "description": "Pure linen-cotton blend with breathable weave and Cuban camp collar.",
        "tags": ["shirt", "linen", "olive", "resort", "summer", "casual", "date"],
        "inStock": True
    },
    {
        "id": "p8",
        "_id": "p8",
        "name": "Pastel Gingham Cotton Check Shirt",
        "slug": "pastel-gingham-cotton-check-shirt",
        "category": "Shirts",
        "price": 899,
        "originalPrice": 1699,
        "rating": 4.7,
        "reviewsCount": 29,
        "badge": "Classic Check",
        "discount": "47% OFF",
        "image": "/images/shirt_4_primary_1788269780765.png",
        "secondaryImage": "/images/shirt_4_secondary_1788269800013.png",
        "colors": [{"name": "Pastel Check", "hex": "#A7C7E7"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Regular Street Fit",
        "description": "Lightweight breathable cotton check pattern with modern chest pocket.",
        "tags": ["shirt", "check", "gingham", "casual", "college"],
        "inStock": True
    },
    {
        "id": "p9",
        "_id": "p9",
        "name": "Monochrome Shadow Stripe Oxford Shirt",
        "slug": "monochrome-shadow-stripe-oxford-shirt",
        "category": "Shirts",
        "price": 1099,
        "originalPrice": 1899,
        "rating": 4.8,
        "reviewsCount": 26,
        "badge": "Monochrome",
        "discount": "42% OFF",
        "image": "/images/pastel_plaid_flatlay.png",
        "secondaryImage": "/images/pastel_plaid_flatlay.png",
        "colors": [{"name": "Shadow Stripe", "hex": "#2c2c2c"}],
        "sizes": ["S", "M", "L", "XL"],
        "fit": "Relaxed Tailored",
        "description": "Structured heavyweight oxford cotton shirt with dark vertical shadow pinstripes.",
        "tags": ["shirt", "stripe", "black", "monochrome", "smart casual", "date"],
        "inStock": True
    },
    {
        "id": "p13",
        "_id": "p13",
        "name": "Light Wash Baggy Wide-Leg Denim",
        "slug": "light-wash-baggy-wide-leg-denim",
        "category": "Pants",
        "price": 1499,
        "originalPrice": 2599,
        "rating": 4.9,
        "reviewsCount": 51,
        "badge": "Bestseller",
        "discount": "42% OFF",
        "image": "/images/jeans_1_primary_1788269824857.png",
        "secondaryImage": "/images/jeans_1_secondary_1788269843731.png",
        "colors": [{"name": "Vintage Light Blue", "hex": "#87CEEB"}],
        "sizes": ["30", "32", "34", "36"],
        "fit": "Baggy Wide-Leg",
        "description": "Authentic 90s vintage wash 14.5oz denim with loose skater drape.",
        "tags": ["jeans", "denim", "baggy", "streetwear", "blue", "skater", "pants"],
        "inStock": True
    },
    {
        "id": "p14",
        "_id": "p14",
        "name": "Obsidian Acid Wash Skate Denim",
        "slug": "obsidian-acid-wash-skate-denim",
        "category": "Pants",
        "price": 1599,
        "originalPrice": 2799,
        "rating": 4.9,
        "reviewsCount": 47,
        "badge": "Skate Drop",
        "discount": "43% OFF",
        "image": "/images/jeans_2_primary_1788269863621.png",
        "secondaryImage": "/images/jeans_2_secondary_1788269880248.png",
        "colors": [{"name": "Obsidian Acid", "hex": "#222222"}],
        "sizes": ["30", "32", "34", "36"],
        "fit": "Baggy Wide-Leg",
        "description": "14oz rigid denim in charcoal black acid wash with signature low rise and relaxed ankle drape.",
        "tags": ["streetwear", "black", "jeans", "acid wash", "baggy", "denim", "pants"],
        "inStock": True
    },
    {
        "id": "p17",
        "_id": "p17",
        "name": "Tactical Multi-Pocket Ripstop Cargo Pants",
        "slug": "tactical-multi-pocket-ripstop-cargo-pants",
        "category": "Pants",
        "price": 1399,
        "originalPrice": 2499,
        "rating": 4.9,
        "reviewsCount": 44,
        "badge": "Techwear Spec",
        "discount": "44% OFF",
        "image": "/images/pants_tactical_cargo.jpg",
        "secondaryImage": "/images/pants_black_baggy.jpg",
        "colors": [{"name": "Black Ripstop", "hex": "#1a1a1a"}],
        "sizes": ["30", "32", "34", "36"],
        "fit": "Relaxed Tactical",
        "description": "Heavyweight ripstop cotton with 6 modular pockets and adjustable bungee hem cords.",
        "tags": ["streetwear", "black", "cargo", "tactical", "techwear", "pants"],
        "inStock": True
    },
    {
        "id": "p18",
        "_id": "p18",
        "name": "Obsidian Washed Baggy Tech Trousers",
        "slug": "obsidian-washed-baggy-tech-trousers",
        "category": "Pants",
        "price": 1449,
        "originalPrice": 2599,
        "rating": 4.8,
        "reviewsCount": 39,
        "badge": "Skate Cut",
        "discount": "44% OFF",
        "image": "/images/pants_black_baggy.jpg",
        "secondaryImage": "/images/pants_tactical_cargo.jpg",
        "colors": [{"name": "Washed Obsidian", "hex": "#121212"}],
        "sizes": ["30", "32", "34", "36"],
        "fit": "Wide-Leg Skater",
        "description": "Custom washed heavy denim-cotton hybrid with oversized wide drape and sneaker stacking.",
        "tags": ["streetwear", "black", "baggy", "skate", "pants", "college fest"],
        "inStock": True
    }
]

def get_db_products() -> List[Dict[str, Any]]:
    """Fetch live products from MongoDB with fallback to DEFAULT_CATALOGUE."""
    try:
        client = pymongo.MongoClient(MONGODB_URI, serverSelectionTimeoutMS=2000)
        db = client.get_database()
        cursor = db.products.find({"inStock": {"$ne": False}})
        prods = []
        for p in cursor:
            p["_id"] = str(p["_id"])
            if "id" not in p:
                p["id"] = p["_id"]
            prods.append(p)
        if len(prods) >= 5:
            return prods
    except Exception as e:
        logger.warning(f"MongoDB read failed ({e}), using default catalogue")
    return DEFAULT_CATALOGUE

def call_gemini(prompt: str) -> str:
    """Call Gemini Flash with timeout resilience."""
    if not gemini_client:
        return ""
    for model_name in GEMINI_MODELS:
        try:
            response = gemini_client.models.generate_content(
                model=model_name,
                contents=prompt
            )
            if response and response.text:
                return response.text.strip()
        except Exception as e:
            logger.warning(f"Gemini {model_name} failed: {e}")
            continue
    return ""

def check_unsupported_garments(query: str) -> Optional[str]:
    """Check if the user is asking for items not carried by Brand Adda."""
    q_lower = query.lower()
    for word, label in UNSUPPORTED_KEYWORDS.items():
        pattern = r"\b" + re.escape(word) + r"\b"
        if re.search(pattern, q_lower):
            # Special check: 'tshirt' contains 'shirt', handled properly
            if word == "shirt" and ("tshirt" in q_lower or "t-shirt" in q_lower or "tee" in q_lower):
                continue
            return label
    return None

def score_product(item: Dict[str, Any], query: str, colors: List[str], occasion: str, style: str) -> float:
    """Accurately score product alignment against user preferences."""
    score = 10.0
    text = f"{item.get('name', '')} {item.get('description', '')} {item.get('fit', '')} {item.get('category', '')} {' '.join(item.get('tags', []))}".lower()
    q = query.lower()

    # Exact name or keyword matches
    for term in ["linen", "acid wash", "cyber", "parachute", "cargo", "baggy", "denim", "skate", "fest", "retro"]:
        if term in q and term in text:
            score += 45.0

    # Color match
    for c in colors:
        if c in text:
            score += 35.0
        for col_obj in item.get("colors", []):
            if c in col_obj.get("name", "").lower():
                score += 40.0

    # Category preference
    if "shirt" in q and not ("tshirt" in q or "t-shirt" in q or "tee" in q):
        if item.get("category") in ["Shirts", "Shirt"]:
            score += 50.0
        elif item.get("category") in ["T-Shirts", "T-Shirt"]:
            score -= 30.0
    elif ("tee" in q or "tshirt" in q or "t-shirt" in q or "graphic" in q):
        if item.get("category") in ["T-Shirts", "T-Shirt"]:
            score += 50.0

    if ("jean" in q or "denim" in q) and ("denim" in text or "jean" in text):
        score += 50.0
    if ("cargo" in q or "parachute" in q) and ("cargo" in text or "parachute" in text):
        score += 50.0

    # Occasion match
    if occasion and occasion in text:
        score += 30.0
    if style and style in text:
        score += 25.0

    score += item.get("rating", 4.5) * 4.0
    return score

def solve_best_outfit(query: str, products: List[Dict[str, Any]], budget: Optional[int]) -> Optional[Dict[str, Any]]:
    """Solve for Top + Bottom pairing satisfying budget constraint."""
    q_lower = query.lower()

    # Extract colors
    colors = []
    for c in ["black", "charcoal", "white", "olive", "blue", "grey", "beige", "sand", "lavender", "acid"]:
        if c in q_lower:
            colors.append(c)
    if not colors and ("dark" in q_lower or "noir" in q_lower):
        colors = ["black"]

    occasion = "college fest" if ("fest" in q_lower or "college" in q_lower) else ("date night" if "date" in q_lower else "streetwear")
    style = "cyberpunk" if "cyber" in q_lower else ("vintage" if "vintage" in q_lower else "streetwear")

    tops = [p for p in products if p.get("category") in ["T-Shirts", "Shirts", "T-Shirt", "Shirt", "Oversized T-Shirts"]]
    bottoms = [p for p in products if p.get("category") in ["Pants", "Jeans", "Cargo Pants"]]

    combos = []
    for top in tops:
        top_s = score_product(top, query, colors, occasion, style)
        for bot in bottoms:
            bot_s = score_product(bot, query, colors, occasion, style)
            total = top["price"] + bot["price"]

            # Strict budget check if provided
            if budget is not None and total > budget:
                continue

            synergy = 0.0
            t_text = f"{top.get('name', '')} {top.get('description', '')}".lower()
            b_text = f"{bot.get('name', '')} {bot.get('description', '')}".lower()
            if "black" in t_text and "black" in b_text:
                synergy += 30.0
            if "fest" in t_text or "fest" in b_text:
                synergy += 25.0

            combos.append({
                "top": top,
                "bottom": bot,
                "totalPrice": total,
                "originalPrice": top.get("originalPrice", top["price"] * 1.8) + bot.get("originalPrice", bot["price"] * 1.8),
                "score": top_s + bot_s + synergy
            })

    # If no combo under budget, pick lowest price combo
    if not combos:
        for top in tops:
            for bot in bottoms:
                total = top["price"] + bot["price"]
                combos.append({
                    "top": top,
                    "bottom": bot,
                    "totalPrice": total,
                    "originalPrice": top.get("originalPrice", top["price"] * 1.8) + bot.get("originalPrice", bot["price"] * 1.8),
                    "score": score_product(top, query, colors, occasion, style) + score_product(bot, query, colors, occasion, style) - (total * 0.01)
                })

    if not combos:
        return None

    combos.sort(key=lambda x: x["score"], reverse=True)
    best = combos[0]

    title = f"{occasion.title()} Streetwear Set"
    if "black" in colors:
        title = f"Midnight Noir • {occasion.title()} Set"
    elif "linen" in q_lower:
        title = "Resort Breeze • Linen Date Set"

    budget_under = (budget - best["totalPrice"]) if budget else None

    # Pick 4 alternative matching items
    chosen_ids = {best["top"]["_id"], best["top"].get("id"), best["bottom"]["_id"], best["bottom"].get("id")}
    remaining = [p for p in products if p["_id"] not in chosen_ids and p.get("id") not in chosen_ids]
    remaining.sort(key=lambda p: score_product(p, query, colors, occasion, style), reverse=True)

    return {
        "title": title,
        "top": best["top"],
        "bottom": best["bottom"],
        "totalPrice": best["totalPrice"],
        "originalPrice": int(best["originalPrice"]),
        "savings": int(best["originalPrice"] - best["totalPrice"]),
        "budget": budget,
        "budgetUnder": budget_under,
        "matchScore": 98 if (budget_under is not None and budget_under >= 0) else 94,
        "recommendations": remaining[:4]
    }

def handle_user_query(
    query: str, 
    history: List[Dict[str, str]] = None,
    current_outfit: Optional[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Main conversational fashion intelligence pipeline:
    - Detects if customer asks for items NOT sold by Brand Adda (suits, shoes, jackets, hoodies)
    - Detects conversational queries vs new outfit requests vs outfit swaps
    - Synthesizes personalized advice with Gemini Flash
    """
    q_lower = query.lower().strip()
    history = history or []
    products = get_db_products()

    # 1. Check for Unsupported / Out of Catalogue categories
    unsupported_item = check_unsupported_garments(q_lower)
    if unsupported_item:
        logger.info(f"User requested out-of-catalogue item: {unsupported_item}")
        
        prompt = f"""You are Aria, Lead AI Fashion Stylist at Brand Adda.
A customer is asking: "{query}"

Brand Adda is an exclusive Indian streetwear house that ONLY manufactures:
1. Oversized & Drop-Shoulder 240 GSM Graphic T-Shirts
2. Cuban Collar Resort & Cotton Check/Oxford Shirts
3. Baggy 14oz Skate Denim, Parachute Trousers & Tactical Cargo Pants

Brand Adda does NOT carry {unsupported_item} (no formal suits, no shoes/sneakers, no jackets/hoodies, no traditional wear).

Respond to the customer directly:
1. Honestly and politely explain that Brand Adda currently focuses exclusively on streetwear tees, resort shirts, and baggy pants, so {unsupported_item} is not available in our drop.
2. If their query is for an occasion (like a party, date, or fest), offer a cool streetwear alternative using our oversized tees or resort shirts and baggy cargo/parachute pants.
3. Keep it enthusiastic, stylish, and helpful (2 short paragraphs)."""

        ai_reply = call_gemini(prompt)
        if not ai_reply:
            ai_reply = f"Hey! While I'd love to help, Brand Adda specializes strictly in oversized streetwear tees, linen/resort shirts, and baggy skate/parachute pants—we don't carry {unsupported_item} in our catalogue.\n\nHowever, if you're building a look for an event, I can style an edgy streetwear outfit using our heavyweight tees and relaxed parachute pants instead. Let me know what vibe you want to go for!"

        return {
            "reply": ai_reply,
            "isOutOfCatalogue": True,
            "unsupportedItem": unsupported_item,
            "outfit": current_outfit,  # keep existing or null
            "recommendations": products[:4],
            "suggestions": [
                "Show me oversized streetwear tees",
                "Recommend baggy cargo pants",
                "College fest outfit under ₹2000 in black",
                "Linen resort shirt for date night"
            ]
        }

    # 2. Extract budget if mentioned
    budget = None
    b_match = re.search(r"(?:under|below|less\s+than|budget\s*(?:of|is|:)?)\s*(?:₹|rs\.?|inr)?\s*(\d{3,5})", q_lower)
    if not b_match:
        b_match = re.search(r"(?:₹|rs\.?)\s*(\d{3,5})", q_lower)
    if not b_match:
        b_match = re.search(r"\b(\d{3,5})\b", q_lower)
        if b_match:
            val = int(b_match.group(1))
            if 500 <= val <= 10000:
                budget = val
    if b_match and budget is None:
        budget = int(b_match.group(1))

    # 3. Check if query is a conversational styling question (not a new outfit search)
    is_styling_question = False
    question_triggers = [
        "what shoe", "what sneaker", "shoes", "accessory", "accessories", "chain",
        "how to style", "does this match", "will this look good", "is this good for",
        "what size", "size guide", "delivery", "fabric", "wash", "material", "thick",
        "can i wear", "what do you think", "why did you choose", "how does it fit"
    ]
    for trigger in question_triggers:
        if trigger in q_lower:
            is_styling_question = True
            break

    # If it's a styling question and we already have an active outfit, converse with stylist intelligence!
    if is_styling_question and current_outfit:
        logger.info(f"Handling as conversational styling discussion: '{query}'")
        top_name = current_outfit.get("top", {}).get("name", "Top")
        bot_name = current_outfit.get("bottom", {}).get("name", "Pants")

        history_context = "\n".join([f"{m.get('role', 'user')}: {m.get('content', '')}" for m in history[-3:]])

        prompt = f"""You are Aria, Lead AI Fashion Stylist at Brand Adda.
The customer has this active outfit selected:
- Top: {top_name}
- Bottom: {bot_name}
- Total Price: ₹{current_outfit.get('totalPrice')}

Recent conversation:
{history_context}

Customer asks: "{query}"

Answer their styling question directly with streetwear expertise:
- Be specific (give exact color pairings, footwear silhouettes, chain lengths, or sizing recommendations).
- Keep your tone trendy, knowledgeable, and energetic.
- 2 short paragraphs."""

        ai_reply = call_gemini(prompt)
        if not ai_reply:
            ai_reply = f"For this {top_name} and {bot_name} pairing, I definitely recommend styling it with chunky monochrome skate sneakers or clean white high-tops. Add a silver curb chain and a matte sling bag for that effortless street balance!"

        return {
            "reply": ai_reply,
            "isDiscussion": True,
            "outfit": current_outfit,
            "recommendations": current_outfit.get("recommendations", products[:4]),
            "suggestions": [
                "Swap top for a white tee",
                "Show me baggy skate denim instead",
                "College fest outfit under ₹2000 in black",
                "Add to bag"
            ]
        }

    # 4. Outfit Recommendation or Modification
    outfit_result = solve_best_outfit(query, products, budget)
    if not outfit_result:
        return {
            "reply": "I couldn't find a matching outfit with those exact constraints. Try adjusting the budget or exploring our oversized tees and parachute pants!",
            "outfit": None,
            "recommendations": products[:4],
            "suggestions": ["College fest outfit under ₹2000 in black", "Trending streetwear drops"]
        }

    top = outfit_result["top"]
    bot = outfit_result["bottom"]
    total_p = outfit_result["totalPrice"]
    under_p = outfit_result.get("budgetUnder")

    prompt = f"""You are Aria, Lead AI Fashion Stylist at Brand Adda (high-end Indian streetwear).
Customer request: "{query}"

We curated this matching outfit from our live catalogue:
1. Top: {top['name']} (₹{top['price']}) - {top.get('fit', 'Oversized')}
2. Bottom: {bot['name']} (₹{bot['price']}) - {bot.get('fit', 'Baggy/Relaxed')}
- Total Outfit Price: ₹{total_p} {f'(Under budget by ₹{under_p} on ₹{budget} cap)' if under_p and under_p >= 0 else ''}

Write a direct, engaging fashion recommendation:
1. Enthusiastic stylist intro celebrating their aesthetic direction.
2. Break down WHY this top + bottom works: discuss proportions, fabric weight (240 GSM cotton), drape, and comfort for their occasion.
3. Confirm the exact budget math: ₹{top['price']} + ₹{bot['price']} = ₹{total_p}.
4. Footwear & accessories styling advice (chunky skate sneakers, silver chain, tactical sling).
Keep formatting clean (use simple bolding, no triple asterisks)."""

    ai_reply = call_gemini(prompt)
    if not ai_reply:
        budget_line = f"Total comes to **₹{total_p}** (under your ₹{budget} budget by ₹{under_p}!)" if budget else f"Total outfit price is **₹{total_p}**."
        ai_reply = f"""Here is your curated {outfit_result['title']}:

• **Top**: **{top['name']}** (₹{top['price']}) — 240 GSM combed cotton with an intentional boxy drop-shoulder cut.
• **Bottom**: **{bot['name']}** (₹{bot['price']}) — Relaxed baggy drape with tactical buckle straps and sneaker stacking cuffs.

💰 **Budget Breakdown**: ₹{top['price']} + ₹{bot['price']} = {budget_line}

👟 **Styling Tip**: Finish the look with chunky skate sneakers and a layered silver curb chain for head-to-toe street presence!"""

    # Format reply text to clean any accidental triple asterisks
    clean_reply = ai_reply.replace("***", "**").replace("****", "**")

    return {
        "reply": clean_reply,
        "outfit": outfit_result,
        "recommendations": outfit_result["recommendations"],
        "suggestions": [
            "What shoes should I wear with this?",
            "Can I swap the top for a white tee?",
            "Style an outfit for a casual date night",
            "Show me baggy skate denim"
        ]
    }
