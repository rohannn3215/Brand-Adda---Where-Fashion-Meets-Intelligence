import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from '../common/RatingStars';

export const QuickViewModal = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist
  } = useShop();

  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImage, setActiveImage] = useState("");

  if (!quickViewProduct) return null;

  const colorToUse = selectedColor || quickViewProduct.colors?.[0]?.name || "Standard";
  const imageToUse = activeImage || quickViewProduct.image;
  const isSaved = isInWishlist(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black/50 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-white/95 backdrop-blur-2xl rounded-3xl border border-white shadow-2xl overflow-hidden z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 border border-gray-200 hover:bg-white text-gray-700 transition-colors shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image Showcase */}
          <div className="p-6 bg-gray-50/60 flex flex-col justify-between">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-gray-200 shadow-inner group">
              <img
                src={imageToUse}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {quickViewProduct.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/80 backdrop-blur-md text-white border border-white/20">
                  {quickViewProduct.badge}
                </span>
              )}
            </div>

            {/* Thumbnail switcher */}
            {quickViewProduct.secondaryImage && (
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setActiveImage(quickViewProduct.image)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                    imageToUse === quickViewProduct.image ? 'border-black scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={quickViewProduct.image} alt="Primary view" className="w-full h-full object-cover" />
                </button>
                <button
                  onClick={() => setActiveImage(quickViewProduct.secondaryImage)}
                  className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all ${
                    imageToUse === quickViewProduct.secondaryImage ? 'border-black scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={quickViewProduct.secondaryImage} alt="Alternate view" className="w-full h-full object-cover" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Details & Actions */}
          <div className="p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
                  {quickViewProduct.category}
                </span>
                <RatingStars rating={quickViewProduct.rating} reviewsCount={quickViewProduct.reviewsCount} />
              </div>

              <h3 className="text-xl font-bold font-display text-black mt-1 leading-snug">
                {quickViewProduct.name}
              </h3>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-2xl font-extrabold font-display text-black">
                  ₹{quickViewProduct.price.toLocaleString('en-IN')}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm font-semibold text-gray-400 line-through">
                    ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {quickViewProduct.discount && (
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {quickViewProduct.discount}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mt-3">
                {quickViewProduct.description}
              </p>
            </div>

            {/* Color Swatches */}
            {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-2">
                  Color: <span className="text-black font-extrabold">{colorToUse}</span>
                </label>
                <div className="flex gap-2.5">
                  {quickViewProduct.colors.map(c => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                        colorToUse === c.name ? 'border-black scale-110 shadow-sm' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {colorToUse === c.name && (
                        <Check className={`w-3.5 h-3.5 ${c.hex === '#FFFFFF' || c.hex === '#F3F4F6' ? 'text-black' : 'text-white'}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {quickViewProduct.sizes && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-gray-700">Select Size</label>
                  <span className="text-[10px] text-gray-400 font-semibold cursor-pointer underline">Size Chart</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        selectedSize === s
                          ? 'bg-black text-white border-black shadow-sm'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addToCart(quickViewProduct, selectedSize, colorToUse);
                    setQuickViewProduct(null);
                  }}
                  className="flex-1 py-3.5 rounded-2xl bg-black hover:bg-gray-900 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-black/10 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-cyan-400" />
                  Add To Cart
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    isSaved
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="flex items-center justify-between text-[10px] font-semibold text-gray-500 pt-2 border-t border-gray-100">
                <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5 text-emerald-500" /> Dispatch in 24 hrs</span>
                <span className="flex items-center gap-1"><RotateCcw className="w-3.5 h-3.5 text-purple-500" /> 7 Days Free Returns</span>
                <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> 100% Cotton</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
