import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, Info } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Toast = () => {
  const { toast } = useShop();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-8 right-8 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/80 shadow-2xl text-black shadow-purple-500/10"
        >
          {toast.type === 'info' ? (
            <Info className="w-5 h-5 text-gray-600" />
          ) : (
            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          )}
          <span className="text-sm font-medium tracking-tight">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
