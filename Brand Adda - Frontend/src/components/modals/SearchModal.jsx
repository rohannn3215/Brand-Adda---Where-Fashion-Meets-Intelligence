import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, ArrowRight, RefreshCw } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import { apiClient } from '../../api/apiClient';

export const SearchModal = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    setQuickViewProduct
  } = useShop();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState(PRODUCTS.slice(0, 4));
  const [aiInterpreted, setAiInterpreted] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults(PRODUCTS.slice(0, 4));
      setAiInterpreted(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await apiClient.aiSearch(query);
        setIsSearching(false);
        if (res.success && res.data) {
          setResults(res.data.products || []);
          setAiInterpreted(res.data.interpretedQuery || null);
        }
      } catch (err) {
        setIsSearching(false);
        const filtered = PRODUCTS.filter(p =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          className="relative w-full max-w-2xl bg-white/95 backdrop-blur-2xl rounded-3xl border border-white shadow-2xl overflow-hidden z-10 p-6 space-y-6"
        >
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-gray-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="✨ Try natural search e.g. Something comfortable under ₹1500"
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-gray-100/80 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black text-sm font-medium text-black placeholder-gray-400 transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-12 text-gray-400 hover:text-black p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="ml-3 text-xs font-bold text-gray-500 hover:text-black p-2"
            >
              Cancel
            </button>
          </div>

          {/* AI Interpreted Query Badge */}
          {aiInterpreted && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-purple-50 border border-purple-100 text-purple-900 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
              <span>
                AI Search: {aiInterpreted.occasion?.join(', ')} {aiInterpreted.style?.join(', ')} {aiInterpreted.maxPrice ? `Under ₹${aiInterpreted.maxPrice}` : ''}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider whitespace-nowrap">Popular:</span>
            {["Oversized", "Cargo", "Acid Wash", "Fleece Hoodie", "Minimal"].map(tag => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 hover:bg-black hover:text-white text-gray-600 transition-all whitespace-nowrap"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            <div className="flex items-center justify-between text-xs font-bold text-gray-400 uppercase tracking-wider">
              <span>{query ? `Results (${results.length})` : 'Trending Suggestions'}</span>
              {isSearching && <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-600" />}
            </div>

            {results.length === 0 ? (
              <div className="py-12 text-center text-gray-500 text-sm">
                No styles found matching "<span className="font-bold text-black">{query}</span>"
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map(product => (
                  <div
                    key={product.id || product._id}
                    className="flex gap-3 p-3 rounded-2xl bg-white border border-gray-100 hover:border-gray-300 shadow-sm transition-all group"
                  >
                    <img
                      src={product.image || (product.images && product.images[0])}
                      alt={product.name}
                      className="w-16 h-20 object-cover rounded-xl border border-gray-200 group-hover:scale-105 transition-transform"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-black line-clamp-1">{product.name}</h4>
                        <p className="text-[11px] font-medium text-gray-500">{product.category}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-extrabold text-black">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => {
                            setQuickViewProduct(product);
                            setIsSearchOpen(false);
                          }}
                          className="text-[11px] font-bold text-purple-600 hover:underline flex items-center gap-0.5"
                        >
                          View <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
