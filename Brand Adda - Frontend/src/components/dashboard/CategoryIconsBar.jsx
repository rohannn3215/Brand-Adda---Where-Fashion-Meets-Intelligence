import React from 'react';
import { motion } from 'framer-motion';
import { Shirt, Flame, Layers, Scissors, Package, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CategoryIconsBar = () => {
  const { selectedCategory, setSelectedCategory } = useShop();

  const categories = [
    { id: "All", name: "All Drops", icon: Sparkles },
    { id: "Oversized T-Shirts", name: "Oversized Tees", icon: Shirt },
    { id: "Shirts", name: "Cotton & Resort Shirts", icon: Layers },
    { id: "Jeans", name: "Baggy Wide-Leg Denim", icon: Scissors },
    { id: "Cargo Pants", name: "Tactical Cargos", icon: Package }
  ];

  return (
    <div className="py-2">
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat) => {
          const IconComp = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border shrink-0 ${
                isActive
                  ? "bg-black text-white border-black shadow-md ring-2 ring-purple-400/30 font-black"
                  : "bg-white/90 text-gray-800 border-gray-200 hover:bg-white shadow-xs"
              }`}
            >
              <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${isActive ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                <IconComp className="w-3.5 h-3.5" />
              </div>
              <span>{cat.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
