import React from 'react';
import { motion } from 'framer-motion';
import { Truck, RotateCcw, ShieldCheck, Award, Flag } from 'lucide-react';

export const FeatureStrip = () => {
  const features = [
    {
      icon: Truck,
      title: "Free Express Delivery",
      subtitle: "On all orders above ₹999 across India"
    },
    {
      icon: RotateCcw,
      title: "7-Day Easy Returns",
      subtitle: "Instant pickup & zero-hassle refunds"
    },
    {
      icon: Award,
      title: "100% Supima Cotton",
      subtitle: "280 GSM heavyweight luxury fabric"
    },
    {
      icon: ShieldCheck,
      title: "256-Bit SSL Secure",
      subtitle: "UPI, Cards & NetBanking protected"
    },
    {
      icon: Flag,
      title: "Made in India 🇮🇳",
      subtitle: "Crafted with attitude & pride"
    }
  ];

  return (
    <section className="py-8 my-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {features.map((f, i) => {
            const IconComponent = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card p-4 rounded-3xl flex flex-col items-start justify-between border border-white/80 space-y-2 group hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-2xl bg-black text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-black">{f.title}</h4>
                  <p className="text-[11px] font-medium text-gray-500 mt-0.5 leading-tight">{f.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
