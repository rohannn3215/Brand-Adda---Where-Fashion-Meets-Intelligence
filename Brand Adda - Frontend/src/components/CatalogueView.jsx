import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Search, Filter, Sliders, Star, Heart, ShoppingBag, Camera, 
  Sparkles, Check, ChevronRight, X, ArrowUpRight, Flame, Layers
} from 'lucide-react';

export default function CatalogueView({
  products,
  onBack,
  onSelectProduct,
  onOpenTryOn,
  onAddToCart,
  wishlistedIds = [],
  onToggleWishlist,
  initialCategory = 'All',
  showToast
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState('All');
  const [priceMax, setPriceMax] = useState(3000);
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating'
  const [arOnlyFilter, setArOnlyFilter] = useState(false);
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);

  const categories = [
    { id: 'All', name: 'All Products', count: products.length },
    { id: 'T-Shirts', name: 'T-Shirts (Oversized & Graphics)', count: products.filter(p => p.category === 'T-Shirts').length },
    { id: 'Shirts', name: 'Shirts (Linen, Flannel & Oxford)', count: products.filter(p => p.category === 'Shirts').length },
    { id: 'Jeans', name: 'Jeans (14oz Baggy & Skate)', count: products.filter(p => p.category === 'Jeans').length },
    { id: 'Cargo Pants', name: 'Cargo Pants (Tactical & Parachute)', count: products.filter(p => p.category === 'Cargo Pants').length },
    { id: 'Formal Pants', name: 'Formal Pants (Pleated & Tailored)', count: products.filter(p => p.category === 'Formal Pants').length },
    { id: 'Ethnic Wear', name: 'Ethnic Wear (Chikankari & Kurtas)', count: products.filter(p => p.category === 'Ethnic Wear').length }
  ];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Category match
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = (p.name || '').toLowerCase().includes(query);
        const matchesDesc = (p.description || '').toLowerCase().includes(query);
        const matchesFit = (p.fit || '').toLowerCase().includes(query);
        const matchesColor = (p.colors || []).some(c => c.name.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesFit && !matchesColor) return false;
      }
      // Size match
      if (selectedSize !== 'All' && !(p.sizes || []).includes(selectedSize)) {
        return false;
      }
      // Price match
      if (p.price > priceMax) {
        return false;
      }
      // AR Only
      if (arOnlyFilter && !p.virtualTryOn?.enabled) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 4.8) - (a.rating || 4.8);
      return 0; // featured order
    });
  }, [products, selectedCategory, searchQuery, selectedSize, priceMax, sortBy, arOnlyFilter]);

  // Product names in current category for left sidebar directory
  const categoryProductNames = useMemo(() => {
    const list = selectedCategory === 'All' 
      ? products 
      : products.filter(p => p.category === selectedCategory);
    return list.slice(0, 30);
  }, [products, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#07090E] text-white pt-20 pb-20 px-4 sm:px-6 lg:px-10 animate-fadeIn font-sans">
      
      {/* Top Breadcrumb & Search Bar */}
      <div className="max-w-7xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-white font-bold text-xs sm:text-sm border border-white/10 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Home</span>
          </button>
          <div className="text-sm font-bold text-gray-400 flex items-center gap-1.5">
            <span>Catalogue</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-purple-300 font-black">{selectedCategory}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
              {filteredProducts.length} items
            </span>
          </div>
        </div>

        {/* Search within Catalogue */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword or fabric..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsSidebarOpenMobile(true)}
            className="lg:hidden p-2.5 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 text-xs font-bold flex items-center gap-1.5"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Left Sidebar + Products Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ========================================================================= */}
        {/* LEFT SIDEBAR: Categories, Product Names Directory & Attribute Filters */}
        {/* ========================================================================= */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-80 bg-[#0B0F19] p-6 overflow-y-auto border-r border-white/10 
          transition-transform duration-300 lg:static lg:z-auto lg:w-auto lg:p-0 lg:bg-transparent lg:border-none lg:translate-x-0 lg:col-span-3
          ${isSidebarOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="space-y-6">
            
            {/* Mobile Close Button */}
            <div className="flex items-center justify-between lg:hidden border-b border-white/10 pb-4">
              <span className="font-display font-black text-lg text-white">Filters &amp; Categories</span>
              <button 
                onClick={() => setIsSidebarOpenMobile(false)}
                className="p-2 rounded-full bg-white/10 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 1. Category Switcher */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-purple-400">
                  Shop By Category
                </span>
                <span className="text-[10px] text-gray-500">16 Unique Styles</span>
              </div>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setIsSidebarOpenMobile(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-purple-600/30 text-white border border-purple-500/50 shadow-md font-black'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Left Sidebar Product Names Quick Directory (Crucial user requirement!) */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-gray-300">
                  {selectedCategory === 'All' ? 'Spotlight Styles' : `${selectedCategory} Directory`}
                </span>
                <span className="text-[10px] text-purple-400 font-bold">Quick Jump</span>
              </div>
              <div className="max-h-56 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                {categoryProductNames.map(p => (
                  <button
                    key={p.id || p._id}
                    onClick={() => {
                      onSelectProduct(p);
                      setIsSidebarOpenMobile(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-colors truncate block cursor-pointer group"
                  >
                    <span className="group-hover:text-purple-300 transition-colors">● {p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. AR Try-On Supported Only Filter (Highlighted Feature!) */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-950/40 via-purple-900/30 to-indigo-950/40 border border-purple-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-white flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-purple-400" />
                  <span>3D AR Ready Only</span>
                </span>
                <input
                  type="checkbox"
                  id="arFilter"
                  checked={arOnlyFilter}
                  onChange={(e) => setArOnlyFilter(e.target.checked)}
                  className="w-4 h-4 accent-purple-500 cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-purple-200">
                Filter items equipped with instant camera MediaPipe pose mapping &amp; multi-color AR try-on.
              </p>
            </div>

            {/* 4. Price Filter */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-gray-300">Max Price:</span>
                <span className="text-white font-black">₹{priceMax}</span>
              </div>
              <input
                type="range"
                min="699"
                max="3000"
                step="100"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-500">
                <span>₹699</span>
                <span>₹1800</span>
                <span>₹3000</span>
              </div>
            </div>

            {/* 5. Size Filter */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <span className="text-xs font-black uppercase tracking-wider text-gray-300 block">
                Filter by Size
              </span>
              <div className="flex flex-wrap gap-2">
                {['All', 'S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'].map(sz => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-white text-black border-white shadow-md scale-105'
                        : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset All Filters Button */}
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setSelectedSize('All');
                setPriceMax(3000);
                setArOnlyFilter(false);
                showToast('All filters cleared!');
              }}
              className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              Reset All Filters
            </button>

          </div>
        </aside>

        {/* ========================================================================= */}
        {/* RIGHT AREA: Products Grid, Sorting Bar, Empty State */}
        {/* ========================================================================= */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Header Controls: Count, Active Filter Tags, Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
            <div>
              <span className="text-sm font-black text-white">
                Showing {filteredProducts.length} Premium Styles
              </span>
              <p className="text-xs text-gray-400">
                Crafted in Nashik Workshop • 100% Genuine Cotton, Linen &amp; Silk
              </p>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-bold hidden sm:inline text-xs">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-black/60 border border-white/15 text-white font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-purple-500 cursor-pointer"
              >
                <option value="featured">Featured Drops</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated (4.8+)</option>
              </select>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 animate-pageCrossFade">
              {filteredProducts.map(product => {
                const isItemWishlisted = wishlistedIds.includes(product._id || product.id);
                return (
                  <div
                    key={product.id || product._id}
                    className="group relative bg-[#0E1017] border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/20 flex flex-col justify-between p-4 rounded-3xl"
                  >
                    <div>
                      {/* Image Stage with Hover Effect */}
                      <div 
                        onClick={() => onSelectProduct(product)}
                        className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-black/60 cursor-pointer mb-3.5"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                          <span className="px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-wider">
                            {product.badge || product.category}
                          </span>
                          {product.discount && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-black">
                              {product.discount}
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(product._id || product.id);
                          }}
                          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer z-10 ${
                            isItemWishlisted
                              ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 scale-105'
                              : 'bg-black/60 border-white/20 text-white hover:scale-110'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isItemWishlisted ? 'fill-rose-400 text-rose-400' : ''}`} />
                        </button>

                        {/* AR Try-On Highlight Overlay Button Right on the Image */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTryOn(product);
                          }}
                          className="absolute bottom-2.5 left-2.5 right-2.5 py-2 px-3 rounded-xl bg-purple-950/90 hover:bg-purple-900 backdrop-blur-md border border-purple-400/50 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-xl transition-all hover:scale-102 cursor-pointer z-10"
                        >
                          <Camera className="w-3.5 h-3.5 text-purple-300" />
                          <span>Try In 3D AR ✨</span>
                        </button>
                      </div>

                      {/* Product Meta */}
                      <div className="space-y-1.5" onClick={() => onSelectProduct(product)}>
                        <div className="flex items-center justify-between text-xs cursor-pointer">
                          <span className="font-bold text-purple-400 uppercase tracking-wider text-[10px]">
                            {product.category}
                          </span>
                          <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                            <Star className="w-3 h-3 fill-amber-400" />
                            <span>{product.rating || 4.8}</span>
                          </div>
                        </div>

                        <h3 
                          onClick={() => onSelectProduct(product)}
                          className="font-display font-black text-white text-sm line-clamp-1 hover:text-purple-300 transition-colors cursor-pointer"
                        >
                          {product.name}
                        </h3>

                        <p className="text-xs text-gray-400 line-clamp-1 font-medium">
                          {product.fit || product.description}
                        </p>

                        {/* Color Variations Dots */}
                        {product.colors && product.colors.length > 0 && (
                          <div className="flex items-center gap-1.5 pt-1">
                            {product.colors.map(c => (
                              <span 
                                key={c.name}
                                className="w-3 h-3 rounded-full border border-white/30"
                                style={{ backgroundColor: c.hex }}
                                title={c.name}
                              />
                            ))}
                            <span className="text-[10px] text-gray-500 font-semibold ml-0.5">
                              {product.colors.length}c
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Pricing & Add to Bag CTA */}
                    <div className="pt-3.5 mt-3 border-t border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <span className="font-display font-black text-white text-lg">
                          ₹{product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-500 line-through block">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => onAddToCart(product, product.sizes?.[0] || 'L', 1)}
                        className="py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black text-xs font-black flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mx-auto">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="font-display font-black text-xl text-white">No Matching Styles Found</h3>
              <p className="text-sm text-gray-400 max-w-md mx-auto">
                We couldn't find any products matching "{searchQuery}" under the selected price and size filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setSelectedSize('All');
                  setPriceMax(3000);
                  setArOnlyFilter(false);
                }}
                className="px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition-all cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          )}

        </main>

      </div>

    </div>
  );
}
