import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { useShop } from '../context/ShopContext';

export const FeaturedProductsSection = () => {
  const { selectedCategory, setSelectedCategory } = useShop();

  const categoriesList = [
    { label: "All Drops", key: "All" },
    { label: "Oversized", key: "Oversized" },
    { label: "Tactical Cargo", key: "Cargo" },
    { label: "Streetwear", key: "Streetwear" },
    { label: "Graphic Tees", key: "Graphic Tees" },
    { label: "Minimal Luxe", key: "Minimal" },
    { label: "Hoodies", key: "Hoodies" }
  ];

  const filteredProducts = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <section id="featured-products" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 space-y-6 md:space-y-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-purple-600 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Featured Catalog</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
              Signature Outfits & Drops
            </h2>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 max-w-full">
            {categoriesList.map(cat => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                  selectedCategory === cat.key
                    ? 'bg-black text-white border-black shadow-md'
                    : 'bg-white/70 text-gray-700 border-white/90 hover:bg-white hover:border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center text-gray-500 font-medium">
            No items found in <span className="font-bold text-black">{selectedCategory}</span>.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
