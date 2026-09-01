import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles, X, ChevronLeft, ChevronRight, MapPin, Eye, Maximize2 } from 'lucide-react';

const GALLERY_PHOTOS = [
  {
    id: 'g1',
    title: 'Solid Cotton Folded Shirts Stack (12 Shades)',
    category: 'Store Displays',
    tag: 'BOUTIQUE SHELF',
    image: '/images/solid_shirts_stack.png',
    description: 'Fresh arrival 100% combed cotton folded shirt stacks directly from Brand Adda Nashik store shelves.'
  },
  {
    id: 'g2',
    title: 'Pastel Gingham & Plaid Check Collection',
    category: 'Flatlay Stacks',
    tag: 'FLATLAY SHOT',
    image: '/images/pastel_plaid_flatlay.png',
    description: 'Yarn-dyed breathable summer gingham check shirts lined up on boutique oak wood.'
  },
  {
    id: 'g3',
    title: 'USPA Typographic Printed Graphic Polos',
    category: 'Flatlay Stacks',
    tag: 'STREETWEAR DROP',
    image: '/images/graphic_polo_flatlay.png',
    description: 'Custom typography urban polo collection displayed with leather accessories.'
  },
  {
    id: 'g4',
    title: 'Vibrant Multicolored Madras Plaid Shirts',
    category: 'Store Displays',
    tag: 'COLORWAYS',
    image: '/images/madras_plaid_shirts.png',
    description: 'Bright festival madras plaid cotton shirts showcasing vibrant color contrast.'
  },
  {
    id: 'g5',
    title: 'Baggy Wide-Leg Denim & Flannel Fit',
    category: 'Street Looks',
    tag: 'LOOKBOOK FIT',
    image: '/images/baggy_jeans_flannel.png',
    description: 'Real customer street fit featuring acid wash wide-leg denim paired with layered flannel.'
  }
];

export const NashikStoreShowcase = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const filteredPhotos = activeFilter === 'All'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(p => p.category === activeFilter);

  return (
    <section className="relative py-12 sm:py-16 overflow-hidden bg-gradient-to-b from-gray-900 via-black to-gray-950 rounded-[3rem] border border-white/10 shadow-2xl text-white my-8 px-4 sm:px-8">
      
      {/* Background Animated Ambient Lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none animate-pulse"></div>

      <div className="max-w-[1650px] mx-auto space-y-8 relative z-10">
        
        {/* Gallery Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-rose-500/20 to-purple-500/20 text-rose-300 text-xs font-black uppercase tracking-widest border border-rose-500/30">
              <Camera className="w-3.5 h-3.5 text-rose-400" /> @BRAND.ADDA_NASHIK STORE PHOTO GALLERY
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-white flex items-center gap-3">
              Brand Adda Nashik Real Store Gallery
              <Sparkles className="w-6 h-6 text-cyan-400 animate-spin" />
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-medium max-w-2xl">
              Immerse yourself in authentic store photography, raw flatlay displays, and customer lookbook shots directly from our Nashik flagship boutique.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl">
            {['All', 'Store Displays', 'Flatlay Stacks', 'Street Looks'].map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25 scale-105'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Crazy 3D Image Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          <AnimatePresence>
            {filteredPhotos.map((photo, idx) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -10, rotateZ: idx % 2 === 0 ? 1.5 : -1.5 }}
                onClick={() => setSelectedPhotoIndex(idx)}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-gray-900 border border-white/15 cursor-pointer shadow-xl transition-all duration-500"
              >
                {/* Image */}
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-115"
                />

                {/* Glass Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top Tag Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase bg-black/70 backdrop-blur-md text-cyan-300 border border-cyan-500/30">
                    {photo.tag}
                  </span>
                </div>

                {/* Zoom Icon on Hover */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>

                {/* Bottom Gallery Info */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-10 space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> NASHIK STORE
                  </span>
                  <h3 className="font-display text-sm font-black text-white leading-tight line-clamp-2">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-gray-300 font-medium line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {photo.description}
                  </p>
                </div>

                {/* Neon Glow Border Effect */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-purple-500/50 transition-colors pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-gray-900 rounded-3xl border border-white/20 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-scaleUp"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/70 text-white hover:bg-white hover:text-black transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Controls */}
              <button
                onClick={() => setSelectedPhotoIndex((prev) => (prev > 0 ? prev - 1 : filteredPhotos.length - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/70 text-white hover:bg-white hover:text-black transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setSelectedPhotoIndex((prev) => (prev < filteredPhotos.length - 1 ? prev + 1 : 0))}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/70 text-white hover:bg-white hover:text-black transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Lightbox Image */}
              <div className="md:w-3/5 aspect-[3/4] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={filteredPhotos[selectedPhotoIndex].image}
                  alt={filteredPhotos[selectedPhotoIndex].title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Lightbox Sidebar Info */}
              <div className="md:w-2/5 p-8 flex flex-col justify-between space-y-6 bg-gradient-to-b from-gray-900 to-black text-white">
                <div className="space-y-4">
                  <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {filteredPhotos[selectedPhotoIndex].tag}
                  </span>
                  <h3 className="text-2xl font-black text-white leading-snug">
                    {filteredPhotos[selectedPhotoIndex].title}
                  </h3>
                  <p className="text-xs text-gray-300 font-medium leading-relaxed">
                    {filteredPhotos[selectedPhotoIndex].description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-400 font-bold">
                    <span>LOCATION</span>
                    <span className="text-white">Brand Adda Nashik Flagship</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-400 font-bold">
                    <span>INSTAGRAM</span>
                    <span className="text-purple-400">@brand.adda_nashik</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
