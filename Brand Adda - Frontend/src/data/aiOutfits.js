export const AI_PRESET_CHIPS = [
  { label: "College party outfit under ₹2500", prompt: "I need a black outfit for a college party under ₹2500" },
  { label: "Casual look under ₹2000", prompt: "Casual look under ₹2000" },
  { label: "Bestsellers", prompt: "Show me the top rated bestsellers bundle" },
  { label: "Wide leg baggy jeans", prompt: "Outfit combo with wide leg baggy denim jeans" },
  { label: "Summer shirts", prompt: "Lightweight summer resort shirt" }
];

export const AI_OUTFIT_RESPONSES =  {
  college: {
    title: "Recommended Outfit",
    tag: "College Party • Casual Edge",
    items: [
      {
        id: "ai-item-1",
        name: "USPA Typographic Polo Tee",
        price: 699,
        image: "/images/graphic_polo_flatlay.png",
        size: "M"   
      },
      {
        id: "ai-item-2",
        name: "Wide Leg Baggy Jeans",
        price: 1499,
        image: "/images/baggy_jeans_flannel.png",
        size: "32"
      },
      {
        id: "ai-item-3",
        name: "Solid Cotton Shirt",
        price: 799,
        image: "/images/solid_shirts_stack.png",
        size: "M"
      }
    ],
    totalPrice: 2997,
    savings: 900,
    reasoning: "Selected based on your request: Try It, You Will Like It! Premium Brand Adda Nashik fit."
  },

  casual: {
    title: "Essential Everyday Casual Fit",
    tag: "Under ₹2000 • Plaid & Polo",
    items: [
      {
        id: "ai-item-4",
        name: "Pastel Plaid Shirt",
        price: 899,
        image: "/images/pastel_plaid_flatlay.png",
        size: "M"
      },
      {
        id: "ai-item-5",
        name: "USPA Pique Polo Tee",
        price: 699,
        image: "/images/graphic_polo_flatlay.png",
        size: "L"
      }
    ],
    totalPrice: 1598,
    savings: 800,
    reasoning: "A versatile dual-shirt bundle engineered for casual everyday streetwear."
  },

  default: {
    title: "Signature Brand Adda Men's Fit",
    tag: "Bestseller Combo",
    items: [
      {
        id: "ai-item-6",
        name: "Solid Cotton Shirt",
        price: 799,
        image: "/images/solid_shirts_stack.png",
        size: "M"
      },
      {
        id: "ai-item-7",
        name: "Wide Leg Baggy Jeans",
        price: 1499,
        image: "/images/baggy_jeans_flannel.png",
        size: "32"
      },
      {
        id: "ai-item-8",
        name: "Madras Plaid Shirt",
        price: 999,
        image: "/images/madras_plaid_shirts.png",
        size: "M"
      }
    ],
    totalPrice: 3297,
    savings: 900,
    reasoning: "Try It, You Will Like It! Our AI algorithm curated your top rated store favorites."
  }
};
