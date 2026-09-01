import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Flame, Sparkles, Truck, RotateCcw, ShieldCheck, ChevronRight, Tag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { CATEGORY_ICON_LIST } from '../../data/products';

export const MacSidebar = () => {
  const { selectedCategory, setSelectedCategory } = useShop();

  return (
    <aside className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-3xl p-5 shadow-lg shadow-black/[0.03] space-y-6 flex flex-col justify-between h-full">
      
      {/* Categories Section Header */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-2">
          Categories
        </h3>

        <nav className="space-y-1">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
              selectedCategory === "All"
                ? "bg-black text-white shadow-sm"
                : "text-gray-700 hover:bg-gray-100/80"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>All Men's Drops</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          {CATEGORY_ICON_LIST.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between transition-all ${
                  isActive
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100/80 hover:text-black"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Shirt className="w-4 h-4 opacity-70" />
                  <span>{cat.label}</span>
                </div>
                <span className={`text-[10px] font-semibold ${isActive ? 'text-gray-300' : 'text-gray-400'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Promo Banner Card */}
      <div className="relative rounded-2xl p-4 overflow-hidden bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white space-y-3 shadow-md">
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase bg-white/20 backdrop-blur-md text-white border border-white/30">
          Summer Sale
        </span>
        <div>
          <h4 className="font-display font-black text-base leading-tight">Up to 50% Off</h4>
          <p className="text-[11px] text-blue-100 mt-0.5">Heavyweight Supima Cotton & Tactical Cargos</p>
        </div>
        <button
          onClick={() => setSelectedCategory("All")}
          className="w-full py-2 rounded-xl bg-white text-black text-xs font-extrabold shadow-sm hover:bg-blue-50 transition-all"
        >
          Shop Now
        </button>
      </div>

      {/* Trust Guarantee Badges */}
      <div className="pt-3 border-t border-gray-100 space-y-2.5 text-[11px] font-semibold text-gray-500">
        <div className="flex items-center gap-2.5">
          <Truck className="w-4 h-4 text-emerald-500 shrink-0" />
          <div>
            <p className="text-black font-bold">Free Shipping</p>
            <p className="text-[10px] text-gray-400">On orders above ₹999</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <RotateCcw className="w-4 h-4 text-purple-500 shrink-0" />
          <div>
            <p className="text-black font-bold">Easy Returns</p>
            <p className="text-[10px] text-gray-400">14 days return policy</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0" />
          <div>
            <p className="text-black font-bold">Secure Payment</p>
            <p className="text-[10px] text-gray-400">100% secure checkout</p>
          </div>
        </div>
      </div>

    </aside>
  );
};
