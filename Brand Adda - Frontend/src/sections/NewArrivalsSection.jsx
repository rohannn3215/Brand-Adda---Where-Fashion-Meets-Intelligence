import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';

export const NewArrivalsSection = () => {
  const scrollRef = useRef(null);
  const newProducts = PRODUCTS.filter(p => p.isNew || p.badge === 'NEW DROP');

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth / 2 : clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation Controls */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cyan-600 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Just Dropped</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
              New Arrivals Carousel
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-all shadow-sm"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-4 pt-2"
        >
          {newProducts.map(product => (
            <div key={`new-${product.id}`} className="min-w-[280px] sm:min-w-[320px] max-w-[340px] shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
