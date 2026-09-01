import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Sparkles, User, ShieldCheck, ChevronDown, Menu, X, ArrowRight, Camera, Ruler } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Navbar = ({ onOpenAdminPortal }) => {
  const {
    cartTotalItems,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setSelectedCategory,
    activeView,
    setActiveView,
    openTryOn,
    openSizeAssistant,
    products,
    user
  } = useShop();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (cat) => {
    setActiveView('home');
    setSelectedCategory(cat);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-2xl border-b border-gray-100 py-3 shadow-xs">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          
          {/* Left: Mobile Menu Button & Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => {
                setActiveView('home');
                setSelectedCategory('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-left focus:outline-none"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-display text-xl sm:text-2xl lg:text-3xl font-black tracking-tighter text-black">
                  BRAND <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-purple-900 to-purple-600">ADDA</span>
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              </div>
              <p className="text-[9px] sm:text-[10px] font-extrabold tracking-widest text-purple-600 uppercase -mt-1">
                Try It, You Will Like It.
              </p>
            </button>
          </div>

          {/* Center macOS Search Bar (Ask AI Trigger) */}
          <div className="flex-1 max-w-xs sm:max-w-sm hidden md:block">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full pl-4 pr-3 py-2 rounded-full bg-gray-100/90 hover:bg-white border border-gray-200 text-xs text-gray-500 font-medium flex items-center justify-between shadow-inner transition-all"
            >
              <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-purple-600" /> Ask AI search...</span>
              <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
                <Search className="w-3 h-3" />
              </div>
            </button>
          </div>

          {/* Clean Shopping Category Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-5 text-xs font-extrabold text-gray-700">
            <button
              onClick={() => handleCategoryClick('All')}
              className={`hover:text-black transition-colors ${activeView === 'home' ? 'text-black font-black' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => handleCategoryClick('Oversized T-Shirts')}
              className="hover:text-black transition-colors"
            >
              Oversized Tees
            </button>
            <button
              onClick={() => handleCategoryClick('Jeans')}
              className="hover:text-black transition-colors"
            >
              Baggy Denim
            </button>
            <button
              onClick={() => handleCategoryClick('Cargo Pants')}
              className="hover:text-black transition-colors"
            >
              Cargos
            </button>
            <button
              onClick={() => handleCategoryClick('Shirts')}
              className="hover:text-black transition-colors"
            >
              Shirts
            </button>
            <button
              onClick={() => openTryOn(products[0])}
              className="hover:text-purple-600 transition-colors flex items-center gap-1 text-purple-900 font-extrabold"
            >
              <Camera className="w-3.5 h-3.5 text-purple-600" /> AR Virtual Try-On ✨
            </button>
            <button
              onClick={() => openSizeAssistant(products[0])}
              className="hover:text-purple-600 transition-colors flex items-center gap-1 text-gray-700 font-extrabold"
            >
              <Ruler className="w-3.5 h-3.5 text-purple-600" /> AI Size Finder ✨
            </button>
          </nav>

          {/* Actions & Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Ask AI Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="px-3.5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-black text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" /> Ask AI ✨
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full text-rose-500 bg-white hover:bg-rose-50 border border-gray-200 shadow-xs transition-all"
            >
              <Heart className="w-4 h-4 fill-rose-500" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative p-2.5 rounded-full text-black bg-white hover:bg-gray-100 border border-gray-200 shadow-xs transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-black text-white text-[9px] font-bold flex items-center justify-center">
                  {cartTotalItems}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white border border-gray-200 shadow-xs hover:border-gray-300 transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-extrabold">
                  {user ? user.name.slice(0, 2).toUpperCase() : 'BA'}
                </div>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-gray-200 shadow-2xl p-2 z-50 animate-fadeIn space-y-1">
                  <div className="p-3 border-b border-gray-100">
                    <p className="text-xs font-black text-black">{user ? user.name : 'Ryman Alex'}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{user ? user.email : 'user@brandadda.com'}</p>
                  </div>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onOpenAdminPortal();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-gray-100 text-gray-900 text-xs font-extrabold flex items-center gap-2 transition-colors text-left"
                  >
                    <ShieldCheck className="w-4 h-4 text-gray-700" /> Admin Executive Portal
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-gray-200 bg-white/95 backdrop-blur-xl p-4 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 text-xs font-extrabold">
            <button
              onClick={() => handleCategoryClick('All')}
              className="p-3 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-left transition-all"
            >
              Home Feed
            </button>
            <button
              onClick={() => handleCategoryClick('Oversized T-Shirts')}
              className="p-3 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-left transition-all"
            >
              Oversized Tees
            </button>
            <button
              onClick={() => handleCategoryClick('Jeans')}
              className="p-3 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-left transition-all"
            >
              Baggy Denim
            </button>
            <button
              onClick={() => handleCategoryClick('Cargo Pants')}
              className="p-3 rounded-xl bg-gray-100 hover:bg-black hover:text-white text-left transition-all"
            >
              Cargo Pants
            </button>
          </div>

          <div className="pt-2 border-t border-gray-100 space-y-2">
            <button
              onClick={() => { openTryOn(products[0]); setMobileMenuOpen(false); }}
              className="w-full p-3 rounded-xl bg-gradient-to-r from-purple-900 to-black text-white text-xs font-black flex items-center justify-between shadow-md"
            >
              <span className="flex items-center gap-2"><Camera className="w-4 h-4 text-purple-400" /> AR Virtual Try-On</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => { openSizeAssistant(products[0]); setMobileMenuOpen(false); }}
              className="w-full p-3 rounded-xl bg-purple-50 text-purple-950 text-xs font-black flex items-center justify-between border border-purple-200"
            >
              <span className="flex items-center gap-2"><Ruler className="w-4 h-4 text-purple-600" /> AI Size Finder</span>
              <ArrowRight className="w-4 h-4 text-purple-600" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
