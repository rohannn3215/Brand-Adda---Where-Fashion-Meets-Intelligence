import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartTotalItems,
    clearCart
  } = useShop();

  const freeShippingThreshold = 999;
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
          />

          {/* Drawer Container */}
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
                <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center shadow-md">
                  <ShoppingBag className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-black">Your Cart</h2>
                  <p className="text-xs font-semibold text-gray-500">{cartTotalItems} {cartTotalItems === 1 ? 'item' : 'items'} selected</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-gray-400 hover:text-rose-600 font-semibold px-2 py-1 transition-colors"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="px-6 py-3 bg-gray-50/80 border-b border-gray-200/50">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-600" />
                  {cartSubtotal >= freeShippingThreshold ? (
                    <span className="text-emerald-600 font-bold">You unlocked FREE Express Delivery! 🚀</span>
                  ) : (
                    <span>Add ₹{(freeShippingThreshold - cartSubtotal).toLocaleString('en-IN')} more for Free Shipping</span>
                  )}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">Your bag is empty</p>
                    <p className="text-xs text-gray-500 mt-1 max-w-xs">
                      Explore our oversized drop or ask our AI Stylist to generate a personalized look for you.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold shadow-md hover:bg-gray-800 transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 p-3.5 rounded-2xl bg-white/80 border border-gray-100 shadow-sm relative group"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl border border-gray-200"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-black line-clamp-1 pr-6">{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700">
                            Size: {item.size}
                          </span>
                          <span className="text-[11px] font-medium text-gray-500">
                            {item.color}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="font-display font-extrabold text-sm text-black">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>

                        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:text-black text-gray-500 focus:outline-none"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold px-1 text-black">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:text-black text-gray-500 focus:outline-none"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-3 right-3 text-gray-400 hover:text-rose-500 transition-colors p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout CTA */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-gray-200/80 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span>₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Estimated Express Shipping</span>
                    <span>{cartSubtotal >= freeShippingThreshold ? <span className="text-emerald-600 font-bold">FREE</span> : '₹99'}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-black pt-2 border-t border-gray-100">
                    <span>Total Amount</span>
                    <span>₹{(cartSubtotal + (cartSubtotal >= freeShippingThreshold ? 0 : 99)).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => alert("🎉 Thank you for checking out Brand Adda Demo! Modern checkout flow complete.")}
                  className="w-full py-4 rounded-2xl bg-black hover:bg-gray-900 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-black/10 group transition-all"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>256-Bit SSL Encrypted Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
