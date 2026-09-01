import React, { useState } from 'react';
import { ShoppingBag, Ruler, Camera, Heart, ShieldCheck, ArrowLeft, Truck, Sparkles } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';

export const ProductDetailPage = ({ product, onBack }) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    openSizeAssistant,
    openTryOn,
    products
  } = useShop();

  const [activeImage, setActiveImage] = useState(
    product?.image || (product?.images && product?.images[0]) || 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a'
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'L');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || 'Standard');

  const isSaved = isInWishlist(product?.id || product?._id);

  const relatedProducts = products
    .filter(p => (p.category === product?.category) && (p.id !== product?.id && p._id !== product?._id))
    .slice(0, 4);

  const showColorPicker = product?.colors && product.colors.length > 1;

  return (
    <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-fadeIn">
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-extrabold text-gray-700 hover:text-black transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Storefront
      </button>

      {/* Main Proportional PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        
        {/* Left Column: Proportional Image Showcase */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/5] max-h-[540px] mx-auto rounded-3xl overflow-hidden bg-gray-100 border border-gray-200 shadow-xl">
            <img src={activeImage} alt={product?.name} className="w-full h-full object-cover object-top" />
            <button
              onClick={() => toggleWishlist(product?.id || product?._id)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md border shadow-md transition-all ${
                isSaved ? 'bg-rose-500 text-white border-rose-400' : 'bg-white/80 hover:bg-white text-gray-700'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product?.images && product.images.length > 1 && (
            <div className="flex justify-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImage === img ? 'border-black ring-2 ring-black/20 scale-105' : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Details & Actions */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-purple-100 text-purple-700 text-[11px] font-black uppercase tracking-widest inline-block">
              {product?.category || 'Streetwear'}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-black tracking-tight">{product?.name}</h1>
            <p className="text-xs text-gray-500 font-medium">{product?.fit || 'Regular Streetwear Drape'}</p>
          </div>

          {/* Price Card */}
          <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-200">
            <span className="font-display text-3xl font-black text-black">₹{product?.price?.toLocaleString('en-IN')}</span>
            {product?.originalPrice && (
              <span className="text-base font-bold text-gray-400 line-through">₹{product?.originalPrice?.toLocaleString('en-IN')}</span>
            )}
            {product?.discount && (
              <span className="ml-auto text-xs font-black text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-full uppercase">
                {product.discount}
              </span>
            )}
          </div>

          {/* Conditional Color Selector (Only rendered if product has > 1 color) */}
          {showColorPicker && (
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Color: {selectedColor}</label>
              <div className="flex items-center gap-2">
                {product.colors.map(c => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      selectedColor === c.name ? 'border-black ring-4 ring-purple-100 scale-110' : 'border-gray-300 opacity-80'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector + Size AI */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-gray-700 uppercase tracking-wider">Select Size</label>
              <button
                onClick={() => openSizeAssistant(product)}
                className="text-xs font-black text-purple-600 hover:text-purple-800 flex items-center gap-1 bg-purple-50 px-3 py-1 rounded-full border border-purple-200"
              >
                <Ruler className="w-3.5 h-3.5" /> Find My Size ✨
              </button>
            </div>

            <div className="flex gap-2">
              {(product?.sizes || ['S', 'M', 'L', 'XL']).map(sz => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`flex-1 py-3 rounded-2xl text-xs font-black border transition-all ${
                    selectedSize === sz ? 'bg-black text-white border-black shadow-md' : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => addToCart(product, selectedSize, selectedColor)}
              className="w-full py-4 rounded-2xl bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl hover:bg-gray-900 transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-cyan-400" /> Add to Shopping Bag
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => openTryOn(product)}
                className="py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-all"
              >
                <Camera className="w-4 h-4" /> AR Virtual Try-On ✨
              </button>
              <button
                onClick={() => openSizeAssistant(product)}
                className="py-3.5 rounded-2xl bg-gray-900 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg hover:bg-black transition-all border border-purple-500/30"
              >
                <Ruler className="w-4 h-4 text-purple-400" /> AI Size Finder ✨
              </button>
            </div>
          </div>

          {/* Info Accordion */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
              <h4 className="text-xs font-black text-black flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-purple-600" /> Material & Craftsmanship
              </h4>
              <p className="text-xs text-gray-600 font-medium">{product?.description || 'Heavyweight Combed Cotton. Bio-washed for ultimate drape.'}</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
              <h4 className="text-xs font-black text-black flex items-center gap-2">
                <Truck className="w-4 h-4 text-purple-600" /> Express Shipping & Easy Returns
              </h4>
              <p className="text-xs text-gray-600 font-medium">Free shipping on orders over ₹999. 14-day exchange guarantee.</p>
            </div>
          </div>

        </div>

      </div>

      {/* Complete The Look */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-gray-200 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-black text-black flex items-center gap-2">
              Complete The Look <Sparkles className="w-4 h-4 text-purple-600" />
            </h2>
            <span className="text-xs font-bold text-gray-400">Curated category matches</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rel => (
              <ProductCard key={rel.id || rel._id} product={rel} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
