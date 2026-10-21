import React, { useState, useEffect } from 'react';
import { 
  X, 
  Package, 
  ShoppingBag, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Truck, 
  CheckCircle2, 
  LogOut, 
  ChevronRight,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Plus,
  Minus,
  Trash2
} from 'lucide-react';
import mascotBg from '../assets/mascot bg.png';
import { apiClient } from '../api/apiClient';

export default function UserAccountModal({ 
  isOpen, 
  onClose, 
  user, 
  onLogout, 
  cart, 
  onUpdateCartQty, 
  onRemoveFromCart, 
  onProceedToCheckout,
  showToast,
  onOpenAdmin
}) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'cart', 'profile'
  const [orders, setOrders] = useState([
    {
      _id: 'sample-user-ord',
      orderNumber: 'BA-2026-8812',
      customerName: user?.name || 'Rohan Sharma',
      customerEmail: user?.email || 'customer@brandadda.com',
      shippingAddress: user?.shippingAddress || {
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
      createdAt: new Date(Date.now() - 3600000 * 2)
    }
  ]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Address profile edit state
  const [addressForm, setAddressForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.shippingAddress?.street || '',
    city: user?.shippingAddress?.city || '',
    state: user?.shippingAddress?.state || 'Maharashtra',
    pincode: user?.shippingAddress?.pincode || ''
  });

  useEffect(() => {
    if (isOpen) {
      loadMyOrders();
      if (user) {
        setAddressForm({
          name: user.name || '',
          phone: user.phone || '',
          street: user.shippingAddress?.street || '',
          city: user.shippingAddress?.city || '',
          state: user.shippingAddress?.state || 'Maharashtra',
          pincode: user.shippingAddress?.pincode || ''
        });
      }
    }
  }, [isOpen, user]);

  const loadMyOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await apiClient.getMyOrders();
      if (res.success && Array.isArray(res.data) && res.data.length > 0) {
        setOrders(res.data);
      }
    } catch (err) {
      console.log('User orders sync note:', err.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  if (!isOpen) return null;

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await apiClient.updateProfile({
        name: addressForm.name,
        phone: addressForm.phone,
        shippingAddress: {
          street: addressForm.street,
          city: addressForm.city,
          state: addressForm.state,
          pincode: addressForm.pincode
        }
      });
      if (res.success) {
        showToast?.('Profile & Delivery Address updated! 🏠');
      }
    } catch (err) {
      showToast?.('Failed to update profile', 'error');
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const getStatusStep = (status) => {
    if (status === 'Placed') return 1;
    if (status === 'Processing') return 2;
    if (status === 'Shipped') return 3;
    if (status === 'Delivered') return 4;
    return 1;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Background ambient glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none -top-20 -left-20" />
      <div className="absolute w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none -bottom-20 -right-20" />

      {/* Main Account Window */}
      <div className="relative w-full max-w-3xl bg-[#090A10]/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 apple-curved-canvas max-h-[92vh] animate-fadeInScale">
        
        {/* ========================================================================= */}
        {/* TOP MASCOT BACKGROUND WITH BLUR BOKEH EFFECT */}
        {/* ========================================================================= */}
        <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-gradient-to-r from-purple-950/60 to-black/80 flex-shrink-0">
          <img 
            src={mascotBg} 
            alt="Mascot Atmosphere" 
            className="w-full h-full object-cover object-right opacity-35 filter blur-xs scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090A10]/70 to-[#090A10]" />

          {/* Top Left: Back to Store button */}
          <button 
            onClick={onClose}
            className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all hover:scale-105"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC]" />
            <span>Back to Store</span>
          </button>

          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all hover:scale-105"
          >
            <X className="w-4 h-4" />
          </button>

          {/* User Profile Banner on top of Mascot */}
          <div className="absolute bottom-3 left-6 right-16 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-black text-lg flex items-center justify-center shadow-lg shadow-purple-900/50 border border-white/20 flex-shrink-0">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'BA'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-black text-white tracking-wide">
                  {user?.name || 'Customer Account'}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-[10px] font-black text-purple-300 uppercase">
                  {user?.role === 'admin' ? 'Store Admin' : 'VIP Member'}
                </span>
              </div>
              <p className="text-xs text-gray-400">{user?.email || 'Logged in'}</p>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TABS NAVBAR */}
        {/* ========================================================================= */}
        <div className="px-6 py-2 border-b border-white/10 bg-white/[0.02] flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                activeTab === 'orders'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>My Orders</span>
              {orders.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[10px]">
                  {orders.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('cart')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                activeTab === 'cart'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Active Cart</span>
              {cart.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[10px]">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-black transition-all ${
                activeTab === 'profile'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Delivery Address</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {user?.role === 'admin' && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAdmin?.();
                }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white border border-purple-400/40 shadow-sm transition-all hover:scale-105"
                title="Open Store Admin Dashboard"
              >
                <Sparkles className="w-3 h-3 text-cyan-300" />
                <span>Admin Console</span>
              </button>
            )}

            <button
              onClick={() => { onLogout(); onClose(); }}
              className="flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold text-red-300 hover:bg-red-950/40 border border-red-500/20 transition-all"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB CONTENTS (SCROLLABLE WITH MASCOT BOKEH BACKDROP) */}
        {/* ========================================================================= */}
        <div className="relative p-6 overflow-y-auto flex-1">
          {/* Subtle Mascot Bokeh Glow inside Modal */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
            <img 
              src={mascotBg} 
              alt="Mascot Atmosphere" 
              className="w-full h-full object-cover object-center filter blur-2xl scale-125"
            />
            <div className="absolute inset-0 bg-[#090A10]/80" />
          </div>

          <div key={activeTab} className="relative z-10 space-y-5 animate-crossFade">
          
          {/* TAB 1: MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-base font-black text-white">Placed Streetwear Orders</h4>
                  <p className="text-xs text-gray-400">Real-time tracking from our warehouse to your doorstep</p>
                </div>
                <button
                  onClick={loadMyOrders}
                  className="text-xs text-purple-400 hover:text-purple-300 font-bold"
                >
                  Refresh Orders
                </button>
              </div>

              {orders.map(order => {
                const currentStep = getStatusStep(order.orderStatus);
                return (
                  <div 
                    key={order._id || order.id}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 transition-all space-y-4"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-black text-white tracking-wide">
                            {order.orderNumber}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[10px] font-black text-emerald-300 uppercase">
                            Order Placed ✓
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-400">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black text-white block">₹{order.totalAmount}</span>
                        <span className="text-[10px] text-purple-300 font-bold uppercase">
                          Payment: {order.paymentMethod?.toUpperCase()} ({order.paymentStatus})
                        </span>
                      </div>
                    </div>

                    {/* Visual Tracking Progress Bar */}
                    <div className="py-2">
                      <div className="flex items-center justify-between text-[11px] font-black mb-2">
                        <span className={currentStep >= 1 ? 'text-purple-400' : 'text-gray-600'}>1. Placed</span>
                        <span className={currentStep >= 2 ? 'text-purple-400' : 'text-gray-600'}>2. Processing</span>
                        <span className={currentStep >= 3 ? 'text-purple-400' : 'text-gray-600'}>3. Shipped</span>
                        <span className={currentStep >= 4 ? 'text-emerald-400' : 'text-gray-600'}>4. Delivered</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-purple-600 to-[#06B6D4] rounded-full transition-all duration-700"
                          style={{ width: `${(currentStep / 4) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="space-y-2 pt-1">
                      {order.items?.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-white/5">
                          <div className="flex items-center gap-3">
                            {item.image && (
                              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                            )}
                            <div>
                              <span className="text-xs font-bold text-white block line-clamp-1">{item.name}</span>
                              <span className="text-[10px] text-gray-400">
                                Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-black text-white">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Note */}
                    <div className="text-[11px] text-gray-400 flex items-center gap-1.5 pt-1">
                      <Truck className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                      <span>Shipping to: {order.shippingAddress?.street}, {order.shippingAddress?.city} ({order.shippingAddress?.pincode})</span>
                    </div>

                  </div>
                );
              })}

              {orders.length === 0 && (
                <div className="py-12 text-center rounded-2xl bg-white/[0.02] border border-white/10">
                  <Package className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-gray-400">No orders placed yet.</p>
                  <button
                    onClick={onClose}
                    className="mt-3 px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-bold"
                  >
                    Explore Catalogue Drops
                  </button>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: ACTIVE CART */}
          {activeTab === 'cart' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-display text-base font-black text-white">Current Shopping Bag</h4>
                  <p className="text-xs text-gray-400">{cart.length} unique streetwear pieces reserved</p>
                </div>
              </div>

              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3.5 bg-white/[0.03] rounded-2xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <span className="text-xs font-bold text-white block">{item.name}</span>
                      <span className="text-[10px] text-gray-400">Size: {item.size} • ₹{item.price} each</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Qty control */}
                    <div className="flex items-center gap-1 bg-black/60 rounded-full px-2 py-1 border border-white/15">
                      <button
                        onClick={() => onUpdateCartQty(item.id, item.quantity - 1)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-2">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateCartQty(item.id, item.quantity + 1)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-black text-white w-14 text-right">
                      ₹{item.price * item.quantity}
                    </span>

                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {cart.length > 0 ? (
                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-gray-400">Subtotal:</span>
                    <span className="text-white text-sm font-black">₹{cartTotal}</span>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onProceedToCheckout();
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-purple-900/40 transition-all hover:scale-102"
                  >
                    <span>Proceed to Payment & Place Order (₹{cartTotal})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="py-12 text-center rounded-2xl bg-white/[0.02] border border-white/10">
                  <ShoppingBag className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-gray-400">Your bag is currently empty.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SAVED ADDRESS & PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <h4 className="font-display text-base font-black text-white">Delivery Address</h4>
                <p className="text-xs text-gray-400">Default shipping destination for fast 1-click checkout</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={addressForm.name}
                    onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="Flat/House No., Street name, Landmark"
                  value={addressForm.street}
                  onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">City</label>
                  <input
                    type="text"
                    required
                    placeholder="Nashik"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-gray-400 mb-1">Pincode</label>
                  <input
                    type="text"
                    required
                    placeholder="422005"
                    value={addressForm.pincode}
                    onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-purple-900/40 hover:opacity-95 transition-all"
                >
                  Save Address Information
                </button>
              </div>
            </form>
          )}

          </div>
        </div>

      </div>
    </div>
  );
}
