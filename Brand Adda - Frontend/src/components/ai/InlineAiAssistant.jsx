import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, ShoppingBag, Plus, RefreshCw, User } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { AI_PRESET_CHIPS, AI_OUTFIT_RESPONSES } from '../../data/aiOutfits';
import { apiClient } from '../../api/apiClient';

export const InlineAiAssistant = () => {
  const { addOutfitToCart } = useShop();

  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "m-1",
      type: "ai",
      text: "Hi! I'm your personal AI style assistant. Tell me what outfit you need for any occasion!"
    },
    {
      id: "m-2",
      type: "user",
      text: "I need a black outfit for a college party under ₹2500"
    },
    {
      id: "m-3",
      type: "ai",
      text: "Got it! Here is a perfect outfit curated from the Brand Adda catalog 🔥",
      outfit: {
        title: "Midnight Street Look",
        totalPrice: 2298,
        items: [
          { id: "nashik-uspa-polo", name: "Midnight Oversized Tee", price: 799, image: "/images/solid_shirts_stack.png" },
          { id: "nashik-baggy-denim-fit", name: "Wide-Leg Baggy Jeans", price: 1499, image: "/images/baggy_jeans_flannel.png" }
        ]
      }
    }
  ]);

  const [isThinking, setIsThinking] = useState(false);

  const handleSubmit = async (userPrompt) => {
    if (!userPrompt.trim()) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      type: "user",
      text: userPrompt
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery("");
    setIsThinking(true);

    try {
      // Real API Call to Express Gemini Backend
      const res = await apiClient.askAiStylist(userPrompt);

      setIsThinking(false);

      if (res.success && res.data) {
        const outfitData = {
          title: res.data.title || "Brand Adda Curated Fit",
          totalPrice: res.data.totalPrice || 2499,
          items: (res.data.items || []).map(item => ({
            id: item.productId,
            name: item.name,
            price: item.price,
            image: item.image || "/images/solid_shirts_stack.png"
          }))
        };

        const aiMsg = {
          id: `a-${Date.now()}`,
          type: "ai",
          text: res.data.summary || "Got it! Try It, You Will Like It! Here's your curated fit 🔥",
          outfit: outfitData
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        throw new Error(res.message || "Failed to generate outfit");
      }
    } catch (err) {
      console.warn("AI Backend Fallback:", err.message);
      setIsThinking(false);
      const lower = userPrompt.toLowerCase();
      let outfit = AI_OUTFIT_RESPONSES.casual;
      if (lower.includes("college") || lower.includes("black")) outfit = AI_OUTFIT_RESPONSES.college;

      const aiMsg = {
        id: `a-${Date.now()}`,
        type: "ai",
        text: `Got it! Try It, You Will Like It! Here's your curated fit 🔥`,
        outfit
      };
      setMessages(prev => [...prev, aiMsg]);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white/90 rounded-3xl p-5 shadow-lg shadow-black/[0.03] space-y-4 flex flex-col justify-between h-full">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-display font-extrabold text-sm text-black">✨ Ask Brand Adda</h3>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase bg-purple-100 text-purple-700">
                AI v2.5
              </span>
            </div>
            <p className="text-[11px] font-extrabold text-purple-600">Try It, You Will Like It.</p>
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[540px] pr-1 no-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-2">
            {msg.type === "user" ? (
              <div className="flex items-end justify-end gap-2">
                <div className="px-4 py-2.5 rounded-2xl rounded-br-none bg-black text-white text-xs font-medium shadow-sm max-w-[85%]">
                  {msg.text}
                </div>
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-[9px] font-bold shrink-0">
                  U
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-none bg-gray-100/90 text-gray-800 text-xs font-medium max-w-[90%]">
                  {msg.text}
                </div>

                {msg.outfit && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 rounded-2xl bg-gray-50/90 border border-gray-200/80 space-y-3"
                  >
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                      {msg.outfit.title}
                    </span>

                    <div className="flex items-center justify-between gap-1.5 py-1">
                      {msg.outfit.items.map((item, idx) => (
                        <React.Fragment key={item.id || idx}>
                          <div className="flex flex-col items-center flex-1 text-center">
                            <div className="w-full aspect-square rounded-xl overflow-hidden bg-white border border-gray-200 shadow-xs mb-1">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <span className="text-[10px] font-bold text-gray-700 line-clamp-1">{item.name}</span>
                            <span className="text-[10px] font-extrabold text-black">₹{item.price}</span>
                          </div>

                          {idx < msg.outfit.items.length - 1 && (
                            <span className="text-gray-400 font-bold text-xs px-0.5">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-gray-200/60 flex items-center justify-between">
                      <span className="font-display text-xs font-extrabold text-black">
                        Total: ₹{msg.outfit.totalPrice.toLocaleString('en-IN')}
                      </span>

                      <button
                        onClick={() => addOutfitToCart(msg.outfit.items, msg.outfit.title)}
                        className="px-3.5 py-2 rounded-xl bg-black hover:bg-gray-800 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-sm transition-all"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Add Outfit to Cart</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        ))}

        {isThinking && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-purple-50 text-purple-700 text-xs font-bold animate-pulse">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Finding perfect outfit from catalog...</span>
          </div>
        )}
      </div>

      {/* Filter Chips & Input Box */}
      <div className="space-y-2.5 pt-2 border-t border-gray-100">
        <div className="flex flex-wrap gap-1.5">
          {AI_PRESET_CHIPS.map(chip => (
            <button
              key={chip.label}
              onClick={() => handleSubmit(chip.prompt)}
              className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-gray-100 hover:bg-black hover:text-white text-gray-600 transition-all border border-gray-200"
            >
              • {chip.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(inputQuery);
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Describe the look you want..."
            className="w-full pl-4 pr-10 py-3 rounded-2xl bg-gray-100/90 border border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-400 text-xs font-medium text-black placeholder-gray-400 transition-all shadow-inner"
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isThinking}
            className="absolute right-2 p-1.5 rounded-xl bg-black text-white disabled:opacity-30 transition-opacity"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

        <p className="text-[10px] text-gray-400 text-center">
          Examples: College party outfit, Summer look...
        </p>
      </div>

    </div>
  );
};
