import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, MessageCircle } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/products';

export const InstagramSection = () => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 space-y-3 sm:space-y-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-purple-600 mb-1">
              <Camera className="w-4 h-4" />
              <span>@brandadda.official</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-black">
              Tagged On Instagram
            </h2>
          </div>

          <a
            href="#"
            className="text-xs font-bold text-black hover:text-purple-600 underline"
          >
            Follow Us On Instagram →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTAGRAM_POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative aspect-square rounded-3xl overflow-hidden group shadow-md border border-white/80"
            >
              <img
                src={post.image}
                alt="Instagram Fit Post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-black/50 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold text-sm">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-5 h-5 fill-white" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
