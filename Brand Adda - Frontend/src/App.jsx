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
  ArrowRight,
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
import ProductDetailWindow from './components/ProductDetailWindow';
import CatalogueView from './components/CatalogueView';
import AISizeFinderWindow from './components/AISizeFinderWindow';
import SmartSearchBar from './components/SmartSearchBar';
import CatalogueLoader from './components/CatalogueLoader';
import { apiClient } from './api/apiClient';

export default function App() {
  const [showWelcomeLoader, setShowWelcomeLoader] = useState(true);
  const [isCatalogueLoading, setIsCatalogueLoading] = useState(false);
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'catalogue' | 'product-detail'
  const [catalogueInitialCategory, setCatalogueInitialCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('tshirts');

  // Dynamic Catalogue state (16 Unique Distinct Products across 6 categories)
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

  // Authenticated Cart & Wishlist State
  const [cartItems, setCartItems] = useState([]);
  const [wishlistedIds, setWishlistedIds] = useState([]);
  const wishlistCount = wishlistedIds.length;
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Windows / Modals state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState('');
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isUserAccountOpen, setIsUserAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Product Selection & Studios
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSizeFinderOpen, setIsSizeFinderOpen] = useState(false);
  const [isAskAiOpen, setIsAskAiOpen] = useState(false);
  const [askAiQuery, setAskAiQuery] = useState('');
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnItem, setTryOnItem] = useState(PRODUCTS[0]);
  
  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  // Sizing state
  const [selectedSize, setSelectedSize] = useState('L');

  // Fetch live products & sync cart if logged in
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

    // Verify token with backend & load user's real cart
    if (currentToken) {
      apiClient.me().then(res => {
        if (res.success && res.data) {
          setCurrentUser(res.data);
          localStorage.setItem('brandadda_user', JSON.stringify(res.data));
          
          // Sync authenticated cart from backend
          apiClient.getCart().then(cartRes => {
            if (cartRes.success && Array.isArray(cartRes.data)) {
              setCartItems(cartRes.data);
            }
          }).catch(() => {});
        }
      }).catch(() => {});
    }
  }, [currentToken]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3600);
  };

  const handleAuthSuccess = (user, token) => {
    setCurrentUser(user);
    setCurrentToken(token);
    
    // Sync user cart from backend upon login
    apiClient.getCart().then(cartRes => {
      if (cartRes.success && Array.isArray(cartRes.data)) {
        setCartItems(cartRes.data);
      }
    }).catch(() => {});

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
    setCartItems([]);
    setWishlistedIds([]);
    setIsAdminPanelOpen(false);
    setIsUserAccountOpen(false);
    showToast('Signed out successfully');
  };

  // FULL-STACK AUTH GATE: Adding to Cart requires login
  const handleAddToCart = (product, size = selectedSize, qty = 1, color = null) => {
    if (!currentUser || !currentToken) {
      setAuthNotice('You must log in to your account first so your items are safely saved in your shopping bag and synced across all your devices!');
      showToast('🔒 Sign In Required: Please log in first to add items to your cart!');
      setIsAuthModalOpen(true);
      return;
    }

    const prodId = product._id || product.id;
    const selectedColorName = color || product.colors?.[0]?.name || 'Standard';

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.productId === prodId && item.size === size && item.color === selectedColorName);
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
            color: selectedColorName,
            image: product.image || (product.images && product.images[0]),
            quantity: qty
          }
        ];
      }
    });

    // Save persistently in backend MongoDB
    apiClient.addToCart({
      productId: prodId,
      name: product.name,
      price: product.price,
      quantity: qty,
      size,
      color: selectedColorName,
      image: product.image
    }).catch(err => console.log('Cart backend sync:', err.message));

    showToast(`Added ${qty}x "${product.name}" (${size}) to Bag! 🛍️`);
  };

  // FULL-STACK AUTH GATE: Buy Now requires login
  const handleBuyNow = (product, size = selectedSize, qty = 1, color = null) => {
    if (!currentUser || !currentToken) {
      setAuthNotice('Please sign in to proceed directly to checkout and secure your order with Brand Adda Express Delivery!');
      showToast('🔒 Sign In Required: Please log in first to complete your purchase!');
      setIsAuthModalOpen(true);
      return;
    }
    handleAddToCart(product, size, qty, color);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQty = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === itemId ? { ...item, quantity: newQty } : item));
    apiClient.updateCartItem(itemId, { quantity: newQty }).catch(() => {});
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
    apiClient.removeFromCart(itemId).catch(() => {});
    showToast('Item removed from bag');
  };

  const handleOrderSuccess = (order) => {
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsUserAccountOpen(true);
    showToast(`Order ${order.orderNumber} confirmed! Track it in My Orders 📦`);
  };

  // FULL-STACK AUTH GATE: Wishlist requires login
  const toggleWishlist = (productId) => {
    if (!currentUser || !currentToken) {
      setAuthNotice('Please log in first to save this item to your personal Wishlist across visits!');
      showToast('🔒 Sign In Required: Please log in first to add items to your Wishlist!');
      setIsAuthModalOpen(true);
      return;
    }
    if (wishlistedIds.includes(productId)) {
      setWishlistedIds(prev => prev.filter(id => id !== productId));
      showToast('Removed from wishlist');
    } else {
      setWishlistedIds(prev => [...prev, productId]);
      showToast('Saved to wishlist! ❤️');
    }
  };

  // Navigation Handlers
  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogue = (category = 'All') => {
    setCatalogueInitialCategory(category);
    setIsCatalogueLoading(true);
  };

  const handleCatalogueLoaded = () => {
    setIsCatalogueLoading(false);
    setCurrentView('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogueSearch = (term) => {
    setSearchQuery(term);
    setCatalogueInitialCategory('All');
    setIsCatalogueLoading(true);
  };

  const openTryOnForProduct = (product) => {
    setTryOnItem(product || catalogueProducts[0]);
    setIsTryOnOpen(true);
  };

  // Ask AI Chat / Search handler
  const handleSendChat = (presetText) => {
    const textToSend = (presetText || searchQuery || '').trim();
    setAskAiQuery(textToSend);
    setIsAskAiOpen(true);
  };

  // Spotlight products for the Landing Page
  const spotlightProducts = catalogueProducts.slice(0, 8);

  // If Admin Panel is requested
  if (isAdminPanelOpen) {
    return (
      <div className="relative min-h-screen w-full bg-[#06070A] text-white">
        <AdminPanel
          isOpen={isAdminPanelOpen}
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

      {/* 0.1 High-End Pure Circular Catalogue Loader (Zero Text, 3.5 Seconds) */}
      {isCatalogueLoading && (
        <CatalogueLoader onComplete={handleCatalogueLoaded} />
      )}

      {/* ========================================================================= */}
      {/* ONE UNIFIED CURVED CANVAS FOR THE ENTIRE WEBSITE */}
      {/* ========================================================================= */}
      <div className="apple-curved-canvas w-full relative overflow-hidden bg-[#07080B] flex flex-col shadow-2xl">
        
        {/* ========================================================================= */}
        {/* GLOBAL HEADER & NAVBAR (Present across views) */}
        {/* ========================================================================= */}
        <header className="relative z-30 px-6 sm:px-10 lg:px-14 pt-6 sm:pt-7 pb-4 flex items-center justify-between gap-4 border-b border-white/10 bg-[#07080B]/90 backdrop-blur-2xl">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
            <div className="cursor-pointer select-none" onClick={() => setCurrentView('home')}>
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

            {/* Smart NLP Search Bar with Live Suggestions (No AI in name) */}
            <div className="hidden md:block w-64 lg:w-80">
              <SmartSearchBar
                products={catalogueProducts}
                onSelectProduct={(p) => openProductDetail(p)}
                onSearchSubmit={(term) => openCatalogueSearch(term)}
              />
            </div>
          </div>

          {/* Center: Department Catalogue Links */}
          <div className="hidden xl:flex items-center gap-6 text-xs font-bold">
            <button 
              onClick={() => openCatalogue('All')} 
              className={`transition-colors font-black flex items-center gap-1 cursor-pointer ${
                currentView === 'catalogue' && catalogueInitialCategory === 'All' ? 'text-purple-400' : 'text-white hover:text-purple-300'
              }`}
            >
              <span>Full Catalogue</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-300 font-bold">30 Styles</span>
            </button>
            <button 
              onClick={() => openCatalogue('T-Shirts')} 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              T-Shirts
            </button>
            <button 
              onClick={() => openCatalogue('Shirts')} 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Shirts
            </button>
            <button 
              onClick={() => openCatalogue('Jeans')} 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Jeans
            </button>
            <button 
              onClick={() => openCatalogue('Cargo Pants')} 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Cargos
            </button>
            <button 
              onClick={() => openCatalogue('Formal Pants')} 
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              Formal Pants
            </button>
            <button 
              onClick={() => openCatalogue('Ethnic Wear')} 
              className="text-amber-300 hover:text-amber-200 transition-colors font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Ethnic Kurtas</span>
              <span className="text-[9px] px-1 py-0.2 rounded bg-amber-500/20 text-amber-300">New</span>
            </button>
          </div>

          {/* Right: Studio Triggers, Wishlist, Bag, Auth */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            
            {/* 3D AR Try-On Studio Trigger */}
            <button 
              onClick={() => setIsTryOnOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-200 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5 text-[#C084FC]" />
              <span>3D AR Try-On</span>
              <span className="text-[10px]">✨</span>
            </button>

            {/* AI Size Finder Trigger (Opens Dedicated Window) */}
            <button 
              onClick={() => setIsSizeFinderOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-purple-200 bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 text-[#C084FC]" />
              <span>AI Size Finder</span>
              <span className="text-[10px]">✨</span>
            </button>

            {/* Wishlist Button (With Auth Gate) */}
            <button 
              onClick={() => {
                if (!currentUser) {
                  showToast('🔒 Please sign in first to access your Wishlist!');
                  setIsAuthModalOpen(true);
                } else {
                  openCatalogue('All');
                  showToast(`You have ${wishlistCount} items saved in your Wishlist ❤️`);
                }
              }}
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center transition-colors backdrop-blur-md cursor-pointer"
              title="My Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'text-[#EF4444] fill-[#EF4444]' : 'text-gray-300'}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#EF4444] text-white text-[9px] font-black flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button (With Auth Gate) */}
            <button 
              onClick={() => {
                if (!currentUser) {
                  showToast('🔒 Please sign in first to access your Shopping Bag & Cloud Orders!');
                  setIsAuthModalOpen(true);
                } else {
                  setIsUserAccountOpen(true);
                }
              }}
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center transition-all backdrop-blur-md hover:scale-105 cursor-pointer"
              title="Shopping Bag & Placed Orders"
            >
              <ShoppingBag className="w-4 h-4 text-white" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-purple-600 text-white text-[9px] font-black flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile / Sign In */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div 
                  onClick={() => setIsUserAccountOpen(true)}
                  className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 cursor-pointer backdrop-blur-md transition-all hover:scale-105"
                  title="My Account & Orders"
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
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white text-xs font-black shadow-lg shadow-purple-900/50 border border-purple-400/40 transition-all hover:scale-105 cursor-pointer"
                    title="Store Admin Console"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                    <span className="hidden sm:inline">Admin Hub</span>
                  </button>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="px-4 py-2 rounded-full bg-white text-black font-black text-xs hover:bg-gray-200 transition-all shadow-md hover:scale-105 cursor-pointer"
              >
                Sign In
              </button>
            )}

          </div>

        </header>

        {/* Catalogue Snappy Cyber Loader */}
        {isCatalogueLoading && (
          <CatalogueLoader
            category={catalogueInitialCategory}
            onComplete={handleCatalogueLoaded}
          />
        )}

        {/* ========================================================================= */}
        {/* VIEW ROUTING: PRODUCT DETAIL WINDOW vs CATALOGUE WINDOW vs LANDING PAGE */}
        {/* ========================================================================= */}
        <div key={currentView} className="animate-pageCrossFade">
          {currentView === 'product-detail' && selectedProduct ? (
            /* 1. DEDICATED FLIPKART/AMAZON STRUCTURED PRODUCT DETAIL WINDOW */
            <ProductDetailWindow
              product={selectedProduct}
              onBack={() => {
                setSelectedProduct(null);
                setCurrentView('catalogue');
              }}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onOpenTryOn={(p, color) => {
                setTryOnItem(p);
                setIsTryOnOpen(true);
              }}
              onOpenSizeFinder={() => setIsSizeFinderOpen(true)}
              isWishlisted={wishlistedIds.includes(selectedProduct._id || selectedProduct.id)}
              onToggleWishlist={toggleWishlist}
              showToast={showToast}
            />
          ) : currentView === 'catalogue' ? (
            /* 2. DEDICATED ALL PRODUCTS WINDOW WITH LEFT SIDEBAR */
            <CatalogueView
              products={catalogueProducts}
              initialCategory={catalogueInitialCategory}
              onBack={() => setCurrentView('home')}
              onSelectProduct={(p) => openProductDetail(p)}
              onOpenTryOn={(p) => openTryOnForProduct(p)}
              onAddToCart={handleAddToCart}
              wishlistedIds={wishlistedIds}
              onToggleWishlist={toggleWishlist}
              showToast={showToast}
            />
          ) : (
            /* 3. HOME LANDING PAGE (HERO + 8 SPOTLIGHT RUNWAY ITEMS + EXPLORE CATALOGUE) */
            <div>
            
            {/* HERO SECTION */}
            <div className="relative w-full min-h-[calc(100vh-6rem)] flex flex-col justify-between overflow-hidden p-6 sm:p-10 lg:p-14">
              
              {/* Background Image: mascot bg.png */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={mascotBg} 
                  alt="Brand Adda Landing" 
                  className="w-full h-full object-cover object-right select-none pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-[#07080B]/90 via-50% to-transparent w-full md:w-[75%] lg:w-[65%] pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07080B] to-transparent pointer-events-none" />
              </div>

              {/* Hero Typography & CTA */}
              <div className="relative z-10 max-w-2xl space-y-6 pt-12 sm:pt-20">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-black">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  <span>NASHIK FLAGSHIP DROP • 30 UNIQUE DESIGNER STYLES</span>
                </div>

                <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.05]">
                  Where Fashion Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400">Intelligence.</span>
                </h1>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-medium">
                  Experience next-gen shopping with live WebRTC camera 3D AR virtual try-on, MediaPipe body metric sizing, and 30 100% unique curated designer styles across streetwear, formal trousers, and traditional royal kurtas.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    onClick={() => openCatalogue('All')}
                    className="py-4 px-8 rounded-full bg-white hover:bg-gray-100 text-black font-black text-sm flex items-center gap-2 shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Explore Full Catalogue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsTryOnOpen(true)}
                    className="py-4 px-7 rounded-full bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 hover:text-white font-black text-sm flex items-center gap-2 backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-purple-300" />
                    <span>Try In 3D AR Studio ✨</span>
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-16 border-t border-white/10 text-xs">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-purple-400 font-black block">30 Unique Styles</span>
                  <span className="text-gray-400 text-[11px]">Tees, Shirts, Jeans &amp; Kurtas</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-purple-400 font-black block">Live AR Try-On</span>
                  <span className="text-gray-400 text-[11px]">Multi-Color Wearable Overlay</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-purple-400 font-black block">AI Camera Sizing</span>
                  <span className="text-gray-400 text-[11px]">WebRTC MediaPipe Pose Lock</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-purple-400 font-black block">Express Delivery</span>
                  <span className="text-gray-400 text-[11px]">College Road, Nashik Flagship</span>
                </div>
              </div>

            </div>

            {/* CURATED SPOTLIGHT SECTION (Landing Page Responsive Spotlight Grid of Unique Designer Items) */}
            <section id="catalogue" className="relative z-10 w-full p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8 border-t border-white/10">
              
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 border-b border-white/10">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-black border border-purple-500/30">
                    <Flame className="w-3.5 h-3.5 text-amber-400" />
                    <span>CURATED SPOTLIGHT COLLECTION • NASHIK FLAGSHIP</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                    Spotlight Designer Collection
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400 font-medium max-w-2xl">
                    Every design is 100% unique with zero repeated silhouettes. Try on any piece instantly in 3D AR with live multi-color swatches.
                  </p>
                </div>

                <button
                  onClick={() => openCatalogue('All')}
                  className="px-5 py-3 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-xl shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex-shrink-0"
                >
                  <span>Explore Complete Catalogue (30 Unique Styles)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* 4-Column Responsive Spotlight Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {spotlightProducts.map((product) => {
                  const isWishlisted = wishlistedIds.includes(product.id || product._id);

                  return (
                    <div 
                      key={product.id || product._id}
                      className="group relative flex flex-col justify-between rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] p-2.5 sm:p-3 border border-white/10 hover:border-purple-500/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Image Showcase */}
                      <div 
                        onClick={() => openProductDetail(product)}
                        className="relative aspect-[3/4] rounded-xl overflow-hidden bg-black/50 cursor-pointer"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        {product.secondaryImage && (
                          <img 
                            src={product.secondaryImage} 
                            alt={`${product.name} alternate view`} 
                            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          />
                        )}

                        {/* Top Badges */}
                        <div className="absolute top-2 inset-x-2 flex items-center justify-between z-10 pointer-events-none">
                          <span className="px-2 py-0.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-white text-[9px] font-black uppercase tracking-wider shadow-xs">
                            {product.badge || product.discount}
                          </span>

                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id || product._id);
                            }}
                            className="pointer-events-auto p-1.5 rounded-full bg-black/60 hover:bg-black/90 border border-white/15 backdrop-blur-md shadow-xs transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                          >
                            <Heart className={`w-3 h-3 ${isWishlisted ? 'text-[#EF4444] fill-[#EF4444]' : 'text-gray-300'}`} />
                          </button>
                        </div>

                        {/* AR Try-On Highlight Overlay Button Right on the Image */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openTryOnForProduct(product);
                          }}
                          className="absolute bottom-2 inset-x-2 py-1.5 px-2 rounded-lg bg-purple-950/90 hover:bg-purple-900 backdrop-blur-md border border-purple-400/50 text-white text-[10px] font-black flex items-center justify-center gap-1 shadow-md transition-all hover:scale-102 cursor-pointer"
                        >
                          <Camera className="w-3 h-3 text-purple-300" />
                          <span>3D AR ✨</span>
                        </button>
                      </div>

                      {/* Product Details */}
                      <div className="pt-2.5 px-0.5 space-y-1.5">
                        <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
                          <span className="text-purple-400 font-extrabold truncate max-w-[70%]">{product.category}</span>
                          <div className="flex items-center gap-0.5 text-white font-black">
                            <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                            <span>{product.rating || '4.8'}</span>
                          </div>
                        </div>

                        <h3 
                          onClick={() => openProductDetail(product)}
                          className="font-display font-bold text-xs sm:text-sm text-white tracking-tight leading-tight hover:text-purple-400 transition-colors cursor-pointer truncate"
                          title={product.name}
                        >
                          {product.name}
                        </h3>

                        {/* Colors Swatches Preview */}
                        {product.colors && product.colors.length > 0 && (
                          <div className="flex items-center gap-1 pt-0.5">
                            {product.colors.slice(0, 4).map((col, cIdx) => (
                              <span 
                                key={cIdx} 
                                className="w-2.5 h-2.5 rounded-full border border-white/30 shadow-xs" 
                                style={{ backgroundColor: col.hex }} 
                                title={col.name}
                              />
                            ))}
                            {product.colors.length > 4 && (
                              <span className="text-[9px] text-gray-400 font-bold">+{product.colors.length - 4}</span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-1.5 border-t border-white/10">
                          <div>
                            <div className="flex items-baseline gap-1">
                              <span className="font-display font-black text-sm text-white">
                                ₹{product.price}
                              </span>
                              {product.originalPrice && (
                                <span className="text-[10px] font-semibold text-gray-500 line-through">
                                  ₹{product.originalPrice}
                                </span>
                              )}
                            </div>
                            <span className="text-[9px] font-black text-emerald-400 uppercase">
                              {product.discount}
                            </span>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleAddToCart(product, product.sizes?.[0] || 'L')}
                              className="p-1.5 rounded-lg bg-white hover:bg-gray-100 text-black font-black transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
                              title="Add to Shopping Bag"
                            >
                              <ShoppingBag className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Dedicated Explore Full Catalogue Banner */}
              <div className="relative rounded-3xl overflow-hidden p-6 sm:p-10 bg-gradient-to-r from-purple-950/80 via-indigo-950/70 to-purple-950/90 border-2 border-purple-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-3 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-black border border-purple-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ZERO DUPLICATES • 100% UNIQUE DESIGNS</span>
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white">
                    Explore The Full 17-Style Designer Runway
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 max-w-xl leading-relaxed">
                    Every piece is crafted with distinct silhouettes and materials: 3 Heavyweight T-Shirts, 5 Pure Linen, Corduroy &amp; Flannel Shirts, 3 Baggy Denim Jeans, 2 Tactical Cargos, 2 Tailored Formal Pants, and 2 Royal Handcrafted Kurtas.
                  </p>
                  
                  {/* Category Fast Links */}
                  <div className="flex flex-wrap gap-2 pt-2 justify-center md:justify-start">
                    <button onClick={() => openCatalogue('T-Shirts')} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 hover:text-white transition-all cursor-pointer">3 T-Shirts</button>
                    <button onClick={() => openCatalogue('Shirts')} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 hover:text-white transition-all cursor-pointer">5 Shirts</button>
                    <button onClick={() => openCatalogue('Jeans')} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 hover:text-white transition-all cursor-pointer">3 Jeans</button>
                    <button onClick={() => openCatalogue('Cargo Pants')} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 hover:text-white transition-all cursor-pointer">2 Cargos</button>
                    <button onClick={() => openCatalogue('Formal Pants')} className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold text-gray-200 hover:text-white transition-all cursor-pointer">2 Formal Pants</button>
                    <button onClick={() => openCatalogue('Ethnic Wear')} className="px-3 py-1 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-xs font-bold text-amber-300 transition-all cursor-pointer">2 Ethnic Kurtas</button>
                  </div>
                </div>

                <button
                  onClick={() => openCatalogue('All')}
                  className="py-3.5 px-7 rounded-full bg-white hover:bg-gray-100 text-black font-black text-sm flex items-center gap-2.5 shadow-2xl hover:scale-105 active:scale-95 transition-all flex-shrink-0 cursor-pointer"
                >
                  <span>Explore Complete Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </section>

            {/* FOOTER */}
            <footer className="relative z-10 w-full p-8 sm:p-12 lg:p-16 space-y-12 border-t border-white/10">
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

                <div className="flex flex-wrap items-center gap-3">
                  <button 
                    onClick={() => setIsTryOnOpen(true)}
                    className="px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#C084FC]" />
                    <span>3D Virtual Try-On</span>
                  </button>

                  <button 
                    onClick={() => setIsSizeFinderOpen(true)}
                    className="px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-xs font-bold text-white flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 text-[#C084FC]" />
                    <span>Smart Size Calculator</span>
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                <p>© 2026 Brand Adda Flagship Nashik. Where Fashion Meets Intelligence. All rights reserved.</p>
                <p className="text-gray-400">College Road, Nashik, Maharashtra 422005</p>
              </div>
            </footer>

          </div>
        )}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* GLOBAL MODALS & DEDICATED STUDIOS */}
      {/* ========================================================================= */}

      {/* 1. DEDICATED AI SIZE FINDER WINDOW (WebRTC Camera & Metric Sizing) */}
      <AISizeFinderWindow
        isOpen={isSizeFinderOpen}
        onClose={() => setIsSizeFinderOpen(false)}
        onApplySize={(sz) => {
          setSelectedSize(sz);
          openCatalogue('All');
        }}
        onOpenAR={() => setIsTryOnOpen(true)}
        showToast={showToast}
      />

      {/* 2. AR VIRTUAL TRY-ON STUDIO (Multi-Color Wearable Overlay) */}
      <ARVirtualTryOnStudio
        isOpen={isTryOnOpen}
        onClose={() => setIsTryOnOpen(false)}
        initialProduct={tryOnItem}
        onAddToCart={handleAddToCart}
        catalogueProducts={catalogueProducts}
        showToast={showToast}
      />

      {/* 3. DEDICATED FULL-WINDOW AI FASHION STUDIO */}
      {isAskAiOpen && (
        <div className="fixed inset-0 z-50 bg-[#07090E] overflow-hidden animate-fadeIn">
          <AIFashionStudio 
            onBack={() => setIsAskAiOpen(false)}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => openProductDetail(p)}
            onTryOn={(p) => {
              setIsAskAiOpen(false);
              openTryOnForProduct(p);
            }}
            cartCount={cartCount}
            initialQuery={askAiQuery}
            catalogueProducts={catalogueProducts}
          />
        </div>
      )}

      {/* 4. AUTHENTICATION MODAL (SIGN IN & SIGN UP) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        authNotice={authNotice}
        onClose={() => {
          setIsAuthModalOpen(false);
          setAuthNotice('');
        }}
        onAuthSuccess={handleAuthSuccess}
        showToast={showToast}
      />

      {/* 5. USER ACCOUNT & ORDERS WINDOW */}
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

      {/* 6. CHECKOUT & PAYMENT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cartItems}
        user={currentUser}
        onOrderSuccess={handleOrderSuccess}
        showToast={showToast}
      />

      {/* 7. TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-full bg-white text-black text-xs font-black shadow-2xl border border-black/10 animate-slideUp">
          <Check className="w-4 h-4 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
