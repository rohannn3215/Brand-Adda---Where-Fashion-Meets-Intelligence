import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const MacHeroBanner = () => {
  const { setSelectedCategory } = useShop();
  const [activeSlide, setActiveSlide] = useState(1);

  const slides = [
    {
      id: 1,
      tag: "Try It, You Will Like It.",
      title: "Solid Cotton & Plaid Shirt Collections",
      subtitle: "100% Combed Cotton Folded Shirt Stacks directly from Brand Adda Nashik store shelves.",
      image: "/images/solid_shirts_stack.png"
    },
    {
      id: 2,
      tag: "Signature Denim Drop",
      title: "Wide-Leg Shaded Baggy Jeans",
      subtitle: "14oz heavy rigid denim paired with oversized plaid boxy flannel overshirts.",
      image: "/images/baggy_jeans_flannel.png"
    },
    {
      id: 3,
      tag: "Instagram Viral Flatlay",
      title: "Pastel Plaid & USPA Polo Collection",
      subtitle: "Soft gingham check shirts and heavy pique cotton graphic polo tees.",
      image: "/images/pastel_plaid_flatlay.png"
    }
  ];

  const currentSlide = slides.find(s => s.id === activeSlide) || slides[0];

  const handleNext = () => {
    setActiveSlide(prev => (prev === 3 ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setActiveSlide(prev => (prev === 1 ? 3 : prev - 1));
  };

  return (
    <div className="relative rounded-3xl bg-gradient-to-r from-purple-100/70 via-blue-50/70 to-purple-50/70 border border-white/90 p-8 sm:p-10 shadow-lg shadow-black/[0.02] overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Copy Column */}
        <div className="md:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold text-purple-700 bg-white/90 border border-white shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse" />
            <span>{currentSlide.tag}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black text-black tracking-tight leading-[1.05]">
            {currentSlide.title}
          </h1>

          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-md">
            {currentSlide.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                setSelectedCategory("All");
                const el = document.getElementById("trending-grid");
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-full bg-black hover:bg-gray-800 text-white font-bold text-xs flex items-center gap-2 shadow-md hover:scale-105 transition-all"
            >
              <span>Shop Collection</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => alert("🎬 Brand Adda Nashik Store Virtual Tour Playing!")}
              className="px-5 py-3 rounded-full bg-white/80 hover:bg-white text-black font-bold text-xs flex items-center gap-2 border border-white shadow-xs transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-black" />
              <span>Store Tour</span>
            </button>
          </div>

          {/* Slide Pagination & Arrows */}
          <div className="pt-6 flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
              <span className="text-black">0{activeSlide}</span>
              <div className="w-16 h-[2px] bg-gray-200 relative overflow-hidden rounded-full">
                <div
                  className="h-full bg-black transition-all duration-300"
                  style={{ width: `${(activeSlide / 3) * 100}%` }}
                />
              </div>
              <span>03</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white/80 hover:bg-white border border-gray-200 text-gray-700 shadow-xs transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white/80 hover:bg-white border border-gray-200 text-gray-700 shadow-xs transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Right Model/Product Visual (Uses local image) */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-full max-w-xs aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
};
