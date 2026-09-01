import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, ShoppingBag, ArrowRight, RefreshCw, Zap } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AI_PRESET_CHIPS, AI_OUTFIT_RESPONSES } from '../../data/aiOutfits';
import { apiClient } from '../../api/apiClient';

export const AiStylistDrawer = () => {
  const {
    isAiStylistOpen,
    setIsAiStylistOpen,
    addOutfitToCart
  } = useShop();

  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "msg-welcome",
      type: "ai",
      text: "Welcome to Brand Adda AI Stylist. Tell me what event, budget, or aesthetic you're dressing for today!",
      timestamp: "Just now"
    }
  ]);
  const [isThinking, setIsThinking] = useState(false);

  const triggerAiResponse = async (userPrompt) => {
    if (!userPrompt.trim()) return;

    const userMsg = {
      id: `msg-user-${Date.now()}`,
      type: "user",
      text: userPrompt,
      timestamp: "Just now"
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery("");
    setIsThinking(true);

    try {
      // Call Express Gemini API
      const res = await apiClient.askAiStylist(userPrompt);
      setIsThinking(false);

      if (res.success && res.data) {
        const outfitData = {
          tag: res.data.tag || "CURATED LOOK",
          title: res.data.title || "Brand Adda Signature Fit",
          totalPrice: res.data.totalPrice || 2499,
          savings: res.data.savings || 500,
          reasoning: res.data.reasoning || "Curated based on style compatibility and stated budget constraints.",
          items: (res.data.items || []).map(item => ({
            id: item.productId,
            name: item.name,
            price: item.price,
            size: item.size || "M",
            image: item.image || "/images/solid_shirts_stack.png"
          }))
        };

        const aiMsg = {
          id: `msg-ai-${Date.now()}`,
          type: "ai",
          text: res.data.summary || `Got it! Here is a custom styled outfit crafted for: "${userPrompt}"`,
          outfit: outfitData,
          timestamp: "Just now"
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        throw new Error("AI Service Unavailable");
      }
    } catch (err) {
      console.warn("AI Stylist Drawer Fallback:", err.message);
      setIsThinking(false);
      const lower = userPrompt.toLowerCase();
      let responseKey = "default";
      if (lower.includes("college") || lower.includes("black")) responseKey = "college";
      else if (lower.includes("date") || lower.includes("night")) responseKey = "date";
      else if (lower.includes("office") || lower.includes("work")) responseKey = "office";

      const outfitData = AI_OUTFIT_RESPONSES[responseKey] || AI_OUTFIT_RESPONSES.default;
      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        type: "ai",
        text: `Got it! Here is a custom styled outfit crafted for your query: "${userPrompt}"`,
        outfit: outfitData,
        timestamp: "Just now"
      };
      setMessages(prev => [...prev, aiMsg]);
    }
  };

  return (
    <AnimatePresence>
      {isAiStylistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAiStylistOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-lg bg-white/85 backdrop-blur-2xl border-l border-white/80 shadow-2xl flex flex-col justify-between"
          >
            <div className="p-6 border-b border-gray-200/60 bg-gradient-to-r from-purple-500/10 via-cyan-500/5 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-black via-gray-900 to-purple-950 flex items-center justify-center shadow-lg border border-purple-500/30">
                  <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-white animate-ping" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-xl font-extrabold text-black">✨ Ask Brand Adda</h2>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-black text-white">
                      AI v2.5
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-gray-500">Your Personal AI Fashion Stylist</p>
                </div>
              </div>

              <button
                onClick={() => setIsAiStylistOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100/80 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}
                >
                  {msg.type === 'user' ? (
                    <div className="px-4 py-3 rounded-3xl rounded-tr-none bg-black text-white text-xs font-medium shadow-md max-w-[85%]">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="space-y-4 max-w-[95%]">
                      <div className="px-4 py-3 rounded-3xl rounded-tl-none bg-white/90 border border-white shadow-sm text-xs font-medium text-gray-800 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                        <span>{msg.text}</span>
                      </div>

                      {msg.outfit && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="glass-panel rounded-3xl p-5 border border-white shadow-xl bg-gradient-to-b from-white/90 to-purple-50/40 space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                                {msg.outfit.tag}
                              </span>
                              <h4 className="font-display font-extrabold text-sm text-black mt-1">
                                {msg.outfit.title}
                              </h4>
                            </div>
                          </div>

                          <div className="space-y-2.5">
                            {msg.outfit.items.map((item, idx) => (
                              <div
                                key={item.id || idx}
                                className="flex items-center justify-between p-2.5 rounded-2xl bg-white/80 border border-gray-100 shadow-sm"
                              >
                                <div className="flex items-center gap-3">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-12 h-14 object-cover rounded-xl border border-gray-200"
                                  />
                                  <div>
                                    <h5 className="text-xs font-bold text-black line-clamp-1">{item.name}</h5>
                                    <span className="text-[10px] font-semibold text-gray-500">Size: {item.size}</span>
                                  </div>
                                </div>
                                <span className="font-display text-xs font-black text-black">
                                  ₹{item.price.toLocaleString('en-IN')}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2 border-t border-gray-200/60 space-y-3">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-gray-400">Bundle Price</span>
                                <div className="font-display text-lg font-black text-black">
                                  Total: ₹{msg.outfit.totalPrice.toLocaleString('en-IN')}
                                </div>
                              </div>

                              <span className="text-[11px] font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                                Save ₹{msg.outfit.savings}
                              </span>
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => addOutfitToCart(msg.outfit.items, msg.outfit.title)}
                              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-black via-gray-900 to-purple-950 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/10 border border-purple-500/20"
                            >
                              <ShoppingBag className="w-4 h-4 text-cyan-400" />
                              <span>Add Entire Outfit to Cart</span>
                              <ArrowRight className="w-4 h-4 text-purple-400" />
                            </motion.button>
                          </div>

                          <div className="p-3 rounded-2xl bg-purple-50/50 border border-purple-100/80 text-[11px] text-gray-600 leading-relaxed flex items-start gap-2">
                            <Zap className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-purple-900">Stylist Intelligence: </span>
                              {msg.outfit.reasoning}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}

              {isThinking && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-white/80 border border-purple-200 shadow-sm"
                >
                  <RefreshCw className="w-4 h-4 text-purple-600 animate-spin" />
                  <span className="text-xs font-bold text-purple-900 animate-pulse">
                    ✨ Gemini AI Analyzing... Matching 240 GSM cuts & budget constraints...
                  </span>
                </motion.div>
              )}
            </div>

            <div className="p-6 bg-white/90 border-t border-gray-200/80 space-y-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {AI_PRESET_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => triggerAiResponse(chip.prompt)}
                    className="px-3 py-1.5 rounded-full text-[11px] font-bold bg-gray-100 hover:bg-black hover:text-white text-gray-700 transition-all border border-gray-200 whitespace-nowrap shrink-0 flex items-center gap-1"
                  >
                    <span>✨ {chip.label}</span>
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  triggerAiResponse(inputQuery);
                }}
                className="relative flex items-center"
              >
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="What are you shopping for today? (e.g. Black college fit under ₹2500)"
                  className="w-full pl-4 pr-12 py-3.5 rounded-2xl bg-gray-100/90 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black text-xs font-medium text-black placeholder-gray-400 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim() || isThinking}
                  className="absolute right-2 p-2 rounded-xl bg-black text-white disabled:opacity-30 transition-opacity"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
