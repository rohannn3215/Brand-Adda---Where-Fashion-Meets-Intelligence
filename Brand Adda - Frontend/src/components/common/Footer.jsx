import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Footer = () => {
  const { setSelectedCategory } = useShop();

  return (
    <footer className="mt-12 bg-white/80 backdrop-blur-2xl border-t border-white/90 py-8">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-gray-200/60">
          
          {/* Newsletter Box */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-extrabold text-sm text-black">Subscribe to our newsletter</h4>
            <p className="text-xs text-purple-600 font-bold uppercase tracking-wider">Try It, You Will Like It.</p>
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center max-w-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full pl-4 pr-10 py-2.5 rounded-full bg-gray-100/90 border border-gray-200 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button type="submit" className="absolute right-1.5 p-1.5 rounded-full bg-black text-white">
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-5 grid grid-cols-3 gap-4 text-xs">
            <div>
              <h5 className="font-bold text-black mb-2 uppercase text-[10px] tracking-wider">Shop</h5>
              <ul className="space-y-1.5 text-gray-500">
                <li><button onClick={() => setSelectedCategory('Jeans')} className="hover:text-black">Baggy Denim</button></li>
                <li><button onClick={() => setSelectedCategory('Shirts')} className="hover:text-black">Plaid & Solid Shirts</button></li>
                <li><button onClick={() => setSelectedCategory('T-Shirts')} className="hover:text-black">Polo Tees</button></li>
                <li><button onClick={() => setSelectedCategory('Formal')} className="hover:text-black">Formal Fits</button></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-black mb-2 uppercase text-[10px] tracking-wider">Customer Care</h5>
              <ul className="space-y-1.5 text-gray-500">
                <li><a href="#" className="hover:text-black">Contact Us</a></li>
                <li><a href="#" className="hover:text-black">Track Order</a></li>
                <li><a href="#" className="hover:text-black">Returns Policy</a></li>
                <li><a href="#" className="hover:text-black">FAQs</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-black mb-2 uppercase text-[10px] tracking-wider">Company</h5>
              <ul className="space-y-1.5 text-gray-500">
                <li><a href="#" className="hover:text-black">About Us</a></li>
                <li><a href="#" className="hover:text-black">Brand Adda Nashik</a></li>
                <li><a href="#" className="hover:text-black">Sustainability</a></li>
              </ul>
            </div>
          </div>

          {/* New Arrivals Highlight Box */}
          <div className="md:col-span-3">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-amber-200/80 shadow-xs">
              <div>
                <h5 className="font-display font-extrabold text-xs text-black">New Arrivals</h5>
                <p className="text-[10px] font-semibold text-gray-500 mt-0.5">Check out the latest drops</p>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="mt-2 px-3 py-1 rounded-full bg-black text-white text-[10px] font-bold hover:bg-gray-800"
                >
                  Explore
                </button>
              </div>
              <img
                src="/images/madras_plaid_shirts.png"
                alt="New Arrival"
                className="w-16 h-16 object-cover rounded-xl border border-white shadow-xs"
              />
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-semibold text-gray-400 gap-2">
          <span>© {new Date().getFullYear()} BRAND ADDA. Try It, You Will Like It. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>256-Bit SSL Secure Checkout • Made in India</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
