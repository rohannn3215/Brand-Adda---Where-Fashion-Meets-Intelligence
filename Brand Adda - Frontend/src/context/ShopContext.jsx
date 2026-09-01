import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { apiClient } from '../api/apiClient';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('brandadda_token') || null);

  // Active View Routing State
  const [activeView, setActiveView] = useState('home');

  // Cart & Wishlist state
  const [cart, setCart] = useState([
    {
      id: "cart-init-1",
      productId: "prod-1",
      name: "Heavyweight Oversized Black Tee",
      price: 999,
      size: "L",
      color: "Obsidian Black",
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop",
      quantity: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(["prod-2", "prod-4"]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Drawers & Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAiStylistOpen, setIsAiStylistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Advanced AI & AR Features State
  const [isSizeAssistantOpen, setIsSizeAssistantOpen] = useState(false);
  const [sizeAssistantProduct, setSizeAssistantProduct] = useState(null);
  
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnProduct, setTryOnProduct] = useState(null);

  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // Toast System
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Helper actions for Advanced Modals
  const openSizeAssistant = (product) => {
    setSizeAssistantProduct(product || products[0]);
    setIsSizeAssistantOpen(true);
  };

  const openTryOn = (product) => {
    setTryOnProduct(product || products[0]);
    setIsTryOnOpen(true);
  };

  const openSupport = () => {
    setIsSupportOpen(true);
  };

  // Fetch initial products from Express backend
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await apiClient.getProducts();
        if (res.success && res.data && res.data.length > 0) {
          setProducts(res.data);
        }
      } catch (err) {
        console.log('Using local static fallback products:', err.message);
      }
    };
    loadProducts();
  }, []);

  // Fetch user profile if logged in
  useEffect(() => {
    if (token) {
      apiClient.me().then(res => {
        if (res.success) setUser(res.data);
      }).catch(() => {});
    }
  }, [token]);

  // Auth Actions
  const loginUser = async (email, password) => {
    const res = await apiClient.login({ email, password });
    if (res.success) {
      localStorage.setItem('brandadda_token', res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      showToast(`Welcome back, ${res.data.user.name}! ✨`);
    } else {
      showToast(res.message || 'Login failed', 'error');
    }
    return res;
  };

  const logoutUser = () => {
    localStorage.removeItem('brandadda_token');
    setToken(null);
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  // Cart Handlers
  const addToCart = (product, size = "L", color = product?.colors?.[0]?.name || "Standard") => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => (item.productId === product.id || item.productId === product._id) && item.size === size && item.color === color
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${Math.random()}`,
            productId: product.id || product._id,
            name: product.name,
            price: product.price,
            size,
            color,
            image: product.image || (product.images && product.images[0]),
            quantity: 1
          }
        ];
      }
    });

    if (token) {
      apiClient.addToCart(product.id || product._id, 1, size, color).catch(() => {});
    }

    showToast(`Added ${product.name} to your cart ✨`);
  };

  const addOutfitToCart = (outfitItems, outfitName = "AI Outfit Bundle") => {
    outfitItems.forEach(item => {
      setCart(prev => {
        const existingIndex = prev.findIndex(i => i.name === item.name);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex].quantity += 1;
          return updated;
        } else {
          return [
            ...prev,
            {
              id: `cart-ai-${Date.now()}-${Math.random()}`,
              productId: item.productId || item.id || `ai-${Date.now()}`,
              name: item.name,
              price: item.price,
              size: item.size || "M",
              color: item.color || "Stylist Pick",
              image: item.image,
              quantity: 1
            }
          ];
        }
      });
    });

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    showToast(`Added entire ${outfitName} to your cart! 🛍️`);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast("Item removed from cart", "info");
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev =>
      prev.map(item => item.id === cartItemId ? { ...item, quantity: newQty } : item)
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast("Cart cleared", "info");
  };

  // Wishlist Handlers
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast("Removed from wishlist", "info");
        return prev.filter(id => id !== productId);
      } else {
        showToast("Saved to wishlist ❤️");
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        products,
        user,
        token,
        activeView,
        setActiveView,
        loginUser,
        logoutUser,
        cart,
        wishlist,
        quickViewProduct,
        setQuickViewProduct,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isAiStylistOpen,
        setIsAiStylistOpen,
        isSearchOpen,
        setIsSearchOpen,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        isSizeAssistantOpen,
        setIsSizeAssistantOpen,
        sizeAssistantProduct,
        openSizeAssistant,
        isTryOnOpen,
        setIsTryOnOpen,
        tryOnProduct,
        openTryOn,
        isSupportOpen,
        setIsSupportOpen,
        openSupport,
        addToCart,
        addOutfitToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartSubtotal,
        cartTotalItems,
        toast,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
