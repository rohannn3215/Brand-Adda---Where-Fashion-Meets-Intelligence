import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  QrCode, 
  Banknote, 
  Building2, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  ArrowRight, 
  ArrowLeft,
  Sparkles, 
  Lock,
  Tag,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import mascotBg from '../assets/mascot bg.png';
import { apiClient } from '../api/apiClient';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cart, 
  user, 
  onOrderSuccess, 
  showToast 
}) {
  const [currentStep, setCurrentStep] = useState(1); // 1: Shipping & Review, 2: Payment, 3: Success Confirmed
  const [loading, setLoading] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

  // Shipping details state
  const [shipping, setShipping] = useState({
    name: user?.name || 'Rohan Sharma',
    phone: user?.phone || '+91 91234 56789',
    email: user?.email || 'customer@brandadda.com',
    street: user?.shippingAddress?.street || 'Plot 42, Gangapur Road',
    city: user?.shippingAddress?.city || 'Nashik',
    state: user?.shippingAddress?.state || 'Maharashtra',
    pincode: user?.shippingAddress?.pincode || '422013'
  });

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod', 'upi', 'card', 'netbanking'
  const [upiId, setUpiId] = useState('rohan@okaxis');
  const [cardDetails, setCardDetails] = useState({
    number: '•••• •••• •••• 4242',
    name: user?.name || 'Rohan Sharma',
    expiry: '12/28',
    cvv: '•••'
  });

  // Promo code
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingFee = subtotal > 999 ? 0 : 99;
  const finalTotal = Math.max(0, subtotal + shippingFee - appliedDiscount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'STREETWEAR10' || promoCode.trim().toUpperCase() === 'ADDA10') {
      const discount = Math.round(subtotal * 0.1);
      setAppliedDiscount(discount);
      showToast?.(`Promo applied! You saved ₹${discount} ✨`);
    } else {
      showToast?.('Invalid coupon code. Try ADDA10', 'error');
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderPayload = {
        customerName: shipping.name,
        customerEmail: shipping.email,
        customerPhone: shipping.phone,
        shippingAddress: {
          street: shipping.street,
          city: shipping.city,
          state: shipping.state,
          pincode: shipping.pincode
        },
        items: cart.map(item => ({
          productId: item.productId || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          size: item.size || 'L',
          color: item.color || 'Standard',
          image: item.image
        })),
        paymentMethod,
        discount: appliedDiscount,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed'
      };

      const res = await apiClient.createOrder(orderPayload);
      if (res.success && res.data) {
        setPlacedOrderDetails(res.data);
        setCurrentStep(3); // Show confirmation view

        // Celebrate with confetti
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });

        showToast?.(`Order ${res.data.orderNumber} placed successfully! 🛍️`);
        onOrderSuccess?.(res.data);
      } else {
        showToast?.(res.message || 'Failed to place order', 'error');
      }
    } catch (err) {
      showToast?.('Order processing error: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-fadeIn">
      
      {/* Background ambient bokeh glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none -top-20 -left-20" />
      <div className="absolute w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none -bottom-20 -right-20" />

      {/* Main Checkout Window */}
      <div className="relative w-full max-w-2xl bg-[#090A10]/95 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 apple-curved-canvas max-h-[92vh] animate-fadeInScale">
        
        {/* Banner with Mascot bokeh background */}
        <div className="relative h-24 w-full overflow-hidden bg-gradient-to-r from-purple-950/60 to-black/80 flex-shrink-0">
          <img 
            src={mascotBg} 
            alt="Mascot Atmosphere" 
            className="w-full h-full object-cover object-right opacity-30 filter blur-xs scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090A10]/80 to-[#090A10]" />

          {/* Top Left: Back button */}
          <button 
            onClick={() => {
              if (currentStep > 1 && currentStep < 3) {
                setCurrentStep(prev => prev - 1);
              } else {
                onClose();
              }
            }}
            className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all hover:scale-105"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#C084FC]" />
            <span>Back</span>
          </button>

          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-all hover:scale-105"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-2 left-6 flex items-center gap-2">
            <h3 className="font-display text-lg font-black text-white">
              {currentStep === 3 ? 'Order Confirmed!' : 'Express Checkout & Payment'}
            </h3>
            <span className="text-[10px] font-bold text-gray-400 bg-white/10 px-2 py-0.5 rounded-full">
              Encrypted Checkout
            </span>
          </div>
        </div>

        {/* Checkout Step Tracker */}
        {currentStep < 3 && (
          <div className="px-6 py-2.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between text-xs font-black">
            <button
              onClick={() => setCurrentStep(1)}
              className={`flex items-center gap-2 ${currentStep === 1 ? 'text-purple-400' : 'text-gray-400'}`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                currentStep === 1 ? 'bg-purple-600 text-white' : 'bg-white/10'
              }`}>1</span>
              <span>Shipping & Review</span>
            </button>

            <span className="w-8 h-0.5 bg-white/15" />

            <button
              onClick={() => setCurrentStep(2)}
              className={`flex items-center gap-2 ${currentStep === 2 ? 'text-purple-400' : 'text-gray-400'}`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                currentStep === 2 ? 'bg-purple-600 text-white' : 'bg-white/10'
              }`}>2</span>
              <span>Choose Payment</span>
            </button>
          </div>
        )}

        {/* Content Body with Mascot Bokeh Background */}
        <div className="relative p-6 overflow-y-auto flex-1">
          {/* Subtle Mascot Bokeh Glow inside Modal */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <img 
              src={mascotBg} 
              alt="Mascot Atmosphere" 
              className="w-full h-full object-cover object-center filter blur-2xl scale-125"
            />
            <div className="absolute inset-0 bg-[#090A10]/80" />
          </div>

          <div className="relative z-10 space-y-5">
          
          {/* ========================================================================= */}
          {/* STEP 1: SHIPPING & ITEMS REVIEW */}
          {/* ========================================================================= */}
          {currentStep === 1 && (
            <div className="space-y-4">
              
              {/* Order Items Preview */}
              <div>
                <span className="text-[10px] font-black uppercase text-gray-400 block mb-2">
                  Order Items ({cart.length})
                </span>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-2.5 bg-white/[0.03] rounded-xl border border-white/10 text-xs">
                      <div className="flex items-center gap-2.5">
                        <img src={item.image} alt={item.name} className="w-9 h-9 rounded-lg object-cover" />
                        <div>
                          <span className="font-bold text-white block line-clamp-1">{item.name}</span>
                          <span className="text-[10px] text-gray-400">Size: {item.size} • Qty: {item.quantity}</span>
                        </div>
                      </div>
                      <span className="font-black text-white">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address Form */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black uppercase text-gray-400 block">
                  Shipping & Delivery Destination
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={shipping.name}
                    onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                    className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={shipping.phone}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Street / Flat / Area"
                  value={shipping.street}
                  onChange={(e) => setShipping({ ...shipping, street: e.target.value })}
                  className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />

                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={shipping.state}
                    onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                    className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={shipping.pincode}
                    onChange={(e) => setShipping({ ...shipping, pincode: e.target.value })}
                    className="w-full px-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Coupon Code (e.g. ADDA10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white/[0.05] border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500 uppercase"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Apply
                  </button>
                </div>
                {appliedDiscount > 0 && (
                  <span className="text-[11px] text-emerald-400 font-bold block mt-1">
                    ✓ Promo applied: ₹{appliedDiscount} discount!
                  </span>
                )}
              </div>

              {/* Total & Next Button */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase font-black block">Total Payable</span>
                  <span className="text-xl font-black text-white">₹{finalTotal}</span>
                  {shippingFee === 0 && (
                    <span className="text-[10px] text-emerald-400 font-bold block">Free Express Delivery</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-purple-900/40 transition-all hover:scale-102"
                >
                  <span>Select Payment Method</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 2: CHOOSE PAYMENT METHOD & PLACE ORDER */}
          {/* ========================================================================= */}
          {currentStep === 2 && (
            <div className="space-y-4">
              
              <span className="text-[10px] font-black uppercase text-gray-400 block">
                Choose Payment Method
              </span>

              {/* Payment Methods Grid */}
              <div className="grid grid-cols-2 gap-3">
                
                {/* Cash on Delivery */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'cod'
                      ? 'border-purple-500 bg-purple-950/40 shadow-lg shadow-purple-900/30'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <Banknote className="w-5 h-5 text-emerald-400" />
                    {paymentMethod === 'cod' && <Check className="w-4 h-4 text-purple-400" />}
                  </div>
                  <div className="mt-3">
                    <span className="font-bold text-xs text-white block">Cash on Delivery</span>
                    <span className="text-[10px] text-gray-400">Pay cash upon drop arrival</span>
                  </div>
                </button>

                {/* UPI Instant */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'upi'
                      ? 'border-purple-500 bg-purple-950/40 shadow-lg shadow-purple-900/30'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <QrCode className="w-5 h-5 text-[#06B6D4]" />
                    {paymentMethod === 'upi' && <Check className="w-4 h-4 text-purple-400" />}
                  </div>
                  <div className="mt-3">
                    <span className="font-bold text-xs text-white block">UPI / QR Code</span>
                    <span className="text-[10px] text-gray-400">Google Pay, PhonePe, Paytm</span>
                  </div>
                </button>

                {/* Credit / Debit Card */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'card'
                      ? 'border-purple-500 bg-purple-950/40 shadow-lg shadow-purple-900/30'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <CreditCard className="w-5 h-5 text-[#C084FC]" />
                    {paymentMethod === 'card' && <Check className="w-4 h-4 text-purple-400" />}
                  </div>
                  <div className="mt-3">
                    <span className="font-bold text-xs text-white block">Credit / Debit Card</span>
                    <span className="text-[10px] text-gray-400">Visa, Mastercard, RuPay</span>
                  </div>
                </button>

                {/* Net Banking */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    paymentMethod === 'netbanking'
                      ? 'border-purple-500 bg-purple-950/40 shadow-lg shadow-purple-900/30'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <Building2 className="w-5 h-5 text-amber-400" />
                    {paymentMethod === 'netbanking' && <Check className="w-4 h-4 text-purple-400" />}
                  </div>
                  <div className="mt-3">
                    <span className="font-bold text-xs text-white block">Net Banking</span>
                    <span className="text-[10px] text-gray-400">HDFC, ICICI, SBI, Axis</span>
                  </div>
                </button>

              </div>

              {/* Sub-inputs for chosen payment */}
              {paymentMethod === 'upi' && (
                <div className="p-3 bg-white/[0.04] rounded-xl border border-white/10 space-y-2">
                  <label className="text-[11px] font-bold text-gray-300">Enter UPI ID</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                  />
                  <span className="text-[10px] text-gray-400">A payment prompt will be sent to your UPI App</span>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-3 bg-white/[0.04] rounded-xl border border-white/10 space-y-2">
                  <label className="text-[11px] font-bold text-gray-300">Card Preview</label>
                  <div className="p-3 rounded-xl bg-gradient-to-r from-neutral-900 to-purple-950/60 border border-white/20 text-xs text-white space-y-2">
                    <div className="flex justify-between">
                      <span className="font-bold text-[10px] text-purple-300">Brand Adda Virtual Card</span>
                      <CreditCard className="w-4 h-4 text-white" />
                    </div>
                    <div className="font-mono text-sm tracking-widest">{cardDetails.number}</div>
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>{cardDetails.name}</span>
                      <span>EXP: {cardDetails.expiry}</span>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-3 bg-emerald-950/30 rounded-xl border border-emerald-500/20 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>No upfront payment required! Pay ₹{finalTotal} cash or UPI when delivered.</span>
                </div>
              )}

              {/* Security info */}
              <div className="flex items-center gap-2 text-[10px] text-gray-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-bit Bank Grade Security • 7 Days Free Returns Guaranteed</span>
              </div>

              {/* Confirm & Place Order Action */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="text-xs text-gray-400 hover:text-white font-bold"
                >
                  ← Back to Address
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={handlePlaceOrder}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-purple-900/50 transition-all hover:scale-102 disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Confirm & Place Order (₹{finalTotal})</span>
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 3: ORDER CONFIRMED SCREEN */}
          {/* ========================================================================= */}
          {currentStep === 3 && placedOrderDetails && (
            <div className="py-6 text-center space-y-4 animate-scaleUp">
              
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-900/40">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-bounce" />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                  Order Successfully Placed!
                </span>
                <h3 className="font-display text-2xl font-black text-white pt-1">
                  Thank You, {placedOrderDetails.customerName}! 🛍️
                </h3>
                <p className="text-xs text-gray-400 pt-1">
                  Your order confirmation number is:
                </p>
                <div className="inline-block px-4 py-1.5 mt-2 rounded-full bg-white/10 border border-white/20 font-mono text-sm font-black text-purple-300">
                  {placedOrderDetails.orderNumber}
                </div>
              </div>

              {/* Order quick summary box */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Amount:</span>
                  <span className="font-black text-white">₹{placedOrderDetails.totalAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Payment Mode:</span>
                  <span className="font-bold text-purple-300 uppercase">{placedOrderDetails.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Estimated Dispatch:</span>
                  <span className="text-white">Within 24 Hours from Nashik</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery Address:</span>
                  <span className="text-gray-300 text-right truncate max-w-[200px]">
                    {placedOrderDetails.shippingAddress?.street}, {placedOrderDetails.shippingAddress?.city}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    // Opens the user modal to view order
                  }}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs shadow-lg shadow-purple-900/40 hover:scale-105 transition-all"
                >
                  View in My Orders Tab
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 font-bold text-xs transition-all"
                >
                  Continue Shopping
                </button>
              </div>

            </div>
          )}

          </div>
        </div>

      </div>
    </div>
  );
}
