import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Ruler, Camera, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { RatingStars } from '../common/RatingStars';

export const ProductCard = ({ product }) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    openSizeAssistant,
    openTryOn
  } = useShop();

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "L");
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || "Standard");
  const [isHovered, setIsHovered] = useState(false);

  const isSaved = isInWishlist(product.id || product._id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card group rounded-3xl p-4 flex flex-col justify-between relative overflow-hidden h-full"
    >
      {/* Top Image Showcase */}
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100/60 border border-gray-200/50">
        
        {/* Secondary image flip on hover */}
        <img
          src={isHovered && product.secondaryImage ? product.secondaryImage : (product.image || (product.images && product.images[0]))}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/85 backdrop-blur-md text-white border border-white/20 shadow-md">
              {product.badge}
            </span>
          )}
          {product.discount && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500 text-white shadow-sm">
              {product.discount}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => toggleWishlist(product.id || product._id)}
          aria-label="Add to Wishlist"
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md border transition-all shadow-sm ${
            isSaved
              ? 'bg-rose-500 border-rose-400 text-white'
              : 'bg-white/80 hover:bg-white border-white/80 text-gray-700 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
        </motion.button>

        {/* Quick Actions Hover Overlay (Try On & Quick View) */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
          <button
            onClick={() => openTryOn(product)}
            className="flex-1 py-2 rounded-xl bg-purple-600/90 backdrop-blur-md hover:bg-purple-700 text-white text-[11px] font-extrabold flex items-center justify-center gap-1 border border-purple-400 shadow-lg transition-all"
          >
            <Camera className="w-3.5 h-3.5" /> Try On ✨
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            className="p-2 rounded-xl bg-white/90 backdrop-blur-md hover:bg-white text-black border border-white shadow-lg"
            title="Quick View"
          >
            <Eye className="w-4 h-4 text-purple-600" />
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="mt-4 space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
              {product.category}
            </span>
            <RatingStars rating={product.rating || 4.5} reviewsCount={product.reviewsCount || 12} />
          </div>

          <h3 className="font-display text-sm font-bold text-black mt-1 line-clamp-1 group-hover:text-purple-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-baseline justify-between mt-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-base font-extrabold text-black">
                ₹{product.price?.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-xs font-medium text-gray-400 line-through">
                  ₹{product.originalPrice?.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            {/* Find My Size Button */}
            <button
              onClick={() => openSizeAssistant(product)}
              className="text-[10px] font-black text-purple-600 hover:text-purple-800 flex items-center gap-1 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100"
            >
              <Ruler className="w-3 h-3" /> Size AI ✨
            </button>
          </div>
        </div>

        {/* Interactive Controls (Colors & Sizes) */}
        <div className="space-y-2 pt-2 border-t border-gray-100">
          {/* Color Swatches */}
          {product.colors && (
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    selectedColor === c.name ? 'ring-2 ring-black scale-110' : 'border-gray-300 opacity-70'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          )}

          {/* Size Pills */}
          {product.sizes && (
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold transition-all border ${
                    selectedSize === s
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Add To Cart Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => addToCart(product, selectedSize, selectedColor)}
            className="w-full mt-2 py-2.5 rounded-2xl bg-black hover:bg-gray-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
            Add To Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
