import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Camera, 
  Ruler, 
  Heart, 
  ShoppingBag, 
  ChevronDown,
  ArrowUpRight,
  Shirt,
  Flame,
  Star,
  X,
  Check,
  Layers,
  Scissors,
  Eye,
  Send,
  Bot,
  User,
  RotateCcw,
  ShieldCheck,
  Truck,
  RotateCw,
  Plus,
  Minus,
  KeyRound,
  ArrowLeft,
  LogOut
} from 'lucide-react';
import { PRODUCTS } from './data/products';
import mascotBg from './assets/mascot bg.png';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';
import UserAccountModal from './components/UserAccountModal';
import CheckoutModal from './components/CheckoutModal';
import WelcomeLoader from './components/WelcomeLoader';
import AIFashionStudio from './components/AIFashionStudio';
import ARVirtualTryOnStudio from './components/ARVirtualTryOnStudio';
import { apiClient } from './api/apiClient';

export default function App() {
  const [showWelcomeLoader, setShowWelcomeLoader] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('tshirts'); // 'shirts', 'tshirts', 'pants'
  const [wishlistCount, setWishlistCount] = useState(2);
  const [wishlistedIds, setWishlistedIds] = useState(['p1', 'p9']);

  // Dynamic Catalogue state (synced with MongoDB backend + fallback)
  const [catalogueProducts, setCatalogueProducts] = useState(PRODUCTS);

  // Auth & User State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('brandadda_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [currentToken, setCurrentToken] = useState(() => localStorage.getItem('brandadda_token') || null);

  // Cart State with Full Items
  const [cartItems, setCartItems] = useState([
    {
      id: 'c1',
      productId: 'p1',
      name: 'Japanese Typo Oversized Tee',
      price: 799,
      size: 'L',
      color: 'Beige Sand',
      image: '/images/shirt_1_primary_1788269664711.png',
      quantity: 1
    },
    {
      id: 'c2',
      productId: 'p9',
      name: '14oz Light Wash Wide-Leg Skate Denim',
      price: 1499,
      size: '32',
      color: 'Ice Blue Wash',
      image: '/images/jeans_1_primary_1788269824857.png',
      quantity: 1
    }
  ]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Windows / Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isUserAccountOpen, setIsUserAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSizeFinderOpen, setIsSizeFinderOpen] = useState(false);
  const [isAskAiOpen, setIsAskAiOpen] = useState(false);
  const [askAiQuery, setAskAiQuery] = useState('');
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnItem, setTryOnItem] = useState(PRODUCTS[0]);
  
  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  // Size Finder interactive state
  const [heightVal, setHeightVal] = useState(175);
  const [weightVal, setWeightVal] = useState(72);
  const [fitPreference, setFitPreference] = useState('Oversized');

  // Product window interactive state
  const [selectedSize, setSelectedSize] = useState('L');
  const [productQuantity, setProductQuantity] = useState(1);
  const [activeDetailImage, setActiveDetailImage] = useState(null);

  // Ask AI Chat state
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: "Hey! I'm Aria, your Brand Adda AI Stylist ✨. Looking for the perfect streetwear drop, fit guidance, or styling advice?"
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  // AR Try-on simulation state
  const [tryOnAngle, setTryOnAngle] = useState(0);
  const [tryOnLighting, setTryOnLighting] = useState('studio');

  // Fetch live products from backend
  const refreshCatalogue = async () => {
    try {
      const res = await apiClient.getProducts();
      if (res.success && res.data && res.data.length > 0) {
        setCatalogueProducts(res.data);
      }
    } catch (err) {
      console.log('Using static products:', err.message);
    }
  };

  useEffect(() => {
    refreshCatalogue();

    // Verify token with backend
    if (currentToken) {
      apiClient.me().then(res => {
        if (res.success && res.data) {
          setCurrentUser(res.data);
          localStorage.setItem('brandadda_user', JSON.stringify(res.data));
        }
      }).catch(() => {});
    }
  }, [currentToken]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleAuthSuccess = (user, token) => {
    setCurrentUser(user);
    setCurrentToken(token);
    if (user.role === 'admin') {
      showToast(`Welcome Master Admin! You can access the Admin Console ✨`);
    } else {
      showToast(`Welcome back, ${user.name}! 🚀`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('brandadda_token');
    localStorage.removeItem('brandadda_user');
    setCurrentToken(null);
    setCurrentUser(null);
    setIsAdminPanelOpen(false);
    setIsUserAccountOpen(false);
    showToast('Signed out successfully');
  };

  const handleAddToCart = (product, size = selectedSize, qty = 1) => {
    const prodId = product._id || product.id;
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.productId === prodId && item.size === size);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `c-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
            productId: prodId,
            name: product.name,
            price: product.price,
            size,
            color: product.colors?.[0]?.name || 'Standard',
            image: product.image || (product.images && product.images[0]),
            quantity: qty
          }
        ];
      }
    });
    showToast(`Added ${qty}x "${product.name}" (${size}) to Bag! 🛍️`);
  };

  const handleUpdateCartQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === itemId ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    showToast('Item removed from bag');
  };

  const handleOrderSuccess = (order) => {
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsUserAccountOpen(true);
    showToast(`Order ${order.orderNumber} confirmed! Track it in My Orders 📦`);
  };

  const toggleWishlist = (productId) => {
    if (wishlistedIds.includes(productId)) {
      setWishlistedIds(prev => prev.filter(id => id !== productId));
      setWishlistCount(prev => Math.max(0, prev - 1));
      showToast('Removed from wishlist');
    } else {
      setWishlistedIds(prev => [...prev, productId]);
      setWishlistCount(prev => prev + 1);
      showToast('Saved to wishlist! ❤️');
    }
  };

  const scrollToCatalogue = (tab) => {
    if (tab) {
      if (tab === 'jeans') setActiveTab('pants');
      else setActiveTab(tab);
    }
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes?.[1] || product.sizes?.[0] || 'L');
    setProductQuantity(1);
    setActiveDetailImage(product.image);
  };

  const openTryOnForProduct = (product) => {
    setTryOnItem(product || PRODUCTS[0]);
    setIsTryOnOpen(true);
  };

  // AI Size Calculation formula
  const calculateAiSize = () => {
    if (heightVal < 165) return fitPreference === 'Oversized' ? 'M' : 'S';
    if (heightVal <= 178) return fitPreference === 'Oversized' ? 'L' : 'M';
    if (heightVal <= 186) return fitPreference === 'Oversized' ? 'XL' : 'L';
    return fitPreference === 'Oversized' ? 'XXL' : 'XL';
  };

  // Ask AI Chat / Search handler - launches Aria Studio with query
  const handleSendChat = (presetText) => {
    const textToSend = (presetText || searchQuery || '').trim();
    setAskAiQuery(textToSend);
    setIsAskAiOpen(true);
  };

  // Filter catalogue by the 3 specified tabs: shirts, tshirts, pants
  const getFilteredProducts = () => {
    if (activeTab === 'shirts') {
      return catalogueProducts.filter(p => 
        p.category === 'Shirts' || p.category === 'Shirt'
      );
    }
    if (activeTab === 'tshirts') {
      return catalogueProducts.filter(p => 
        p.category === 'T-Shirts' || p.category === 'Oversized T-Shirts' || p.category === 'T-Shirt'
      );
    }
    if (activeTab === 'pants' || activeTab === 'jeans') {
      return catalogueProducts.filter(p => 
        p.category === 'Pants' || p.category === 'Jeans' || p.category === 'Cargo Pants'
      );
    }
    return catalogueProducts;
  };

  const currentProducts = getFilteredProducts();

  const heroFeatures = [
    {
      icon: Shirt,
      title: 'Premium Heavyweight Fits',
      desc: '240 GSM combed cotton tees & 14oz rigid baggy denim'
    },
    {
      icon: Sparkles,
      title: 'AI Virtual Try-On & Fit Finder',
      desc: 'Instant visual sizing powered by smart intelligence'
    },
    {
      icon: Flame,
      title: 'Exclusive Weekly Drops',
      desc: 'Limited streetwear drops straight from our Nashik store'
    }
  ];

  // Dedicated Full-Page Admin Dashboard View (Zero overlapping with storefront)
  if (isAdminPanelOpen) {
    return (
      <div className="min-h-screen w-full bg-[#06070A] text-white animate-pageCrossFade">
        <AdminPanel
          isOpen={true}
          onClose={() => setIsAdminPanelOpen(false)}
          user={currentUser}
          onLogout={() => {
            handleLogout();
            setIsAdminPanelOpen(false);
          }}
          showToast={showToast}
          onProductsUpdated={refreshCatalogue}
        />
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-black text-xs font-black shadow-2xl border border-black/10 animate-slideUp">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#000000] p-3 sm:p-5 md:p-6 lg:p-8 flex flex-col box-border font-sans selection:bg-purple-600 selection:text-white">

      {/* 0. Fullscreen Cinematic Welcome Entrance Screen Overlay */}
      {showWelcomeLoader && (
        <WelcomeLoader onComplete={() => setShowWelcomeLoader(false)} />
      )}

      {/* ========================================================================= */}
      {/* ONE UNIFIED APPLE CURVED CANVAS FOR THE ENTIRE WEBSITE */}
      {/* ========================================================================= */}
      <div className="apple-curved-canvas w-full relative overflow-hidden bg-[#07080B] flex flex-col shadow-2xl">
        
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Inside the unified canvas) */}
        {/* ========================================================================= */}
        <div className="relative w-full min-h-[calc(100vh-1.5rem)] sm:min-h-[calc(100vh-2.5rem)] md:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
          
          {/* Full-width Background Image: mascot bg.png */}
          <div className="absolute inset-0 z-0">
            <img 
              src={mascotBg} 
              alt="Brand Adda Landing" 
              className="w-full h-full object-cover object-right select-none pointer-events-none"
            />
            {/* Left gradient overlay to guarantee text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-[#07080B]/90 via-50% to-transparent w-full md:w-[75%] lg:w-[65%] pointer-events-none" />
            {/* Seamless bottom fade into the catalogue */}
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07080B] to-transparent pointer-events-none" />
          </div>

          {/* STREAMLINED NAVBAR (Dark theme directly on the background image) */}
          <nav className="relative z-30 px-6 sm:px-10 lg:px-14 pt-6 sm:pt-7 pb-2 flex items-center justify-between gap-4 transition-all">
            
            {/* Left: Brand Logo */}
            <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
              <div className="cursor-pointer select-none" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="flex items-center">
                  <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-white">
                    BRAND
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-black tracking-tight text-[#C084FC] ml-1">
                    ADDA
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#06B6D4] ml-0.5 inline-block" />
                </div>
                <p className="text-[9px] font-black tracking-wider text-[#C084FC] uppercase -mt-0.5">
                  TRY IT, YOU WILL LIKE IT.
                </p>
              </div>

              {/* Dark Search Pill */}
              <div className="hidden md:flex items-center bg-white/[0.08] hover:bg-white/[0.12] rounded-full pl-3.5 pr-1.5 py-1.5 w-48 lg:w-56 border border-white/15 backdrop-blur-md transition-all">
                <Sparkles className="w-3.5 h-3.5 text-[#C084FC] flex-shrink-0 mr-1.5" />
                <input 
                  type="text" 
                  placeholder="Ask AI search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSendChat(searchQuery);
                    }
                  }}
                  className="bg-transparent text-xs w-full focus:outline-none text-white placeholder-gray-400 font-medium"
                />
                <button 
                  type="button"
                  onClick={() => handleSendChat(searchQuery)}
                  className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center flex-shrink-0 ml-1 shadow-xs hover:scale-105 transition-all"
                  title="Search with AI Stylist"
                >
                  <Search className="w-3 h-3 text-white" />
                </button>
              </div>
            </div>

            {/* Center: RELEVANT Catalogue Category Links */}
            <div className="hidden xl:flex items-center gap-6 text-xs font-bold">
              <button 
                onClick={() => scrollToCatalogue('shirts')} 
                className={`transition-colors ${activeTab === 'shirts' ? 'text-[#C084FC]' : 'text-gray-300 hover:text-white'}`}
              >
                Shirts
              </button>
              <button 
                onClick={() => scrollToCatalogue('tshirts')} 
                className={`transition-colors ${activeTab === 'tshirts' ? 'text-[#C084FC]' : 'text-gray-300 hover:text-white'}`}
              >
                T-Shirts
              </button>
              <button 
                onClick={() => scrollToCatalogue('jeans')} 
                className={`transition-colors ${activeTab === 'jeans' ? 'text-[#C084FC]' : 'text-gray-300 hover:text-white'}`}
              >
                Jeans
              </button>
            </div>

            {/* Right: AI Windows Triggers, Wishlist, Cart & Profile */}
            <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
              
              {/* AR Virtual Try-On Window Button */}
              <button 
                onClick={() => setIsTryOnOpen(true)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-200 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 backdrop-blur-md transition-all hover:scale-105"
              >
                <Camera className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>Virtual Try-On</span>
                <span className="text-[10px]">✨</span>
              </button>

              {/* AI Size Finder Window Button */}
              <button 
                onClick={() => setIsSizeFinderOpen(true)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-200 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 backdrop-blur-md transition-all hover:scale-105"
              >
                <Ruler className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>AI Size Finder</span>
                <span className="text-[10px]">✨</span>
              </button>

              {/* Ask AI Stylist Window Button */}
              <button 
                onClick={() => {
                  setAskAiQuery('');
                  setIsAskAiOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:opacity-95 shadow-lg shadow-purple-900/40 transition-all hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
                <span>Ask AI</span>
                <span className="text-[10px]">✨</span>
              </button>

              {/* Wishlist Icon */}
              <button 
                onClick={() => scrollToCatalogue()}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center transition-colors backdrop-blur-md"
              >
                <Heart className="w-4 h-4 text-[#EF4444] fill-[#EF4444]" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EF4444] text-white text-[9px] font-black flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              </button>

              {/* Shopping Bag Icon */}
              <button 
                onClick={() => setIsUserAccountOpen(true)}
                className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center transition-all backdrop-blur-md hover:scale-105"
                title="View Shopping Bag & Placed Orders"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-600 text-white text-[9px] font-black flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              </button>

              {/* RIGHT TOP CORNER: SIGN IN / USER PROFILE (NO PUBLIC ADMIN BUTTON) */}
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <div 
                    onClick={() => setIsUserAccountOpen(true)}
                    className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 cursor-pointer backdrop-blur-md transition-all hover:scale-105"
                    title="My Account, Orders & Settings"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                      {currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : 'BA'}
                    </div>
                    <span className="text-xs font-bold text-white max-w-[85px] truncate hidden md:inline">
                      {currentUser.name?.split(' ')[0] || 'User'}
                    </span>
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  </div>

                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => setIsAdminPanelOpen(true)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-black shadow-lg shadow-purple-900/50 border border-purple-400/40 transition-all hover:scale-105"
                      title="Store Admin Console"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                      <span className="hidden sm:inline">Admin Console</span>
                      <span className="sm:hidden">Admin</span>
                    </button>
                  )}
                </div>
              ) : (
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black text-white bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:opacity-95 shadow-lg shadow-purple-900/50 border border-purple-400/40 backdrop-blur-md transition-all hover:scale-105"
                >
                  <User className="w-3.5 h-3.5 text-white" />
                  <span>Sign In</span>
                </button>
              )}

            </div>

          </nav>

          {/* LEFT HERO CONTENT */}
          <div className="relative z-20 flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-20 py-8 max-w-2xl space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-purple-300 shadow-sm w-fit">
              <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              <span className="tracking-wide uppercase">Try It, You Will Like It</span>
            </div>

            {/* Main Title: Brand Adda */}
            <div className="space-y-1">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.04]">
                Brand Adda<span className="text-[#C084FC]">.</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-300 font-medium max-w-lg leading-relaxed pt-1">
                Where fashion meets intelligence. Premium oversized drops, rigid denim, and smart AI styling curated for your vibe.
              </p>
            </div>

            {/* 3 Features */}
            <div className="space-y-3 pt-2">
              {heroFeatures.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-start gap-3.5 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-all max-w-lg backdrop-blur-sm"
                  >
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide">
                        {feat.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-gray-400 font-normal leading-snug">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Button: Explore Catalogue */}
            <div className="pt-2">
              <button 
                onClick={() => scrollToCatalogue()}
                className="px-8 py-3.5 rounded-full bg-white hover:bg-gray-100 text-black font-extrabold text-xs sm:text-sm flex items-center gap-2.5 shadow-[0_10px_30px_rgba(255,255,255,0.18)] hover:scale-105 active:scale-95 transition-all group"
              >
                <span>Explore Catalogue</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

          </div>

          <div className="h-4 pointer-events-none" />

        </div>

        {/* ========================================================================= */}
        {/* 2. PRODUCT CATALOGUE SECTION (Flows seamlessly inside the SAME canvas) */}
        {/* ========================================================================= */}
        <section id="catalogue" className="relative z-10 w-full p-6 sm:p-10 lg:p-14 space-y-8 scroll-mt-6 border-t border-white/10">
          
          {/* Catalogue Header & 3 Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
            
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-black border border-purple-500/30">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>HANDCRAFTED STOCK CATALOGUE</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                Curated Collections
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 font-medium max-w-md">
                High-grade streetwear from Brand Adda Nashik. 100% Combed Cotton, linen resort fits, and 14oz wide-leg rigid denim.
              </p>
            </div>

            {/* THE 3 CATEGORY TABS: SHIRTS, T-SHIRTS, PANTS */}
            <div className="flex items-center bg-white/[0.06] p-1.5 rounded-full border border-white/15 backdrop-blur-md flex-wrap gap-1">
              
              {/* Tab 1: Shirts */}
              <button
                onClick={() => setActiveTab('shirts')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black transition-all ${
                  activeTab === 'shirts'
                    ? 'bg-white text-black shadow-lg scale-102'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Shirts</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeTab === 'shirts' ? 'bg-black text-white' : 'bg-white/15 text-gray-300'
                }`}>
                  {catalogueProducts.filter(p => p.category === 'Shirts' || p.category === 'Shirt').length}
                </span>
              </button>

              {/* Tab 2: T-Shirts */}
              <button
                onClick={() => setActiveTab('tshirts')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black transition-all ${
                  activeTab === 'tshirts'
                    ? 'bg-white text-black shadow-lg scale-102'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Shirt className="w-3.5 h-3.5" />
                <span>T-Shirts</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeTab === 'tshirts' ? 'bg-black text-white' : 'bg-white/15 text-gray-300'
                }`}>
                  {catalogueProducts.filter(p => p.category === 'T-Shirts' || p.category === 'Oversized T-Shirts' || p.category === 'T-Shirt').length}
                </span>
              </button>

              {/* Tab 3: Pants */}
              <button
                onClick={() => setActiveTab('pants')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black transition-all ${
                  activeTab === 'pants' || activeTab === 'jeans'
                    ? 'bg-white text-black shadow-lg scale-102'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Pants</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeTab === 'pants' || activeTab === 'jeans' ? 'bg-black text-white' : 'bg-white/15 text-gray-300'
                }`}>
                  {catalogueProducts.filter(p => p.category === 'Pants' || p.category === 'Jeans' || p.category === 'Cargo Pants').length}
                </span>
              </button>

            </div>

          </div>

          {/* Product Cards Grid with Smooth Crossfade Animation */}
          <div key={activeTab} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 animate-crossFade">
            {currentProducts.map((product) => {
              const isWishlisted = wishlistedIds.includes(product.id || product._id);

              return (
                <div 
                  key={product.id || product._id}
                  className="group relative flex flex-col justify-between rounded-[26px] bg-white/[0.03] hover:bg-white/[0.07] p-3.5 border border-white/10 hover:border-purple-500/40 hover:shadow-[0_20px_45px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-1.5"
                >
                  {/* Image Showcase Container */}
                  <div 
                    onClick={() => openProductDetail(product)}
                    className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-black/50 cursor-pointer"
                  >
                    
                    {/* Primary Stock Image */}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Secondary Stock Image on Hover */}
                    {product.secondaryImage && (
                      <img 
                        src={product.secondaryImage} 
                        alt={`${product.name} alternate view`} 
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    )}

                    {/* Top Badges */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                        {product.badge || product.discount}
                      </span>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(product.id || product._id);
                        }}
                        className="pointer-events-auto p-2 rounded-full bg-black/60 hover:bg-black/90 border border-white/15 backdrop-blur-md shadow-md transition-transform hover:scale-110 active:scale-95"
                      >
                        <Heart 
                          className={`w-3.5 h-3.5 ${
                            isWishlisted ? 'text-[#EF4444] fill-[#EF4444]' : 'text-gray-300'
                          }`} 
                        />
                      </button>
                    </div>

                    {/* Card Hover Action Bar */}
                    <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openProductDetail(product);
                        }}
                        className="flex-1 py-2.5 rounded-full bg-white text-black font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-xl hover:bg-gray-100 transition-all hover:scale-102"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Product</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTryOnForProduct(product);
                        }}
                        className="p-2.5 rounded-full bg-black/80 hover:bg-black border border-white/20 text-purple-300 backdrop-blur-md hover:scale-105 transition-all"
                        title="Virtual Try-On"
                      >
                        <Camera className="w-4 h-4 text-purple-400" />
                      </button>
                    </div>

                  </div>

                  {/* Product Meta Details */}
                  <div className="pt-3.5 px-1 space-y-2.5">
                    
                    {/* Category & Fit info */}
                    <div className="flex items-center justify-between text-[11px] font-bold text-gray-400">
                      <span className="text-purple-400 font-extrabold">{product.category}</span>
                      <div className="flex items-center gap-1 text-white font-black">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span>{product.rating || '4.8'}</span>
                      </div>
                    </div>

                    {/* Product Title */}
                    <h3 
                      onClick={() => openProductDetail(product)}
                      className="font-display font-extrabold text-sm sm:text-base text-white tracking-tight leading-snug hover:text-purple-400 transition-colors cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>

                    {/* Fit Description */}
                    <p className="text-xs text-gray-400 font-medium line-clamp-1">
                      {product.fit || product.description}
                    </p>

                    {/* Sizes Available */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      {product.sizes?.map(size => (
                        <span key={size} className="w-6 h-6 rounded-md bg-white/[0.08] text-[10px] font-extrabold text-gray-300 border border-white/10 flex items-center justify-center">
                          {size}
                        </span>
                      ))}
                    </div>

                    {/* Pricing & Add to Cart Button */}
                    <div className="flex items-center justify-between pt-2.5 border-t border-white/10">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-display font-black text-lg text-white">
                            ₹{product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs font-semibold text-gray-500 line-through">
                              ₹{product.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-black text-emerald-400 uppercase">
                          {product.discount}
                        </span>
                      </div>

                      <button
                        onClick={() => handleAddToCart(product, product.sizes?.[0] || 'L')}
                        className="px-4 py-2 rounded-full bg-white hover:bg-gray-100 text-black font-black text-xs flex items-center gap-1.5 shadow-md hover:scale-105 active:scale-95 transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </section>

        {/* ========================================================================= */}
        {/* 3. FOOTER (Seamlessly inside the SAME unified canvas at the bottom) */}
        {/* ========================================================================= */}
        <footer className="relative z-10 w-full p-8 sm:p-12 lg:p-16 space-y-12 border-t border-white/10">
          
          {/* Top Footer Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-white/10">
            
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center">
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white">
                  BRAND
                </span>
                <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#C084FC] ml-1">
                  ADDA
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] ml-0.5 inline-block" />
              </div>
              <p className="text-xs font-extrabold tracking-widest text-[#C084FC] uppercase">
                TRY IT, YOU WILL LIKE IT.
              </p>
              <p className="text-xs sm:text-sm text-gray-400 font-medium pt-1 leading-relaxed">
                Nashik's Premier Fashion Meets Intelligence Hub. 100% Combed Cotton, Heavyweight Streetwear, Rigid Baggy Denim &amp; Personalized AI Styling.
              </p>
            </div>

            {/* Quick AI & AR Feature Access Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => setIsTryOnOpen(true)}
                className="px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white flex items-center gap-2 transition-all hover:scale-105"
              >
                <Camera className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>3D Virtual Try-On</span>
              </button>

              <button 
                onClick={() => setIsSizeFinderOpen(true)}
                className="px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white flex items-center gap-2 transition-all hover:scale-105"
              >
                <Ruler className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>Smart Size Calculator</span>
              </button>

              <button 
                onClick={() => setIsAskAiOpen(true)}
                className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-bold text-white flex items-center gap-2 shadow-lg transition-all hover:scale-105"
              >
                <Sparkles className="w-3.5 h-3.5 text-white" />
                <span>Chat with AI Stylist</span>
              </button>
            </div>

          </div>

          {/* 4-Column Footer Navigation Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 text-xs">
            
            {/* Col 1: Collections */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                Collections
              </h4>
              <ul className="space-y-2.5 text-gray-400 font-medium">
                <li>
                  <button onClick={() => scrollToCatalogue('tshirts')} className="hover:text-white transition-colors">
                    Oversized T-Shirts
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToCatalogue('shirts')} className="hover:text-white transition-colors">
                    Linen &amp; Oxford Shirts
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToCatalogue('jeans')} className="hover:text-white transition-colors">
                    14oz Baggy Denim
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToCatalogue('shirts')} className="hover:text-white transition-colors">
                    Vintage Flannel Overshirts
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToCatalogue('tshirts')} className="hover:text-white transition-colors">
                    New Weekly Drops
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: AI Fashion Studio */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                AI Fashion Hub
              </h4>
              <ul className="space-y-2.5 text-gray-400 font-medium">
                <li>
                  <button onClick={() => setIsTryOnOpen(true)} className="hover:text-purple-300 transition-colors flex items-center gap-1.5">
                    <span>Virtual Try-On Room</span>
                    <span className="text-[10px] text-purple-400">✨</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsSizeFinderOpen(true)} className="hover:text-purple-300 transition-colors flex items-center gap-1.5">
                    <span>Smart Size Predictor</span>
                    <span className="text-[10px] text-purple-400">✨</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => setIsAskAiOpen(true)} className="hover:text-purple-300 transition-colors flex items-center gap-1.5">
                    <span>Aria Fashion AI Copilot</span>
                    <span className="text-[10px] text-purple-400">✨</span>
                  </button>
                </li>
                <li>
                  <a href="#catalogue" className="hover:text-white transition-colors">
                    Fit Intelligence Engine
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Brand Adda Flagship */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                Nashik Store
              </h4>
              <ul className="space-y-2.5 text-gray-400 font-medium">
                <li className="text-gray-300">
                  Brand Adda Flagship Store, College Road, Nashik, Maharashtra 422005
                </li>
                <li>
                  <span className="text-gray-500">Store Hours:</span> 10:30 AM - 10:00 PM (All 7 Days)
                </li>
                <li>
                  <a href="tel:+919822000000" className="hover:text-purple-300 transition-colors">
                    Call Store: +91 98220 ADDA-1
                  </a>
                </li>
                <li>
                  <span className="text-emerald-400 font-bold">● Live In-Store Trials Available</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Customer Care & Perks */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                Trust &amp; Perks
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-gray-300">
                  <Truck className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Express Shipping Across India</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-300">
                  <RotateCcw className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>7-Day Easy Hassle-Free Exchange</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>100% Cotton &amp; Verified Fabrics</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Rights & Social Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© 2026 Brand Adda. Where Fashion Meets Intelligence. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors" title="Twitter / X">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors" title="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

        </footer>

      </div>

      {/* ========================================================================= */}
      {/* 4. PRODUCT DETAIL WINDOW / MODAL */}
      {/* ========================================================================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0E1017] rounded-[32px] border border-white/15 shadow-2xl text-white animate-fadeInScale">
            
            {/* Top Left: BACK BUTTON */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 left-5 z-20 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/80 hover:bg-black border border-white/20 text-white text-xs font-bold transition-all hover:scale-105 backdrop-blur-md shadow-lg"
              title="Return to Product Grid"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC]" />
              <span>Back</span>
            </button>

            {/* Close Button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-10">
              
              {/* Product Visual Gallery Column */}
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-[24px] overflow-hidden bg-black border border-white/10">
                  <img 
                    src={activeDetailImage || selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white text-xs font-black">
                      {selectedProduct.badge || selectedProduct.discount}
                    </span>
                  </div>
                </div>

                {/* Thumbnails switcher */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveDetailImage(selectedProduct.image)}
                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      (activeDetailImage === selectedProduct.image || !activeDetailImage)
                        ? 'border-purple-500 scale-105' 
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={selectedProduct.image} alt="Primary" className="w-full h-full object-cover" />
                  </button>

                  {selectedProduct.secondaryImage && (
                    <button
                      onClick={() => setActiveDetailImage(selectedProduct.secondaryImage)}
                      className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        activeDetailImage === selectedProduct.secondaryImage 
                          ? 'border-purple-500 scale-105' 
                          : 'border-white/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={selectedProduct.secondaryImage} alt="Secondary" className="w-full h-full object-cover" />
                    </button>
                  )}
                </div>
              </div>

              {/* Product Meta & Actions Column */}
              <div className="flex flex-col justify-between space-y-6">
                
                <div className="space-y-4">
                  {/* Category & Rating */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-purple-400 uppercase tracking-wider">
                      {selectedProduct.category}
                    </span>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.08] text-xs font-bold">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{selectedProduct.rating || 4.8}</span>
                      <span className="text-gray-400">({selectedProduct.reviewsCount || 42} reviews)</span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-white leading-tight">
                    {selectedProduct.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Pricing Box */}
                  <div className="flex items-baseline gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 w-fit">
                    <span className="font-display font-black text-3xl text-white">
                      ₹{selectedProduct.price}
                    </span>
                    {selectedProduct.originalPrice && (
                      <span className="text-sm font-semibold text-gray-400 line-through">
                        ₹{selectedProduct.originalPrice}
                      </span>
                    )}
                    <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      {selectedProduct.discount}
                    </span>
                  </div>

                  {/* Size Selector */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-300">Select Size:</span>
                      <button 
                        onClick={() => setIsSizeFinderOpen(true)}
                        className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1"
                      >
                        <Ruler className="w-3 h-3" />
                        <span>AI Size Finder</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {selectedProduct.sizes?.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-11 h-11 rounded-xl text-xs font-black border transition-all ${
                            selectedSize === size
                              ? 'bg-white text-black border-white shadow-lg scale-105'
                              : 'bg-white/[0.05] text-white border-white/15 hover:border-white/40'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-bold text-gray-300">Quantity:</span>
                    <div className="flex items-center gap-3 w-fit p-1 bg-white/[0.05] border border-white/15 rounded-full">
                      <button 
                        onClick={() => setProductQuantity(prev => Math.max(1, prev - 1))}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-black text-sm px-2 text-white">{productQuantity}</span>
                      <button 
                        onClick={() => setProductQuantity(prev => prev + 1)}
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Fit Specs */}
                  <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-gray-300 space-y-1">
                    <p><span className="text-white font-bold">Fit Silhouette:</span> {selectedProduct.fit || "Street Drop Shoulder"}</p>
                    <p><span className="text-white font-bold">Material:</span> 100% Combed Heavy Cotton (Tested Pre-Shrunk)</p>
                  </div>

                </div>

                {/* Actions */}
                <div className="space-y-3 pt-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct, selectedSize, productQuantity);
                        setSelectedProduct(null);
                      }}
                      className="flex-1 py-3.5 rounded-full bg-white hover:bg-gray-100 text-black font-black text-sm flex items-center justify-center gap-2 shadow-xl hover:scale-102 active:scale-98 transition-all"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag (₹{selectedProduct.price * productQuantity})</span>
                    </button>

                    <button
                      onClick={() => toggleWishlist(selectedProduct.id || selectedProduct._id)}
                      className="p-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white transition-all"
                    >
                      <Heart className={`w-5 h-5 ${wishlistedIds.includes(selectedProduct.id || selectedProduct._id) ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProduct(null);
                      openTryOnForProduct(selectedProduct);
                    }}
                    className="w-full py-3 rounded-full bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-black text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Camera className="w-4 h-4 text-purple-400" />
                    <span>Try On in 3D AR Dressing Room ✨</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. AI SIZE FINDER WINDOW / MODAL */}
      {/* ========================================================================= */}
      {isSizeFinderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl bg-[#0E1017] rounded-[32px] border border-white/15 p-6 sm:p-8 shadow-2xl text-white space-y-6 animate-fadeInScale">
            
            {/* Header */}
            <div className="flex items-start justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsSizeFinderOpen(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all hover:scale-105"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC]" />
                  <span>Back</span>
                </button>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-black border border-purple-500/30">
                    <Ruler className="w-3.5 h-3.5" />
                    <span>AI FIT INTELLIGENCE</span>
                  </div>
                  <h3 className="font-display text-2xl font-black text-white">
                    Smart Size Predictor
                  </h3>
                  <p className="text-xs text-gray-400">
                    Personalized 99.4% accurate sizing based on our Nashik workshop patterns.
                  </p>
                </div>
              </div>

              <button 
                onClick={() => setIsSizeFinderOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Sliders */}
            <div className="space-y-5">
              
              {/* Height Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-300">Your Height</span>
                  <span className="text-purple-400 font-black text-sm">{heightVal} cm ({Math.floor(heightVal / 30.48)}'{Math.round((heightVal % 30.48) / 2.54)}")</span>
                </div>
                <input 
                  type="range" 
                  min="150" 
                  max="205" 
                  value={heightVal}
                  onChange={(e) => setHeightVal(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              {/* Weight Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-300">Your Weight</span>
                  <span className="text-purple-400 font-black text-sm">{weightVal} kg ({Math.round(weightVal * 2.20462)} lbs)</span>
                </div>
                <input 
                  type="range" 
                  min="45" 
                  max="120" 
                  value={weightVal}
                  onChange={(e) => setWeightVal(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>

              {/* Fit Preference Pills */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-300">Desired Streetwear Fit:</span>
                <div className="grid grid-cols-3 gap-2.5">
                  {['Oversized', 'Regular', 'Slim'].map(fit => (
                    <button
                      key={fit}
                      onClick={() => setFitPreference(fit)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-black border transition-all ${
                        fitPreference === fit
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-white/[0.05] text-gray-300 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {fit}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* AI Recommendation Result Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-indigo-900/40 border border-purple-500/40 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] font-extrabold text-purple-300 uppercase tracking-wider">
                  Recommended Size
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">Size {calculateAiSize()}</span>
                  <span className="text-xs text-purple-200">({fitPreference} Street Fit)</span>
                </div>
                <p className="text-[11px] text-gray-300">Chest 44" • Length 29.5" • Shoulder 21"</p>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-purple-500/30 border border-purple-400/40 flex items-center justify-center text-white font-black">
                99%
              </div>
            </div>

            {/* Apply Action */}
            <button
              onClick={() => {
                setSelectedSize(calculateAiSize());
                setIsSizeFinderOpen(false);
                showToast(`Applied recommended Size ${calculateAiSize()}! ✨`);
                scrollToCatalogue();
              }}
              className="w-full py-3.5 rounded-full bg-white hover:bg-gray-100 text-black font-black text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-102 transition-all"
            >
              <span>Browse Catalogue in Size {calculateAiSize()}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Jump to AR Camera Fit */}
            <button
              onClick={() => {
                setIsSizeFinderOpen(false);
                openTryOnForProduct(selectedProduct || catalogueProducts[0]);
              }}
              className="w-full py-3 rounded-full bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-black text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Camera className="w-4 h-4 text-purple-400" />
              <span>Verify Fit in 3D AR Camera ✨</span>
            </button>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 6. DEDICATED FULL-WINDOW AI FASHION STUDIO */}
      {/* ========================================================================= */}
      {isAskAiOpen && (
        <div className="fixed inset-0 z-50 bg-[#07090E] overflow-hidden animate-fadeIn">
          <AIFashionStudio 
            onBack={() => setIsAskAiOpen(false)}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setSelectedProduct(p)}
            onTryOn={(p) => {
              setIsAskAiOpen(false);
              openTryOnForProduct(p);
            }}
            cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
            initialQuery={askAiQuery}
            catalogueProducts={catalogueProducts}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. AR VIRTUAL TRY-ON WINDOW / MODAL */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 7. AR VIRTUAL TRY-ON STUDIO (MEDIAPIPE BODY TRACKING & LIVE SIZING) */}
      {/* ========================================================================= */}
      <ARVirtualTryOnStudio
        isOpen={isTryOnOpen}
        onClose={() => setIsTryOnOpen(false)}
        initialProduct={tryOnItem}
        onAddToCart={handleAddToCart}
        catalogueProducts={catalogueProducts}
        showToast={showToast}
      />

      {/* ========================================================================= */}
      {/* 8. AUTHENTICATION MODAL (LOGIC WINDOW: SIGN IN & SIGN UP) */}
      {/* ========================================================================= */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        showToast={showToast}
      />


      {/* ========================================================================= */}
      {/* 10. USER ACCOUNT & ORDERS WINDOW (MASCOT BG BOKEH) */}
      {/* ========================================================================= */}
      <UserAccountModal
        isOpen={isUserAccountOpen}
        onClose={() => setIsUserAccountOpen(false)}
        user={currentUser}
        onLogout={handleLogout}
        cart={cartItems}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onProceedToCheckout={() => {
          setIsUserAccountOpen(false);
          setIsCheckoutOpen(true);
        }}
        showToast={showToast}
        onOpenAdmin={() => setIsAdminPanelOpen(true)}
      />

      {/* ========================================================================= */}
      {/* 11. WHOLE ORDER PROCESS & PAYMENT WINDOW */}
      {/* ========================================================================= */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cartItems}
        user={currentUser}
        onOrderSuccess={handleOrderSuccess}
        showToast={showToast}
      />

      {/* ========================================================================= */}
      {/* 12. TOAST NOTIFICATION */}
      {/* ========================================================================= */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-black text-xs font-black shadow-2xl border border-black/10 animate-slideUp">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
