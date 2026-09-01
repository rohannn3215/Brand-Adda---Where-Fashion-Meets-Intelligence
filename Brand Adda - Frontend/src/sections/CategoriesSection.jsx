import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useShop } from '../context/ShopContext';

export const CategoriesSection = () => {
  const { setSelectedCategory } = useShop();

  const handleCategoryClick = (catKey) => {
    setSelectedCategory(catKey);
    const element = document.getElementById('featured-products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 space-y-4 md:space-y-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-purple-600 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Curated Collections</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-black">
              Explore Trending Fits
            </h2>
          </div>
          <p className="text-xs font-semibold text-gray-500 max-w-sm">
            From relaxed 280 GSM oversized drops to tactical multi-pocket utility cargo pants.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => handleCategoryClick(cat.key)}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-glass border border-white/80"
            >
              {/* Image background with zoom */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />

              {/* Glass Frosted Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/30">
                    {cat.count}
                  </span>

                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-purple-300 tracking-wider uppercase">{cat.tagline}</p>
                  <h3 className="font-display text-2xl font-black text-white mt-0.5">{cat.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
