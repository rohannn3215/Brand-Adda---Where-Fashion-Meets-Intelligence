import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Send, ArrowLeft, ShoppingBag, Check, RefreshCw, 
  Tag, ShieldCheck, Flame, Compass, Star, ChevronRight, Zap, Info,
  AlertTriangle, Camera, Eye, Shirt, Scissors, PackageX
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { generateSmartRecommendation, checkUnsupportedGarment } from '../utils/aiStylistEngine';

/**
 * Helper to render message text with bold highlights and clean line breaks
 */
function FormattedMessage({ text }) {
  if (!text) return null;

  // Split into lines
  const lines = text.split('\n');

  return (
    <div className="space-y-2 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={lineIdx} className="h-1.5" />;

        // Check if line is a bullet
        const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');
        const cleanLine = isBullet ? line.trim().replace(/^[•\-]\s*/, '') : line;

        // Parse bold segments **bold**
        const parts = cleanLine.split(/(\*\*.*?\*\*)/g);

        const content = parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="text-white font-bold bg-white/[0.06] px-1 py-0.5 rounded">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        });

        if (isBullet) {
          return (
            <div key={lineIdx} className="flex items-start gap-2 pl-1 text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
              <span>{content}</span>
            </div>
          );
        }

        return <p key={lineIdx} className="text-gray-200">{content}</p>;
      })}
    </div>
  );
}

export default function AIFashionStudio({ 
  onBack, 
  onAddToCart, 
  onQuickView, 
  onTryOn,
  cartCount = 0,
  initialQuery = "",
  catalogueProducts = PRODUCTS
}) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Yo! I'm **Aria**, your AI Fashion Director & Stylist at Brand Adda ✨.\n\nTell me your occasion, budget, or desired vibe (e.g. *'college fest outfit under 2000 in black'* or *'do you have leather jackets?'*).\n\nI analyze our real workshop catalogue to curate exact head-to-toe drops, ensure budget compliance, and guide you on authentic Indian streetwear fits.",
      timestamp: new Date()
    }
  ]);
  const [inputQuery, setInputQuery] = useState(initialQuery);
  const [isLoading, setIsLoading] = useState(false);
  const [activeOutfit, setActiveOutfit] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [activeCriteria, setActiveCriteria] = useState(null);
  const [outOfCatalogueAlert, setOutOfCatalogueAlert] = useState(null);
  const [suggestedPills, setSuggestedPills] = useState([
    "🎓 College fest outfit under ₹2000 in black",
    "🛹 Baggy skate denim & vintage boxy tee",
    "🌴 Linen resort shirt for date night",
    "🧥 Do you have leather jackets or shoes?",
    "📏 Sizing advice for 175cm / 72kg",
    "⚡ Cyberpunk drop under ₹2500"
  ]);
  const [addedLookNotice, setAddedLookNotice] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Initial prompt trigger if provided or load default look
  useEffect(() => {
    const productsToUse = (catalogueProducts && catalogueProducts.length > 0) ? catalogueProducts : PRODUCTS;
    if (initialQuery && initialQuery.trim()) {
      executeRecommendation(initialQuery.trim(), productsToUse);
    } else {
      // Load initial festival look so canvas is alive on open
      const initialDrop = generateSmartRecommendation("college fest outfit under 2000 in black", productsToUse);
      if (initialDrop && initialDrop.outfit) {
        setActiveOutfit(initialDrop.outfit);
        setRecommendations(initialDrop.recommendations || []);
        setActiveCriteria(initialDrop.criteria || null);
      }
    }
  }, []);

  /**
   * Core Recommendation Execution
   */
  const executeRecommendation = (queryText, productsList) => {
    const products = productsList || ((catalogueProducts && catalogueProducts.length > 0) ? catalogueProducts : PRODUCTS);
    
    // Check if query asks for out-of-catalog garment
    const unsupported = checkUnsupportedGarment(queryText);
    if (unsupported) {
      setOutOfCatalogueAlert({
        item: unsupported,
        query: queryText
      });
    } else {
      setOutOfCatalogueAlert(null);
    }

    // Run client recommendation engine
    const result = generateSmartRecommendation(queryText, products, activeOutfit);

    if (result.outfit) {
      setActiveOutfit(result.outfit);
    }
    if (result.recommendations && result.recommendations.length > 0) {
      setRecommendations(result.recommendations);
    }
    if (result.criteria) {
      setActiveCriteria(result.criteria);
    }
    if (result.suggestions && result.suggestions.length > 0) {
      setSuggestedPills(result.suggestions);
    }

    setMessages(prev => [
      ...prev,
      {
        sender: 'ai',
        text: result.reply,
        timestamp: new Date(),
        isOutOfCatalogue: result.isOutOfCatalogue,
        unsupportedItem: result.unsupportedItem,
        suggestions: result.suggestions
      }
    ]);
  };

  const handleSearch = async (queryText) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsLoading(true);

    const productsToUse = (catalogueProducts && catalogueProducts.length > 0) ? catalogueProducts : PRODUCTS;

    // Simulate smart thinking for 450ms for realistic AI conversation feel
    setTimeout(() => {
      try {
        executeRecommendation(textToSend, productsToUse);
      } catch (err) {
        console.error("AI Stylist Engine Error:", err);
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: `I've analyzed your request for "${textToSend}". Here is our signature streetwear pairing from our live catalogue:`,
            timestamp: new Date()
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    }, 450);
  };

  // Add both Top + Bottom to cart at once
  const handleAddEntireLook = () => {
    if (!activeOutfit) return;
    if (activeOutfit.top && onAddToCart) {
      onAddToCart(activeOutfit.top);
    }
    if (activeOutfit.bottom && onAddToCart) {
      onAddToCart(activeOutfit.bottom);
    }
    setAddedLookNotice(true);
    setTimeout(() => setAddedLookNotice(false), 3000);
  };

  return (
    <div className="h-screen max-h-screen bg-[#07090E] text-white flex flex-col font-sans selection:bg-purple-600 selection:text-white overflow-hidden animate-fadeIn">
      
      {/* 1. TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 bg-[#0A0D14]/95 backdrop-blur-xl border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold tracking-wide transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeft className="w-4 h-4 text-[#C084FC] group-hover:-translate-x-0.5 transition-transform" />
            <span>Storefront</span>
          </button>

          <div className="h-5 w-px bg-white/15 hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/25">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-display font-black text-sm sm:text-base tracking-tight text-white flex items-center gap-2">
                Aria AI Fashion Studio
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Stylist Engine
                </span>
              </h1>
              <p className="text-[11px] text-gray-400 hidden md:block">Real-time Streetwear Recommendation &amp; Budget Optimization</p>
            </div>
          </div>
        </div>

        {/* Right side stats & quick actions */}
        <div className="flex items-center gap-3">
          {activeCriteria?.budget && (
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium">
              <Tag className="w-3.5 h-3.5" />
              <span>Budget Cap: <strong>₹{activeCriteria.budget}</strong></span>
            </div>
          )}

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-300">
            <ShoppingBag className="w-3.5 h-3.5 text-purple-400" />
            <span>Bag: <strong className="text-white">{cartCount}</strong></span>
          </div>
        </div>
      </header>

      {/* 2. DUAL-PANE FULL WINDOW LAYOUT */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        
        {/* ========================================================================= */}
        {/* LEFT PANE: DYNAMIC OUTFIT CANVAS & RECOMMENDATIONS (60% Desktop) */}
        {/* ========================================================================= */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-white/10 custom-scrollbar">
          
          {/* OUT-OF-CATALOGUE NOTIFICATION BANNER */}
          {outOfCatalogueAlert && (
            <div className="relative rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-rose-500/10 border border-amber-500/30 p-4 sm:p-5 flex items-start gap-3.5 animate-fadeIn">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0 text-amber-400 mt-0.5">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-wider border border-amber-500/30">
                    Not Carried on Portal
                  </span>
                  <span className="text-xs font-bold text-white">
                    Requested Category: {outOfCatalogueAlert.item}
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Brand Adda is an exclusive Indian streetwear house that manufactures strictly <strong>Heavyweight Tees (240 GSM)</strong>, <strong>Resort &amp; Oxford Shirts</strong>, and <strong>14oz Baggy Skate Denim &amp; Cargos</strong>. Below is our curated in-stock drop tailored to pair best with your requested aesthetic.
                </p>
              </div>
            </div>
          )}

          {/* Active Look Hero Card */}
          {activeOutfit ? (
            <div className="relative rounded-[28px] bg-gradient-to-b from-[#131722] to-[#0D1017] border border-white/15 p-5 sm:p-7 shadow-2xl overflow-hidden">
              {/* Subtle ambient backdrop aura */}
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

              {/* Look Header & Budget Tracker */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 border border-purple-500/40 text-purple-300 text-[11px] font-bold tracking-wider uppercase">
                      Curated Head-To-Toe Look
                    </span>
                    {activeOutfit.matchScore && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        {activeOutfit.matchScore}% Match
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
                    {activeOutfit.title || "Curated Streetwear Set"}
                  </h2>
                </div>

                {/* Price & Savings Pill */}
                <div className="text-right">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      ₹{activeOutfit.totalPrice?.toLocaleString()}
                    </span>
                    {activeOutfit.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{activeOutfit.originalPrice?.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {activeOutfit.budgetUnder !== null && activeOutfit.budgetUnder !== undefined ? (
                    <p className={`text-xs font-semibold mt-0.5 ${activeOutfit.budgetUnder >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {activeOutfit.budgetUnder >= 0 
                        ? `✓ ₹${activeOutfit.budgetUnder} under your ₹${activeOutfit.budget} budget`
                        : `Flexible range (+₹${Math.abs(activeOutfit.budgetUnder)})`}
                    </p>
                  ) : (
                    <p className="text-xs font-semibold text-purple-300 mt-0.5">
                      Save ₹{activeOutfit.savings || 1200} off retail
                    </p>
                  )}
                </div>
              </div>

              {/* 2-Garment Visual Pairing Grid */}
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5 my-6">
                
                {/* 1. TOP GARMENT */}
                {activeOutfit.top && (
                  <div className="rounded-2xl bg-black/40 border border-white/10 p-4 flex flex-col justify-between hover:border-purple-500/40 transition-all group">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-[#181B24] mb-3">
                      <img 
                        src={activeOutfit.top.image} 
                        alt={activeOutfit.top.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-purple-300 border border-white/10">
                        Top • {activeOutfit.top.category || "T-Shirt"}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/90 font-bold text-white text-xs border border-white/15">
                        ₹{activeOutfit.top.price}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-bold text-sm text-white line-clamp-1 group-hover:text-purple-300 transition-colors">
                          {activeOutfit.top.name}
                        </h4>
                        <span className="text-[10px] text-gray-400 line-through">
                          ₹{activeOutfit.top.originalPrice}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-2">
                        {activeOutfit.top.fit || activeOutfit.top.description}
                      </p>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                        <span className="text-[11px] text-gray-400 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {activeOutfit.top.rating || 4.9} ({activeOutfit.top.reviewsCount || 42})
                        </span>
                        
                        <div className="flex items-center gap-1.5">
                          {onTryOn && (
                            <button
                              onClick={() => onTryOn(activeOutfit.top)}
                              className="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-[11px] font-bold border border-purple-500/30 flex items-center gap-1 transition-all"
                              title="Try in AR Virtual Fitting Room"
                            >
                              <Camera className="w-3 h-3" />
                              <span>AR Try</span>
                            </button>
                          )}
                          <button
                            onClick={() => onAddToCart && onAddToCart(activeOutfit.top)}
                            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-purple-600 text-white text-[11px] font-bold transition-all"
                          >
                            + Bag (₹{activeOutfit.top.price})
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. BOTTOM GARMENT */}
                {activeOutfit.bottom && (
                  <div className="rounded-2xl bg-black/40 border border-white/10 p-4 flex flex-col justify-between hover:border-purple-500/40 transition-all group">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-[#181B24] mb-3">
                      <img 
                        src={activeOutfit.bottom.image} 
                        alt={activeOutfit.bottom.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-purple-300 border border-white/10">
                        Bottom • {activeOutfit.bottom.category || "Pants"}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/90 font-bold text-white text-xs border border-white/15">
                        ₹{activeOutfit.bottom.price}
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-bold text-sm text-white line-clamp-1 group-hover:text-purple-300 transition-colors">
                          {activeOutfit.bottom.name}
                        </h4>
                        <span className="text-[10px] text-gray-400 line-through">
                          ₹{activeOutfit.bottom.originalPrice}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 line-clamp-2">
                        {activeOutfit.bottom.fit || activeOutfit.bottom.description}
                      </p>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                        <span className="text-[11px] text-gray-400 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {activeOutfit.bottom.rating || 4.9} ({activeOutfit.bottom.reviewsCount || 58})
                        </span>
                        
                        <div className="flex items-center gap-1.5">
                          {onTryOn && (
                            <button
                              onClick={() => onTryOn(activeOutfit.bottom)}
                              className="px-2.5 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-[11px] font-bold border border-purple-500/30 flex items-center gap-1 transition-all"
                              title="Try in AR Virtual Fitting Room"
                            >
                              <Camera className="w-3 h-3" />
                              <span>AR Try</span>
                            </button>
                          )}
                          <button
                            onClick={() => onAddToCart && onAddToCart(activeOutfit.bottom)}
                            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-purple-600 text-white text-[11px] font-bold transition-all"
                          >
                            + Bag (₹{activeOutfit.bottom.price})
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Master CTA: Add Entire Look to Bag */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleAddEntireLook}
                  disabled={addedLookNotice}
                  className="w-full sm:flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-display font-black text-sm tracking-wide shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {addedLookNotice ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Entire Look Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add Complete Head-to-Toe Drop (₹{activeOutfit.totalPrice})</span>
                    </>
                  )}
                </button>

                <div className="text-[11px] text-gray-400 flex items-center gap-1.5 px-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Free Express Delivery &amp; 7-Day Size Exchanges</span>
                </div>
              </div>
            </div>
          ) : (
            /* Blank state */
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mx-auto text-purple-400">
                <Compass className="w-8 h-8 animate-spin-slow" />
              </div>
              <h3 className="text-xl font-bold font-display text-white">Your Curated Canvas</h3>
              <p className="text-xs text-gray-400 max-w-md mx-auto">
                Type any styling query into Aria on the right (e.g. "college fest outfit under 2000 in black") to generate matching head-to-toe recommendations.
              </p>
            </div>
          )}

          {/* Alternative Matching Pieces */}
          {recommendations.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-400" />
                    Alternative Streetwear Pieces
                  </h3>
                  <p className="text-xs text-gray-400">Complementary pieces matching your occasion and color scheme</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {recommendations.map((item, idx) => (
                  <div 
                    key={item.id || item._id || idx}
                    className="rounded-2xl bg-[#0D1017] border border-white/10 p-3 flex flex-col justify-between hover:border-purple-500/40 transition-all group"
                  >
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-[#181B24] mb-2.5">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[9px] font-bold text-gray-300">
                        {item.category}
                      </span>
                    </div>

                    <div>
                      <h5 className="font-bold text-xs text-white line-clamp-1 group-hover:text-purple-300">
                        {item.name}
                      </h5>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-black text-white">₹{item.price}</span>
                        <button
                          onClick={() => onAddToCart && onAddToCart(item)}
                          className="px-2 py-1 rounded-md bg-white/10 hover:bg-purple-600 text-white text-[10px] font-bold transition-all"
                        >
                          + Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Aria's Streetwear Styling Blueprint */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5" />
              Aria's Drip Blueprint
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-gray-300">
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="font-bold text-white block mb-1">👟 Footwear Match</span>
                Chunky skate shoes or black retro high-tops for perfect ankle stacking over 14oz wide-leg denim.
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="font-bold text-white block mb-1">⛓️ Accessories</span>
                Layer a raw silver cuban chain and a nylon cross-body sling bag.
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="font-bold text-white block mb-1">📏 Proportion Rule</span>
                Boxy drop-shoulder silhouette paired with wide parachute drape balances festival energy.
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT PANE: ARIA CHATBOT CONVERSATION (40% Desktop) */}
        {/* ========================================================================= */}
        <div className="w-full lg:w-[480px] xl:w-[520px] flex flex-col bg-[#0A0D14] border-t lg:border-t-0 border-white/10 min-h-0 h-full">
          
          {/* Chat Header */}
          <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-black/20">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xs font-black shadow-md">
                  A
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#0A0D14]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-white">Aria Stylist Chat</h3>
                <p className="text-[10px] text-gray-400">Ask any budget, occasion, fit, sizing, or cloth availability question</p>
              </div>
            </div>

            <button
              onClick={() => {
                setOutOfCatalogueAlert(null);
                setMessages([
                  {
                    sender: 'ai',
                    text: "Chat refreshed! What streetwear look are we engineering next?",
                    timestamp: new Date()
                  }
                ]);
              }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Reset Chat"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div 
                key={idx}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-7 h-7 rounded-full bg-purple-600/80 flex items-center justify-center flex-shrink-0 text-white text-[11px] font-black mt-1">
                    A
                  </div>
                )}

                <div 
                  className={`max-w-[85%] p-4 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-purple-600 text-white rounded-tr-none shadow-md shadow-purple-600/20 text-xs sm:text-sm'
                      : 'bg-[#121622] text-gray-200 border border-white/10 rounded-tl-none shadow-xl space-y-2.5'
                  }`}
                >
                  {/* OUT-OF-CATALOG NOTICE IN BUBBLE IF APPLICABLE */}
                  {msg.isOutOfCatalogue && msg.unsupportedItem && (
                    <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center gap-2 text-amber-300 text-xs font-bold mb-2">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0 text-amber-400" />
                      <span>{msg.unsupportedItem} is NOT in Brand Adda's portal catalogue</span>
                    </div>
                  )}

                  {/* FORMATTED CHAT TEXT */}
                  {msg.sender === 'user' ? (
                    <p className="leading-relaxed">{msg.text}</p>
                  ) : (
                    <FormattedMessage text={msg.text} />
                  )}

                  {/* QUICK SUGGESTIONS DIRECTLY UNDER AI BUBBLES */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                      {msg.suggestions.slice(0, 3).map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleSearch(sug.replace(/^[^\w\s]+/, '').trim())}
                          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-purple-600/30 border border-white/10 text-[10px] font-semibold text-purple-300 hover:text-white transition-all"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start items-center">
                <div className="w-7 h-7 rounded-full bg-purple-600/80 flex items-center justify-center text-white text-[11px] font-black">
                  A
                </div>
                <div className="px-4 py-3 rounded-2xl bg-[#121622] border border-white/10 rounded-tl-none flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-xs text-gray-400 ml-2">Aria is analyzing catalogue drops...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Preset Prompts Drawer */}
          <div className="px-4 py-2 border-t border-white/5 bg-black/30 overflow-x-auto no-scrollbar flex items-center gap-2">
            {suggestedPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSearch(pill.replace(/^[^\w\s]+/, '').trim())}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-medium text-purple-300 transition-all hover:scale-105 active:scale-95 flex-shrink-0"
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <div className="p-4 border-t border-white/10 bg-[#07090E]">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask Aria: 'college fest outfit under 2000', 'do you have jackets?'..."
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-white/[0.07] border border-white/15 rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || isLoading}
                className="w-11 h-11 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-white shadow-lg shadow-purple-600/30 transition-all hover:scale-105 active:scale-95 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
