import React, { useState } from 'react';
import { 
  ArrowLeft, Star, Heart, ShoppingBag, Zap, Camera, Ruler, Truck, RotateCcw, 
  ShieldCheck, Check, ChevronRight, Share2, Tag, Info, Sparkles, MapPin, 
  Flame, Award, Eye, ThumbsUp, Lock
} from 'lucide-react';

export default function ProductDetailWindow({
  product,
  onBack,
  onAddToCart,
  onBuyNow,
  onOpenTryOn,
  onOpenSizeFinder,
  isWishlisted,
  onToggleWishlist,
  showToast
}) {
  if (!product) return null;

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || 'L');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('422005');
  const [pincodeChecked, setPincodeChecked] = useState(true);
  const [activeSpecTab, setActiveSpecTab] = useState('specs'); // 'specs', 'fabric', 'reviews'

  // Calculate discount if not provided
  const discountPercent = product.discount || (
    product.originalPrice && product.originalPrice > product.price
      ? `${Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF`
      : '35% OFF'
  );

  const allImages = [
    product.image,
    product.secondaryImage,
    ...(product.images || [])
  ].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);

  const handlePincodeCheck = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setPincodeChecked(true);
      showToast(`Delivery available for PIN ${pincode}! Express Dispatch ⚡`);
    } else {
      showToast('Please enter a valid 6-digit postal pincode');
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-white pt-20 pb-24 px-4 sm:px-6 lg:px-12 animate-fadeIn">
      {/* Top Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 font-medium">
          <button 
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-white font-bold transition-all border border-white/10 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Back to Catalogue</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="hover:text-gray-300 cursor-pointer" onClick={onBack}>Home</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="hover:text-gray-300 cursor-pointer" onClick={onBack}>{product.category}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-purple-300 font-semibold truncate max-w-[200px] sm:max-w-xs">{product.name}</span>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => onToggleWishlist(product._id || product.id)}
            className={`p-2.5 rounded-full border transition-all cursor-pointer ${
              isWishlisted 
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400' 
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
            }`}
            title="Save to Wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-400 text-rose-400' : ''}`} />
          </button>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: product.name, text: product.description, url: window.location.href }).catch(() => {});
              } else {
                navigator.clipboard?.writeText(window.location.href);
                showToast('Product link copied to clipboard!');
              }
            }}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
            title="Share Product"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Flipkart/Amazon Structured Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: Gallery & Direct Action Buttons (5 Cols) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            
            {/* Vertical Thumbnail Strip */}
            <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto sm:max-h-[520px] pb-2 sm:pb-0 scrollbar-none">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                    activeImage === img
                      ? 'border-purple-500 shadow-lg shadow-purple-500/30 scale-105'
                      : 'border-white/15 opacity-70 hover:opacity-100 hover:border-white/40'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Primary High-Resolution Display Stage */}
            <div className="relative flex-1 aspect-[3/4] sm:aspect-[4/5] rounded-[28px] overflow-hidden bg-black/40 border border-white/15 shadow-2xl group">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                  <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>{product.badge || "Flagship Drop"}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-purple-900/80 backdrop-blur-md border border-purple-400/30 text-purple-200 text-[11px] font-extrabold uppercase">
                  {discountPercent}
                </span>
              </div>

              {/* Verified Quality Tag */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-[11px] text-gray-300">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Genuine Fabric
                </span>
                <span className="text-gray-400 font-medium">Nashik Studio Inspected</span>
              </div>
            </div>

          </div>

          {/* Action Buttons Right Below Gallery (Flipkart / Amazon standard) */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => onAddToCart(product, selectedSize, quantity, selectedColor?.name)}
              className="py-4 px-6 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-purple-400" />
              <span>ADD TO BAG</span>
            </button>

            <button
              onClick={() => onBuyNow(product, selectedSize, quantity, selectedColor?.name)}
              className="py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-black font-black text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-orange-500/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Zap className="w-5 h-5 fill-black" />
              <span>BUY NOW</span>
            </button>
          </div>

          {/* AR Try-On Master Banner Under Buttons */}
          <button
            onClick={() => onOpenTryOn(product, selectedColor)}
            className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-purple-900/60 via-purple-700/50 to-indigo-900/60 hover:from-purple-800/80 hover:to-indigo-800/80 border-2 border-purple-500/50 text-white font-black text-sm sm:text-base flex items-center justify-between shadow-2xl shadow-purple-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/30 border border-purple-400/40 flex items-center justify-center">
                <Camera className="w-5 h-5 text-purple-300" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs uppercase tracking-wider font-extrabold text-purple-300">Brand Adda Virtual Fitting</span>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-purple-400 text-black">AI & AR</span>
                </div>
                <div className="text-sm font-black text-white">Try {selectedColor?.name || 'Garment'} in 3D AR Dressing Room</div>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: Product Meta, Sizing, Colors, Offers, Specs (7 Cols) */}
        {/* ========================================================================= */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Header Brand & Title */}
          <div className="space-y-2 border-b border-white/10 pb-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-purple-400 uppercase tracking-widest bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                BRAND ADDA NASHIK STORE EXCLUSIVE
              </span>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <Check className="w-3.5 h-3.5" />
                <span>In Stock & Ready to Dispatch</span>
              </div>
            </div>

            <h1 className="font-display font-black text-2xl sm:text-4xl text-white tracking-tight leading-tight">
              {product.name}
            </h1>

            <p className="text-sm text-gray-400 font-medium leading-relaxed">
              {product.description}
            </p>

            {/* Ratings Bar Flipkart/Amazon Style */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-xs">
                <span>{product.rating || 4.8}</span>
                <Star className="w-3.5 h-3.5 fill-white text-white" />
              </div>
              <span className="text-xs font-semibold text-gray-400">
                {product.reviewsCount || 42} Customer Ratings &amp; 18 Photos
              </span>
              <span className="text-gray-600">•</span>
              <span className="text-xs font-bold text-purple-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                Brand Assured Quality
              </span>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-white/[0.05] via-white/[0.03] to-transparent border border-white/10 space-y-2">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Special Price</span>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-black text-3xl sm:text-4xl text-white">
                  ₹{product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-base sm:text-lg font-semibold text-gray-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
                <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  {discountPercent}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-gray-400">
              Inclusive of all taxes. Free Express Shipping across Maharashtra and India.
            </p>
          </div>

          {/* Bank Offers & Discounts (Flipkart / Amazon Standard) */}
          <div className="space-y-2.5">
            <span className="text-xs font-black uppercase tracking-wider text-gray-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              Available Offers &amp; Bank Discounts
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5">
                <span className="font-black text-emerald-400 text-sm">₹</span>
                <div>
                  <span className="font-bold text-white">Instant UPI Discount:</span>
                  <p className="text-gray-400 text-[11px]">Flat ₹100 Off on orders above ₹1499 using GooglePay / PhonePe / Paytm.</p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5">
                <span className="font-black text-purple-400 text-sm">⚡</span>
                <div>
                  <span className="font-bold text-white">Brand Adda Club Perk:</span>
                  <p className="text-gray-400 text-[11px]">Earn 50 Reward Coins on this order redeemable on next drop.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Color Selection (Crucial: Switching updates image and AR try-on!) */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-300">
                  Select Color: <span className="text-white font-black">{selectedColor?.name || product.colors[0]?.name}</span>
                </span>
                <span className="text-[11px] font-semibold text-purple-400">
                  {product.colors.length} Colorways Available
                </span>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                {product.colors.map((color, idx) => {
                  const isSelected = (selectedColor?.name === color.name) || (!selectedColor && idx === 0);
                  return (
                    <button
                      key={color.name}
                      onClick={() => {
                        setSelectedColor(color);
                        showToast(`Selected ${color.name} colorway! Try in AR ✨`);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600/30 text-white border-purple-400 shadow-lg scale-105'
                          : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/15'
                      }`}
                    >
                      <span 
                        className="w-4 h-4 rounded-full border border-white/40 shadow-inner flex-shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selection & AI Size Finder Trigger */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-300">
                Select Size: <span className="text-white font-black">{selectedSize}</span>
              </span>
              <button
                onClick={onOpenSizeFinder}
                className="text-xs font-extrabold text-purple-400 hover:text-purple-300 flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 transition-all hover:scale-105 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>AI Size Finder (Camera &amp; Metric)</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              {product.sizes?.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-2xl text-xs font-black border transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'bg-white text-black border-white shadow-xl scale-105'
                      : 'bg-white/5 text-white border-white/15 hover:border-white/40 hover:bg-white/10'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {/* Urgency Stock Status */}
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <span>Hurry, only {product.stockCount || 5} units left in size {selectedSize} at Nashik Warehouse!</span>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-bold text-gray-300">Quantity:</span>
            <div className="flex items-center gap-3 bg-white/5 border border-white/15 rounded-full p-1">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer font-bold"
              >
                -
              </button>
              <span className="font-black text-sm px-2 text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Delivery & Pincode Checker (Flipkart/Amazon Standard) */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
            <span className="text-xs font-bold text-gray-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              Check Delivery Speed &amp; COD Availability
            </span>
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                type="text"
                maxLength="6"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit PIN"
                className="flex-1 bg-black/50 border border-white/15 rounded-xl px-3.5 py-2 text-xs font-bold text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition-all cursor-pointer"
              >
                Check
              </button>
            </form>
            {pincodeChecked && (
              <div className="space-y-1 text-xs text-gray-300 pt-1">
                <p className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <Check className="w-3.5 h-3.5" />
                  Express Delivery to {pincode} by Tomorrow, 5:00 PM
                </p>
                <p className="text-gray-400 text-[11px]">Free delivery on this order • Cash on Delivery Available</p>
              </div>
            )}
          </div>

          {/* Specifications, Fabric Details, Customer Reviews Tabs */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex border-b border-white/10 text-xs font-black">
              {[
                { id: 'specs', label: 'Specifications & Fit' },
                { id: 'fabric', label: 'Material & Care' },
                { id: 'reviews', label: `Reviews (${product.reviewsCount || 42})` }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSpecTab(tab.id)}
                  className={`pb-3 px-4 border-b-2 transition-all cursor-pointer ${
                    activeSpecTab === tab.id
                      ? 'border-purple-500 text-white font-black'
                      : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeSpecTab === 'specs' && (
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-gray-500 block text-[11px]">Fit Silhouette</span>
                  <span className="text-white font-bold">{product.fit || 'Oversized Street Drop'}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-gray-500 block text-[11px]">Category</span>
                  <span className="text-white font-bold">{product.category}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-gray-500 block text-[11px]">Design Origin</span>
                  <span className="text-white font-bold">Brand Adda Nashik Flagship</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-gray-500 block text-[11px]">Neck / Collar</span>
                  <span className="text-white font-bold">Reinforced Ribbed Crew / Camp Collar</span>
                </div>
              </div>
            )}

            {activeSpecTab === 'fabric' && (
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-gray-300 space-y-2">
                <p><span className="text-white font-bold">Fabric Composition:</span> 100% Combed Compact Cotton / Pure Belgian Flax Linen (Tested pre-shrunk).</p>
                <p><span className="text-white font-bold">Weave Density:</span> 240-280 GSM Heavyweight single jersey engineered for structured silhouette.</p>
                <p><span className="text-white font-bold">Wash Care:</span> Machine wash cold with like colors inside out. Do not tumble dry hot. Warm iron inside out.</p>
              </div>
            )}

            {activeSpecTab === 'reviews' && (
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">Rohit Patil (Verified Buyer, Nashik)</span>
                    <div className="flex items-center gap-1 text-emerald-400">
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                    </div>
                  </div>
                  <p className="text-gray-300">The AR fitting tool gave me exact size L and the drape in real life is literally 10/10. Heavy 240 GSM quality is unmatched in this price.</p>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">Ananya Deshmukh (Verified Buyer, Pune)</span>
                    <div className="flex items-center gap-1 text-emerald-400">
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <Star className="w-3 h-3 fill-emerald-400" />
                    </div>
                  </div>
                  <p className="text-gray-300">Ordered for my brother. Fabric feels super premium and color didn't bleed at all after washing. Fast 1-day delivery too!</p>
                </div>
              </div>
            )}
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <Truck className="w-4 h-4 text-purple-400 mx-auto" />
              <span className="font-bold text-white text-[11px] block">Express Delivery</span>
              <span className="text-gray-500 text-[10px]">Across India</span>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <RotateCcw className="w-4 h-4 text-purple-400 mx-auto" />
              <span className="font-bold text-white text-[11px] block">7-Day Exchange</span>
              <span className="text-gray-500 text-[10px]">Zero Questions Asked</span>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <ShieldCheck className="w-4 h-4 text-purple-400 mx-auto" />
              <span className="font-bold text-white text-[11px] block">100% Cotton &amp; Silk</span>
              <span className="text-gray-500 text-[10px]">Certified Fabrics</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
