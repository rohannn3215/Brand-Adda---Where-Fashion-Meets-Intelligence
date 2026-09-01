import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Star, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const HeroSection = () => {
  const { setIsAiStylistOpen, setSelectedCategory } = useShop();

  const scrollToCatalog = () => {
    const el = document.getElementById('featured-products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      
      {/* Background Radial Glow Circles */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-300/20 to-purple-400/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-gradient-to-bl from-purple-300/20 to-blue-400/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Top Glass Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/80 shadow-glass"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-extrabold uppercase tracking-widest text-black">
                SPRING / SUMMER 2026 DROP LIVE
              </span>
              <span className="text-gray-300">|</span>
              <span className="text-xs font-semibold text-purple-600 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-purple-600" /> 280 GSM Supima Cotton
              </span>
            </motion.div>

            {/* Huge Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95] text-black">
                WEAR YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-900 to-purple-600">
                  ATTITUDE.
                </span>
              </h1>
              <p className="text-base sm:text-xl text-gray-600 max-w-xl font-normal pt-4 leading-relaxed">
                Elevate your daily fit with luxury heavyweight cotton, tactical utility cargo cuts, and AI-driven fashion recommendations.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={scrollToCatalog}
                className="px-8 py-4 rounded-full bg-black hover:bg-gray-900 text-white font-bold text-sm sm:text-base flex items-center gap-3 shadow-2xl shadow-black/20 hover:scale-105 transition-all group"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setIsAiStylistOpen(true)}
                className="px-8 py-4 rounded-full bg-white/80 hover:bg-white text-black font-bold text-sm sm:text-base flex items-center gap-3 border border-white shadow-glass hover:shadow-glass-hover hover:scale-105 transition-all group"
              >
                <Sparkles className="w-5 h-5 text-purple-600 animate-pulse" />
                <span>Ask AI Stylist</span>
              </button>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="pt-6 border-t border-gray-200/60 flex items-center gap-8 text-left"
            >
              <div>
                <span className="font-display font-black text-2xl text-black">100K+</span>
                <p className="text-xs font-semibold text-gray-500">Happy Fits Delivered</p>
              </div>
              <div className="h-8 w-[1px] bg-gray-200" />
              <div>
                <span className="font-display font-black text-2xl text-black">4.9 ★</span>
                <p className="text-xs font-semibold text-gray-500">Over 15,000 Reviews</p>
              </div>
              <div className="h-8 w-[1px] bg-gray-200" />
              <div>
                <span className="font-display font-black text-2xl text-black">280 GSM</span>
                <p className="text-xs font-semibold text-gray-500">Supima Quality</p>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Large Model Visual & Floating Glass Badges */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Main Fashion Model Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/80 group"
            >
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop"
                alt="Brand Adda Fashion Model"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
            </motion.div>

            {/* Floating Glass Badge 1: Top Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -top-4 -right-4 sm:right-0 glass-panel p-3.5 rounded-2xl flex items-center gap-3 border border-white/90 shadow-glass animate-float"
            >
              <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center font-black text-xs">
                280
              </div>
              <div>
                <p className="text-xs font-extrabold text-black">Heavyweight Cotton</p>
                <p className="text-[10px] font-semibold text-gray-500">Zero Shrinkage Tech</p>
              </div>
            </motion.div>

            {/* Floating Glass Badge 2: Bottom Left (AI Fashion Prompt Preview) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              onClick={() => setIsAiStylistOpen(true)}
              className="absolute -bottom-6 -left-4 sm:left-0 glass-panel p-4 rounded-3xl max-w-xs border border-white/90 shadow-2xl cursor-pointer hover:scale-105 transition-transform animate-float-slow"
            >
              <div className="flex items-center gap-2 text-xs font-extrabold text-purple-900">
                <Sparkles className="w-4 h-4 text-purple-600 animate-spin" />
                <span>AI Outfit Bundle • ₹2,497</span>
              </div>
              <p className="text-[11px] text-gray-600 font-medium mt-1">
                "Oversized Black Tee + Tactical Cargo + Sneakers"
              </p>
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200/50 text-[10px] font-bold text-black">
                <span className="text-emerald-600">Matched in 0.4s</span>
                <span className="underline">Try AI Stylist →</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
