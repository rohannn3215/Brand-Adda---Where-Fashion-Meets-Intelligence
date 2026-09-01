import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const NewsletterSection = () => {
  const { showToast } = useShop();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast("Subscribed! Enjoy 15% OFF your first drop 🎉");
  };

  return (
    <section className="py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 sm:p-12 rounded-[2.5rem] border border-white/90 shadow-2xl relative overflow-hidden text-center space-y-6 bg-gradient-to-r from-white/90 via-purple-50/30 to-cyan-50/30"
        >
          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-black text-white">
              VIP CLUB ACCESS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-black tracking-tight">
              Get Early Access To Secret Drops & 15% Off
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              Join 40,000+ fashion lovers. No spam, ever. Only limited release drops & AI stylist updates.
            </p>
          </div>

          {subscribed ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-bold flex items-center justify-center gap-2 max-w-md mx-auto"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>You're on the VIP list! Use code BRAND15 at checkout.</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/90 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black text-xs font-medium text-black placeholder-gray-400 shadow-sm"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-black hover:bg-gray-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-all"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>
            </form>
          )}

        </motion.div>
      </div>
    </section>
  );
};
