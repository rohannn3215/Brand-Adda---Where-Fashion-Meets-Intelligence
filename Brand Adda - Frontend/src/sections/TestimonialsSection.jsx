import React from 'react';
import { motion } from 'framer-motion';
import { Quote, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/products';
import { RatingStars } from '../components/common/RatingStars';

export const TestimonialsSection = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600">
            Real Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-black">
            Approved By Fashion Enthusiasts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 rounded-3xl flex flex-col justify-between border border-white/90 relative space-y-4"
            >
              <Quote className="w-8 h-8 text-purple-200" />
              
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                "{t.text}"
              </p>

              <div className="pt-4 border-t border-gray-200/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-black">{t.name}</h4>
                    <p className="text-[10px] text-gray-500 font-semibold">{t.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  <CheckCircle className="w-3 h-3" />
                  <span>{t.tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
