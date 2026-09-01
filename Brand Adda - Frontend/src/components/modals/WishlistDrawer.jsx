import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';

export const WishlistDrawer = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart
  } = useShop();

  const wishlistProducts = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white/90 backdrop-blur-2xl border-l border-white/80 shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md">
                  <Heart className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-black">Your Wishlist</h2>
                  <p className="text-xs font-semibold text-gray-500">{wishlistProducts.length} saved styles</p>
                </div>
              </div>

              <button
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-400">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">No saved styles yet</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-xs">
                      Tap the heart icon on any product to save it to your personal closet collection.
                    </p>
                  </div>
                </div>
              ) : (
                wishlistProducts.map(product => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 p-3.5 rounded-2xl bg-white/80 border border-gray-100 shadow-sm relative group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover rounded-xl border border-gray-200"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-black line-clamp-1 pr-6">{product.name}</h4>
                        <p className="text-xs font-bold text-purple-600 mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                      </div>

                      <button
                        onClick={() => {
                          addToCart(product);
                          toggleWishlist(product.id);
                        }}
                        className="mt-2 py-1.5 px-3 rounded-full bg-black text-white text-[11px] font-bold flex items-center justify-center gap-1.5 hover:bg-gray-800 transition-all"
                      >
                        <ShoppingBag className="w-3 h-3 text-cyan-400" />
                        Move to Bag
                      </button>
                    </div>

                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 text-gray-400 hover:text-rose-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
