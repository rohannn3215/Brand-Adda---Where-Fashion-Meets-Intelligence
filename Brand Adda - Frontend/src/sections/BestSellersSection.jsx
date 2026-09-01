import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';

export const BestSellersSection = () => {
  const bestSellers = PRODUCTS.filter(p => p.badge === 'BESTSELLER' || p.rating >= 4.8);

  return (
    <section className="py-16 relative bg-gradient-to-b from-transparent via-purple-50/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 text-xs font-black uppercase tracking-widest">
            <Flame className="w-4 h-4 fill-amber-500" />
            <span>Community Fan Favorites</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
            Best Sellers & Cult Classics
          </h2>
          <p className="text-xs font-semibold text-gray-500">
            Over 50,000 units sold. Engineered with double-knit collars and pre-shrunk cotton.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map(product => (
            <ProductCard key={`bestseller-${product.id}`} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
