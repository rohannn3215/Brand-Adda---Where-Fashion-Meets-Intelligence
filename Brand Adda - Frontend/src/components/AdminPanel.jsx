import React, { useState, useEffect } from 'react';
import { 
  X, 
  Layers, 
  Package, 
  Plus, 
  Edit3, 
  Trash2, 
  TrendingUp, 
  Search, 
  Check, 
  AlertTriangle, 
  Sparkles, 
  ShoppingBag, 
  Truck, 
  Clock, 
  ChevronRight, 
  ArrowLeft,
  Filter,
  Eye,
  LogOut,
  RefreshCw,
  Store,
  CheckCircle2,
  Tag,
  DollarSign
} from 'lucide-react';
import mascotBg from '../assets/mascot bg.png';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';
import { apiClient } from '../api/apiClient';

const PRESET_IMAGE_OPTIONS = [
  // T-Shirts
  { label: 'Japanese Typo Tee (T-Shirt)', url: '/images/shirt_1_primary_1788269664711.png' },
  { label: 'Acid Wash Heavy Tee (T-Shirt)', url: '/images/shirt_2_primary_1788269705283.png' },
  { label: 'Anime Cipher Tee (T-Shirt)', url: '/images/fest_black_tee.jpg' },
  { label: 'Tokyo Cyberpunk Tee (T-Shirt)', url: '/images/shirt_2_secondary_1788269723492.png' },
  { label: 'Urban Paradox Studio Tee (T-Shirt)', url: '/images/tee_urban_paradox.jpg' },
  // Shirts
  { label: 'Olive Linen Resort Shirt (Shirt)', url: '/images/shirt_3_primary_1788269743274.png' },
  { label: 'Pastel Gingham Shirt (Shirt)', url: '/images/shirt_4_primary_1788269780765.png' },
  { label: 'Madras Plaid Shirt (Shirt)', url: '/images/madras_plaid_shirts.png' },
  { label: 'Classic Solid Oxford Shirt (Shirt)', url: '/images/solid_shirts_stack.png' },
  // Jeans
  { label: 'Light Wash Baggy Denim (Jeans)', url: '/images/jeans_1_primary_1788269824857.png' },
  { label: 'Obsidian Skate Denim (Jeans)', url: '/images/jeans_2_primary_1788269863621.png' },
  { label: 'Raw Hem Carpenter Denim (Jeans)', url: '/images/jeans_3_primary_1788270097793.png' },
  // Cargo Pants
  { label: 'Tactical Multi-Pocket Cargos (Cargo Pants)', url: '/images/pants_tactical_cargo.jpg' },
  { label: 'Obsidian Washed Baggy Tech Trousers (Cargo Pants)', url: '/images/pants_black_baggy.jpg' },
  // Formal Pants
  { label: 'Deep Charcoal Tailored Trousers (Formal Pants)', url: '/images/formal_pants_charcoal.jpg' },
  { label: 'Beige Stone Slim-Fit Trousers (Formal Pants)', url: '/images/formal_pants_beige.jpg' },
  // Ethnic Wear
  { label: 'Lucknowi Chikankari Embroidered Kurta (Ethnic Wear)', url: '/images/kurta_chikankari_ivory.jpg' },
  { label: 'Royal Navy Blue Silk Festive Kurta (Ethnic Wear)', url: '/images/kurta_royal_navy.jpg' },
  { label: 'Rich Maroon Ruby Silk Designer Kurta (Ethnic Wear)', url: '/images/kurta_maroon_festive.jpg' }
];

export default function AdminPanel({ isOpen, onClose, user, onLogout, showToast, onProductsUpdated }) {
  const [activeTab, setActiveTab] = useState('catalogue'); // 'catalogue', 'orders', 'analytics'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  
  // Data states initialized with rich catalogue
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [orders, setOrders] = useState([
    {
      _id: 'ord-init-1',
      orderNumber: 'BA-2026-8812',
      customerName: 'Rohan Sharma',
      customerEmail: 'customer@brandadda.com',
      customerPhone: '+91 91234 56789',
      shippingAddress: {
        street: 'Plot 42, Anand Nagar, Gangapur Road',
        city: 'Nashik',
        state: 'Maharashtra',
        pincode: '422013'
      },
      items: [
        {
          productId: 'p1',
          name: 'Japanese Typo Oversized Tee',
          price: 799,
          quantity: 1,
          size: 'L',
          color: 'Beige Sand',
          image: '/images/shirt_1_primary_1788269664711.png'
        },
        {
          productId: 'p9',
          name: '14oz Light Wash Wide-Leg Skate Denim',
          price: 1499,
          quantity: 1,
          size: '32',
          color: 'Ice Blue Wash',
          image: '/images/jeans_1_primary_1788269824857.png'
        }
      ],
      totalAmount: 2098,
      paymentMethod: 'UPI',
      paymentStatus: 'completed',
      orderStatus: 'Placed',
      createdAt: new Date()
    }
  ]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  // Modals for Catalogue
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Product Form State
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Oversized T-Shirts',
    price: 799,
    originalPrice: 1499,
    stockCount: 35,
    badge: 'New Drop',
    fit: 'Oversized Street Fit',
    image: '/images/shirt_1_primary_1788269664711.png',
    description: 'Heavyweight combed cotton designed for supreme streetwear drape.'
  });

  // Load Admin Data on Open
  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Products from Express backend
      const prodRes = await apiClient.getProducts();
      if (prodRes.success && Array.isArray(prodRes.data) && prodRes.data.length > 0) {
        setProducts(prodRes.data);
      }

      // 2. Fetch Orders
      const ordRes = await apiClient.getAllOrders();
      if (ordRes.success && Array.isArray(ordRes.data) && ordRes.data.length > 0) {
        setOrders(ordRes.data);
      }

      // 3. Fetch Admin Stats
      const statRes = await apiClient.getAdminStats();
      if (statRes.success && statRes.data) {
        setStats(statRes.data);
      }
    } catch (err) {
      console.log('Admin data sync notice:', err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // Filter products category-wise accurately
  const filteredProducts = products.filter(p => {
    let matchCategory = false;
    if (selectedCategory === 'All') {
      matchCategory = true;
    } else if (selectedCategory === 'T-Shirts') {
      matchCategory = p.category === 'T-Shirts' || p.category === 'Oversized T-Shirts' || p.category === 'T-Shirt';
    } else if (selectedCategory === 'Shirts') {
      matchCategory = p.category === 'Shirts' || p.category === 'Shirt';
    } else if (selectedCategory === 'Jeans') {
      matchCategory = p.category === 'Jeans';
    } else if (selectedCategory === 'Cargo Pants') {
      matchCategory = p.category === 'Cargo Pants';
    } else if (selectedCategory === 'Formal Pants') {
      matchCategory = p.category === 'Formal Pants';
    } else if (selectedCategory === 'Ethnic Wear') {
      matchCategory = p.category === 'Ethnic Wear';
    } else {
      matchCategory = p.category === selectedCategory;
    }

    const matchSearch = searchQuery === '' || 
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.badge?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Filter orders by status
  const filteredOrders = orders.filter(o => {
    return orderStatusFilter === 'All' || o.orderStatus === orderStatusFilter;
  });

  // Calculate category-specific metrics
  const categoryCounts = {
    'T-Shirts': products.filter(p => p.category === 'T-Shirts' || p.category === 'Oversized T-Shirts' || p.category === 'T-Shirt').length,
    'Shirts': products.filter(p => p.category === 'Shirts' || p.category === 'Shirt').length,
    'Jeans': products.filter(p => p.category === 'Jeans').length,
    'Cargo Pants': products.filter(p => p.category === 'Cargo Pants').length,
    'Formal Pants': products.filter(p => p.category === 'Formal Pants').length,
    'Ethnic Wear': products.filter(p => p.category === 'Ethnic Wear').length
  };

  // Quick Inline Inventory Update (Flipkart/Amazon Seller standard)
  const handleQuickUpdateStock = async (product, delta) => {
    const newStock = Math.max(0, (product.stockCount || 0) + delta);
    const updated = { ...product, stockCount: newStock, inStock: newStock > 0 };
    setProducts(prev => prev.map(p => (p._id || p.id) === (product._id || product.id) ? updated : p));
    try {
      await apiClient.updateProduct(product._id || product.id, { stockCount: newStock, inStock: newStock > 0 });
      showToast(`Updated "${product.name}" stock to ${newStock} units`);
      onProductsUpdated?.();
    } catch (err) {
      console.warn('Quick stock update note:', err.message);
    }
  };

  // Add / Edit Product
  const openAddProductModal = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: selectedCategory === 'All' ? 'T-Shirts' : selectedCategory,
      price: 899,
      originalPrice: 1599,
      stockCount: 40,
      badge: 'New Drop',
      fit: 'Oversized Street Fit',
      image: '/images/shirt_1_primary_1788269664711.png',
      description: 'Handcrafted luxury streetwear with tailored drape.'
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || Math.round(product.price * 1.5),
      stockCount: product.stockCount !== undefined ? product.stockCount : 30,
      badge: product.badge || 'Drop',
      fit: product.fit || 'Oversized Street Fit',
      image: product.image || '/images/shirt_1_primary_1788269664711.png',
      description: product.description || ''
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        const res = await apiClient.updateProduct(editingProduct._id || editingProduct.id, productForm);
        if (res.success) {
          showToast('Product updated in catalogue! ✨');
        }
      } else {
        const res = await apiClient.createProduct(productForm);
        if (res.success) {
          showToast('New product added to catalogue! 🛍️');
        }
      }
      setIsProductModalOpen(false);
      loadData();
      onProductsUpdated?.();
    } catch (err) {
      showToast('Error saving product: ' + err.message, 'error');
    }
  };

  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}" from catalogue?`)) return;
    try {
      const res = await apiClient.deleteProduct(id);
      if (res.success) {
        showToast(`Removed "${name}" from catalogue`);
        loadData();
        onProductsUpdated?.();
      }
    } catch (err) {
      showToast('Failed to delete product', 'error');
    }
  };

  // Order Status Updater
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await apiClient.updateOrderStatus(orderId, newStatus);
      if (res.success) {
        showToast(`Order status updated to ${newStatus} 🚚`);
        loadData();
      }
    } catch (err) {
      showToast('Status update failed', 'error');
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  return (
    <div className="relative min-h-screen w-full bg-[#06070A] text-white flex flex-col font-sans selection:bg-purple-600 selection:text-white animate-pageCrossFade">
      
      {/* ========================================================================= */}
      {/* MASCOT BACKGROUND WITH BLUR BOKEH EFFECT (Opaque & Non-overlapping) */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-[#06070A]">
        {/* Mascot BG Image blurred into an atmospheric glowing canvas */}
        <img 
          src={mascotBg} 
          alt="Admin Bokeh Atmosphere" 
          className="w-full h-full object-cover object-right opacity-20 filter blur-3xl scale-125"
        />
        {/* Bokeh radial color spheres */}
        <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-purple-600/20 rounded-full blur-[130px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[110px] mix-blend-screen" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06070A]/95 via-[#06070A]/90 to-[#06070A]/98" />
      </div>

      {/* ========================================================================= */}
      {/* TOP HEADER WITH PROMINENT BACK BUTTON */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-30 px-4 sm:px-8 lg:px-12 py-3.5 border-b border-white/10 bg-[#06070A]/90 backdrop-blur-2xl flex items-center justify-between gap-4">
        
        {/* Left: Prominent Back Button + Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* BACK TO STOREFRONT BUTTON */}
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-black transition-all hover:scale-105 shadow-md group"
            title="Return to Customer Storefront"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Storefront</span>
          </button>

          <div className="hidden md:flex items-center">
            <span className="font-display text-lg font-black tracking-tight text-white">BRAND</span>
            <span className="font-display text-lg font-black tracking-tight text-[#C084FC] ml-1">ADDA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] ml-1 inline-block" />
          </div>

          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-200 text-[11px] font-bold">
            <Sparkles className="w-3 h-3 text-[#C084FC]" />
            <span>Store Admin Console</span>
          </div>
        </div>

        {/* Center: Clean Navigation Tabs with Smooth Crossfade */}
        <div className="flex items-center bg-white/[0.06] p-1 rounded-full border border-white/15 backdrop-blur-md">
          <button
            onClick={() => setActiveTab('catalogue')}
            className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 rounded-full text-xs font-black transition-all ${
              activeTab === 'catalogue'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Catalogue</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 rounded-full text-xs font-black transition-all ${
              activeTab === 'orders'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Orders</span>
            {orders.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-purple-400 text-black text-[10px] font-black">
                {orders.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 rounded-full text-xs font-black transition-all ${
              activeTab === 'analytics'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Analytics</span>
          </button>
        </div>

        {/* Right: Refresh & Sign Out */}
        <div className="flex items-center gap-2">
          <button
            onClick={loadData}
            title="Refresh Data"
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 flex items-center justify-center text-gray-300 hover:text-white transition-all hover:scale-105"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => { onLogout(); onClose(); }}
            title="Sign Out of Admin Console"
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-200 text-xs font-bold transition-all hover:scale-105"
          >
            <LogOut className="w-3 h-3" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>

      </header>

      {/* ========================================================================= */}
      {/* MAIN ADMIN DASHBOARD CONTENT WITH CROSSFADE TRANSITIONS */}
      {/* ========================================================================= */}
      <main className="relative z-10 flex-1 px-4 sm:px-8 lg:px-12 py-8 max-w-7xl w-full mx-auto space-y-8">
        
        {/* ========================================================================= */}
        {/* TAB 1: CATALOGUE MANAGEMENT (CATEGORY-WISE) */}
        {/* ========================================================================= */}
        {activeTab === 'catalogue' && (
          <div className="space-y-6 animate-crossFade">
            
            {/* Header with Search and Add Product Button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-2xl font-black text-white">Catalogue Management</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-[#C084FC] border border-purple-500/30 text-xs font-bold">
                    {products.length} Drops Active
                  </span>
                </div>
                <p className="text-xs text-gray-400 pt-1">
                  Update streetwear pieces, inventory counts, pricing, and category collections
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {/* Search in catalogue */}
                <div className="relative w-full sm:w-60">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search drops..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-black/60 border border-white/15 rounded-full text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Add New Product Trigger */}
                <button
                  onClick={openAddProductModal}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 text-white text-xs font-black hover:opacity-95 shadow-lg shadow-purple-900/40 transition-all hover:scale-105 flex-shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Drop</span>
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { name: 'All', label: 'All Items', count: products.length, desc: 'Complete Drop' },
                { name: 'T-Shirts', label: 'T-Shirts', count: categoryCounts['T-Shirts'] || 0, desc: '240 GSM Oversized' },
                { name: 'Shirts', label: 'Shirts', count: categoryCounts['Shirts'] || 0, desc: 'Linen & Oxford' },
                { name: 'Jeans', label: 'Jeans', count: categoryCounts['Jeans'] || 0, desc: '14oz Skater Denim' },
                { name: 'Cargo Pants', label: 'Cargos', count: categoryCounts['Cargo Pants'] || 0, desc: 'Tactical Utility' },
                { name: 'Formal Pants', label: 'Formals', count: categoryCounts['Formal Pants'] || 0, desc: 'Tailored Pleated' },
                { name: 'Ethnic Wear', label: 'Ethnic', count: categoryCounts['Ethnic Wear'] || 0, desc: 'Chikankari & Kurtas' }
              ].map(cat => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`p-3.5 rounded-2xl border text-left backdrop-blur-md transition-all duration-200 hover:scale-[1.02] cursor-pointer ${
                    selectedCategory === cat.name
                      ? 'bg-purple-950/50 border-purple-500 shadow-xl shadow-purple-900/25 ring-1 ring-purple-500/50'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 block truncate">
                    {cat.desc}
                  </span>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-black text-white truncate">{cat.label}</span>
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                      selectedCategory === cat.name ? 'bg-purple-500 text-white' : 'bg-white/10 text-[#C084FC]'
                    }`}>
                      {cat.count}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map(product => (
                <div 
                  key={product._id || product.id}
                  className="rounded-3xl bg-[#0B0C12] border border-white/10 hover:border-purple-500/40 overflow-hidden backdrop-blur-md flex flex-col group transition-all duration-300 hover:shadow-2xl hover:shadow-purple-950/40"
                >
                  {/* Thumbnail Image */}
                  <div className="relative aspect-square w-full bg-neutral-900 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/shirt_1_primary_1788269664711.png';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-[10px] font-black text-white">
                      {product.badge || 'Streetwear'}
                    </div>

                    {/* Stock pill */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-bold">
                      {(product.stockCount || 30) > 10 ? (
                        <span className="text-emerald-400">● {product.stockCount || 30} in stock</span>
                      ) : (
                        <span className="text-amber-400">● Low stock ({product.stockCount || 30})</span>
                      )}
                    </div>

                    {/* Category pill on image */}
                    <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-purple-950/90 border border-purple-500/40 text-[9px] font-black text-purple-200 uppercase tracking-wider backdrop-blur-md">
                      {product.category}
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h4 className="font-display text-sm font-black text-white line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Quick Inventory Stock Adjuster (Flipkart/Amazon Seller Tool) */}
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs">
                      <span className="text-[10px] text-gray-400 font-bold">Quick Stock:</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleQuickUpdateStock(product, -1)}
                          className="w-5 h-5 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold text-white cursor-pointer"
                          title="Decrease 1"
                        >
                          -
                        </button>
                        <span className="font-black text-xs px-1 text-purple-300">{product.stockCount !== undefined ? product.stockCount : 30}</span>
                        <button
                          onClick={() => handleQuickUpdateStock(product, +5)}
                          className="w-5 h-5 rounded-md bg-purple-600/40 hover:bg-purple-600 flex items-center justify-center text-xs font-bold text-white cursor-pointer"
                          title="Add 5 units"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <div>
                        <span className="text-base font-black text-white">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-500 line-through ml-1.5">
                            ₹{product.originalPrice}
                          </span>
                        )}
                      </div>

                      {/* Action buttons: Edit & Delete */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openEditProductModal(product)}
                          className="p-2 rounded-xl bg-white/[0.08] hover:bg-white/20 border border-white/15 text-purple-300 hover:text-white transition-all hover:scale-105"
                          title="Edit Drop"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id || product.id, product.name)}
                          className="p-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-300 hover:text-white transition-all hover:scale-105"
                          title="Delete Drop"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-16 text-center rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <Layers className="w-10 h-10 text-gray-600 mx-auto" />
                <p className="text-sm font-bold text-gray-400">No products found matching "{searchQuery}"</p>
                <button
                  onClick={openAddProductModal}
                  className="px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-bold"
                >
                  Add Product to Category
                </button>
              </div>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: ORDERS MANAGEMENT */}
        {/* ========================================================================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-crossFade">
            
            {/* Header banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-2xl font-black text-white">Orders & Logistics</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-[#C084FC] border border-purple-500/30 text-xs font-bold">
                    {orders.length} Total Orders
                  </span>
                </div>
                <p className="text-xs text-gray-400 pt-1">
                  Manage live customer orders, update delivery progress, and fulfill drops
                </p>
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center bg-black/60 p-1 rounded-full border border-white/15 overflow-x-auto">
                {['All', 'Placed', 'Processing', 'Shipped', 'Delivered'].map(status => (
                  <button
                    key={status}
                    onClick={() => setOrderStatusFilter(status)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      orderStatusFilter === status ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders List */}
            <div className="space-y-4">
              {filteredOrders.map(order => (
                <div 
                  key={order._id || order.id}
                  className="p-5 sm:p-6 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md space-y-4 hover:border-purple-500/30 transition-all shadow-xl"
                >
                  {/* Top Bar: Order ID, Date, Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-base font-black text-white tracking-wide">
                          {order.orderNumber || `BA-${order._id?.slice(-6)}`}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          order.orderStatus === 'Placed' ? 'bg-amber-950/70 text-amber-300 border border-amber-500/40' :
                          order.orderStatus === 'Processing' ? 'bg-blue-950/70 text-blue-300 border border-blue-500/40' :
                          order.orderStatus === 'Shipped' ? 'bg-purple-950/70 text-purple-300 border border-purple-500/40' :
                          order.orderStatus === 'Delivered' ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-500/40' :
                          'bg-gray-800 text-gray-300'
                        }`}>
                          ● {order.orderStatus}
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-400">
                        Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {/* Quick Status Changer Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-400">Update Status:</span>
                      <select
                        value={order.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(order._id || order.id, e.target.value)}
                        className="bg-neutral-900 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white font-bold focus:outline-none focus:border-purple-500"
                      >
                        <option value="Placed">Placed</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Customer Info & Shipping */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] font-black uppercase text-gray-400 block">Customer</span>
                      <span className="font-bold text-white block mt-0.5">{order.customerName}</span>
                      <span className="text-gray-400 text-[11px]">{order.customerEmail}</span>
                      <span className="text-gray-400 text-[11px] block">{order.customerPhone}</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-black uppercase text-gray-400 block">Delivery Address</span>
                      <p className="text-gray-300 mt-0.5 text-[11px] leading-relaxed">
                        {order.shippingAddress?.street}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] font-black uppercase text-gray-400 block">Payment & Total</span>
                      <span className="text-base font-black text-white block mt-0.5">₹{order.totalAmount}</span>
                      <span className="text-[11px] font-bold text-purple-300 uppercase">
                        Method: {order.paymentMethod || 'COD'} ({order.paymentStatus || 'completed'})
                      </span>
                    </div>
                  </div>

                  {/* Items Ordered List */}
                  <div className="pt-2 border-t border-white/10">
                    <span className="text-[10px] font-black uppercase text-gray-400 block mb-2">
                      Items In Order ({order.items?.length || 0})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-2 bg-white/[0.03] rounded-2xl border border-white/10">
                          {item.image && (
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                          )}
                          <div className="text-xs">
                            <span className="font-bold text-white block line-clamp-1">{item.name}</span>
                            <span className="text-[10px] text-gray-400">
                              Size: {item.size} • Qty: {item.quantity} • ₹{item.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ))}

              {filteredOrders.length === 0 && (
                <div className="py-16 text-center rounded-3xl bg-white/[0.02] border border-white/10">
                  <Package className="w-10 h-10 text-gray-600 mx-auto mb-2" />
                  <p className="text-sm font-bold text-gray-400">No orders found with status "{orderStatusFilter}".</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: ANALYTICS & INTELLIGENCE */}
        {/* ========================================================================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-crossFade">
            
            {/* 4 Big Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-5 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block">
                  Total Gross Revenue
                </span>
                <div className="text-2xl font-black text-white mt-1">₹{totalRevenue.toLocaleString()}</div>
                <span className="text-[11px] text-emerald-400 font-bold block mt-1">+28% this month</span>
              </div>

              <div className="p-5 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block">
                  Total Orders Placed
                </span>
                <div className="text-2xl font-black text-white mt-1">{orders.length}</div>
                <span className="text-[11px] text-purple-400 font-bold block mt-1">Active fulfillment</span>
              </div>

              <div className="p-5 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block">
                  Active Catalogue SKUs
                </span>
                <div className="text-2xl font-black text-white mt-1">{products.length} Items</div>
                <span className="text-[11px] text-cyan-400 font-bold block mt-1">Across 3 core categories</span>
              </div>

              <div className="p-5 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block">
                  Average Order Value
                </span>
                <div className="text-2xl font-black text-white mt-1">
                  ₹{orders.length ? Math.round(totalRevenue / orders.length) : 0}
                </div>
                <span className="text-[11px] text-amber-400 font-bold block mt-1">Streetwear bundle index</span>
              </div>

            </div>

            {/* Category Breakdown Section */}
            <div className="p-6 rounded-3xl bg-[#0B0C12] border border-white/10 backdrop-blur-md space-y-4">
              <h3 className="font-display text-lg font-black text-white">Catalogue Category Breakdown</h3>
              
              <div className="space-y-3">
                {[
                  { name: 'Oversized T-Shirts', count: categoryCounts['Oversized T-Shirts'] || 0, color: 'bg-purple-500' },
                  { name: 'Shirts', count: categoryCounts['Shirts'] || 0, color: 'bg-cyan-500' },
                  { name: 'Jeans', count: categoryCounts['Jeans'] || 0, color: 'bg-amber-500' },
                  { name: 'Accessories', count: categoryCounts['Accessories'] || 0, color: 'bg-emerald-500' }
                ].map(item => {
                  const percent = products.length ? Math.round((item.count / products.length) * 100) : 0;
                  return (
                    <div key={item.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-gray-300">{item.name}</span>
                        <span className="text-white">{item.count} items ({percent}%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div className={`h-full ${item.color} rounded-full`} style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* ADD / EDIT PRODUCT MODAL */}
      {/* ========================================================================= */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#0E0F16] border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 apple-curved-canvas max-h-[90vh] overflow-y-auto animate-fadeInScale">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h3 className="font-display text-lg font-black text-white">
                    {editingProduct ? 'Edit Streetwear Item' : 'Add New Streetwear Drop'}
                  </h3>
                  <p className="text-xs text-gray-400">Directly syncs to live customer catalogue</p>
                </div>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3.5">
              
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Japanese Kanji Heavyweight Tee"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3 py-2.5 bg-neutral-900 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="T-Shirts">T-Shirts</option>
                    <option value="Shirts">Shirts</option>
                    <option value="Jeans">Jeans</option>
                    <option value="Cargo Pants">Cargo Pants</option>
                    <option value="Formal Pants">Formal Pants</option>
                    <option value="Ethnic Wear">Ethnic Wear</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Badge Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. Bestseller Drop"
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Original (₹)</label>
                  <input
                    type="number"
                    min="1"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Stock Count</label>
                  <input
                    type="number"
                    min="0"
                    value={productForm.stockCount}
                    onChange={(e) => setProductForm({ ...productForm, stockCount: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Preset Image Options */}
              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1.5">
                  Choose Image Preset or Paste URL
                </label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {PRESET_IMAGE_OPTIONS.map((imgOpt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setProductForm({ ...productForm, image: imgOpt.url })}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        productForm.image === imgOpt.url ? 'border-purple-500 scale-105' : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                      title={imgOpt.label}
                    >
                      <img src={imgOpt.url} alt={imgOpt.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Image URL"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-purple-900/40 hover:opacity-95 transition-all"
                >
                  {editingProduct ? 'Save Changes' : 'Publish Streetwear Drop'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
