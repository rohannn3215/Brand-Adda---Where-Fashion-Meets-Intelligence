import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, X, TrendingUp, Sparkles, ArrowRight, Tag, Shirt, Clock, 
  Layers, Compass, Flame, CheckCircle, Zap
} from 'lucide-react';

/**
 * Intelligent NLP & Semantic Search Engine for Brand Adda
 * 
 * Features:
 * 1. Real-time dynamic search suggestions related to what the user is typing (not static).
 * 2. True NLP Intent & Concept Understanding:
 *    - Occasions: "wedding", "marriage", "festive", "office", "party", "summer vacation"
 *    - Fits & Cuts: "baggy", "loose", "oversized", "tailored", "parachute"
 *    - Fabrics & Textures: "linen", "silk", "heavyweight", "flannel", "14oz denim", "chikankari"
 *    - Colors & Moods: "dark/noir", "light/earthy", "royal"
 * 3. Typo-tolerant fuzzy matching (Levenshtein distance)
 * 4. Semantic score ranking with visual NLP intent badge
 */

// NLP Stopwords to filter out
const STOP_WORDS = new Set([
  'i', 'me', 'my', 'we', 'want', 'need', 'looking', 'for', 'a', 'an', 'the', 
  'some', 'something', 'to', 'wear', 'in', 'on', 'with', 'and', 'or', 'of', 
  'best', 'good', 'nice', 'show', 'find', 'give', 'any', 'style', 'clothes'
]);

// Comprehensive NLP Semantic Knowledge Graph
const NLP_KNOWLEDGE_BASE = {
  occasions: [
    {
      keywords: ['wedding', 'marriage', 'festive', 'traditional', 'diwali', 'puja', 'sangeet', 'reception', 'eid', 'cultural', 'ethnic', 'haldi', 'kurta', 'kurtas'],
      category: 'Ethnic Wear',
      intentLabel: 'Traditional Festive & Wedding Wear',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30'
    },
    {
      keywords: ['office', 'corporate', 'formal', 'interview', 'work', 'meeting', 'presentation', 'business', 'trousers', 'suit', 'executive'],
      category: 'Formal Pants',
      intentLabel: 'Executive & Corporate Formalwear',
      badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30'
    },
    {
      keywords: ['summer', 'resort', 'vacation', 'beach', 'holiday', 'brunch', 'breathable', 'hot', 'flax', 'linen'],
      category: 'Shirts',
      intentLabel: 'Resort & Breathable Summer Wear',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
    },
    {
      keywords: ['winter', 'cold', 'warm', 'flannel', 'plaid', 'layering', 'heavy', 'grunge', 'road trip'],
      category: 'Shirts',
      intentLabel: 'Layered Flannel & Winter Essentials',
      badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/30'
    },
    {
      keywords: ['skate', 'skater', 'streetwear', 'baggy', 'grunge', 'college', 'hanging out', 'casual', 'denim', 'jeans'],
      category: 'Jeans',
      intentLabel: 'Streetwear & Baggy Skate Denim',
      badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30'
    },
    {
      keywords: ['tactical', 'cargo', 'techwear', 'parachute', 'pockets', 'multi pocket', 'trekking', 'dance', 'outdoor', 'gorpcore'],
      category: 'Cargo Pants',
      intentLabel: 'Tactical Utility & Parachute Cargos',
      badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
    },
    {
      keywords: ['oversized', 'graphic', 'anime', 'acid wash', 'cyber', 'tee', 'tshirt', 'box', 'drop shoulder', 'comfort'],
      category: 'T-Shirts',
      intentLabel: 'Heavyweight Streetwear Graphic Tees',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30'
    }
  ],
  fits: {
    'baggy': ['Jeans', 'Cargo Pants', 'T-Shirts'],
    'loose': ['Jeans', 'Cargo Pants', 'T-Shirts', 'Shirts'],
    'oversized': ['T-Shirts', 'Shirts'],
    'wide': ['Jeans', 'Cargo Pants'],
    'tailored': ['Formal Pants', 'Shirts'],
    'pleated': ['Formal Pants'],
    'slim': ['Formal Pants', 'Shirts']
  },
  colors: {
    'black': ['Obsidian Black', 'Stealth Black', 'Pitch Black', 'Jet Black'],
    'dark': ['Obsidian Black', 'Charcoal Heather', 'Vintage Charcoal', 'Midnight Navy'],
    'charcoal': ['Vintage Charcoal', 'Charcoal Heather', 'Shadow Charcoal'],
    'white': ['Chalk White', 'Crisp White', 'Ivory Chikankari', 'Ecru'],
    'light': ['Chalk White', 'Pastel Mint', 'Bleach Cloud Blue', 'Warm Beige', 'Ivory Chikankari'],
    'navy': ['Royal Navy Blue', 'Midnight Navy', 'Oxford Blue'],
    'blue': ['Royal Navy Blue', 'Bleach Cloud Blue', 'Oxford Blue', 'Faded Indigo'],
    'olive': ['Earthy Olive', 'Military Olive', 'Washed Olive'],
    'green': ['Earthy Olive', 'Military Olive', 'Pastel Mint', 'Emerald Green'],
    'beige': ['Warm Beige', 'Flax Ecru', 'Oatmeal Beige', 'Desert Tan'],
    'red': ['Ruby Maroon', 'Rose Pink', 'Sunset Madras', 'Crimson Red'],
    'maroon': ['Ruby Maroon', 'Rose Pink']
  }
};

/**
 * Levenshtein distance for typo-tolerant fuzzy matching
 */
function levenshteinDistance(a, b) {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

export default function SmartSearchBar({
  products,
  onSelectProduct,
  onSearchSubmit,
  className = ""
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  /**
   * Tokenize query into meaningful search units
   */
  const queryTokens = useMemo(() => {
    return query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1 && !STOP_WORDS.has(t));
  }, [query]);

  /**
   * NLP Intent Classifier: Analyzes intent, occasion, color, and fit
   */
  const nlpAnalysis = useMemo(() => {
    const raw = query.toLowerCase().trim();
    if (!raw) return null;

    let matchedOccasion = null;
    let matchedCategory = null;
    let matchedColors = [];
    let matchedFit = null;

    // 1. Check occasion & lifestyle intents
    for (const occ of NLP_KNOWLEDGE_BASE.occasions) {
      const found = occ.keywords.some(kw => {
        if (raw.includes(kw)) return true;
        return queryTokens.some(tok => levenshteinDistance(tok, kw) <= (kw.length > 5 ? 2 : 1));
      });
      if (found) {
        matchedOccasion = occ;
        matchedCategory = occ.category;
        break;
      }
    }

    // 2. Check color intent
    for (const [colorKey, colorList] of Object.entries(NLP_KNOWLEDGE_BASE.colors)) {
      if (raw.includes(colorKey) || queryTokens.includes(colorKey)) {
        matchedColors.push(...colorList);
      }
    }

    // 3. Check fit intent
    for (const [fitKey, cats] of Object.entries(NLP_KNOWLEDGE_BASE.fits)) {
      if (raw.includes(fitKey) || queryTokens.includes(fitKey)) {
        matchedFit = fitKey;
        if (!matchedCategory && cats.length === 1) {
          matchedCategory = cats[0];
        }
        break;
      }
    }

    return {
      occasion: matchedOccasion,
      category: matchedCategory,
      colors: matchedColors,
      fit: matchedFit,
      rawQuery: raw
    };
  }, [query, queryTokens]);

  /**
   * DYNAMIC RELATED SUGGESTIONS GENERATOR:
   * Dynamically generates relevant phrase suggestions based on what the user types!
   */
  const dynamicSuggestions = useMemo(() => {
    const raw = query.toLowerCase().trim();
    
    // When input is empty, show curated trending starting points
    if (!raw) {
      return [
        { phrase: 'Chikankari silk wedding kurta', tag: 'Ethnic', icon: 'sparkle' },
        { phrase: 'Cuban collar olive linen resort shirt', tag: 'Summer', icon: 'trend' },
        { phrase: 'Vintage washed indigo baggy skate denim', tag: 'Denim', icon: 'trend' },
        { phrase: 'Italian pleated charcoal formal trousers', tag: 'Formal', icon: 'work' },
        { phrase: 'Cyberfest acid wash heavy graphic tee', tag: 'Streetwear', icon: 'trend' },
        { phrase: 'Tactical multi pocket ripstop cargos', tag: 'Utility', icon: 'trend' }
      ];
    }

    const suggestions = [];

    // If typing something related to ethnic wear / kurtas / wedding
    if (/kurt|ethni|wed|fest|chik|silk|trad|diwal|puja/.test(raw)) {
      suggestions.push(
        { phrase: 'Handcrafted lucknowi chikankari silk kurta', tag: 'Ethnic Wear', icon: 'sparkle' },
        { phrase: 'Royal navy banarasi silk festive kurta', tag: 'Wedding Edition', icon: 'sparkle' },
        { phrase: 'Traditional festive kurtas for men & boys', tag: 'Ethnic Wear', icon: 'tag' },
        { phrase: 'Mandarin collar wedding silk kurta', tag: 'Ethnic Wear', icon: 'trend' }
      );
    }

    // If typing something related to shirts / linen / resort / flannel
    if (/shir|lin|resort|plaid|flan|check|oxford|camp/.test(raw)) {
      suggestions.push(
        { phrase: 'Cuban collar olive linen resort shirt', tag: 'Shirts', icon: 'trend' },
        { phrase: 'Pastel gingham cotton check shirt', tag: 'Smart Casual', icon: 'trend' },
        { phrase: 'Monochrome shadow stripe oxford shirt', tag: 'Formal Shirt', icon: 'work' },
        { phrase: 'Vintage madras plaid flannel shirt', tag: 'Winter Layer', icon: 'trend' }
      );
    }

    // If typing something related to formal pants / trousers / office
    if (/form|pant|trouser|pleat|gurkha|offic|work|corp|suit/.test(raw)) {
      suggestions.push(
        { phrase: 'Italian pleated charcoal wool-blend formal trousers', tag: 'Formal Pants', icon: 'work' },
        { phrase: 'Tailored slim-fit gurkha beige formal pants', tag: 'Old Money', icon: 'work' },
        { phrase: 'Office corporate trousers with side adjusters', tag: 'Formal Pants', icon: 'trend' }
      );
    }

    // If typing something related to jeans / denim / baggy / skate
    if (/jean|denim|bagg|skat|wide|wash|carpenter|indig/.test(raw)) {
      suggestions.push(
        { phrase: '14oz vintage washed indigo baggy skate denim', tag: 'Jeans', icon: 'trend' },
        { phrase: 'Light wash relaxed wide-leg 90s denim', tag: 'Summer Denim', icon: 'trend' },
        { phrase: 'Obsidian raw hem carpenter baggy denim', tag: 'Workwear', icon: 'trend' }
      );
    }

    // If typing something related to cargo / tactical / utility
    if (/carg|tact|util|ripstop|para|pocket/.test(raw)) {
      suggestions.push(
        { phrase: 'Tactical multi-pocket ripstop cargo pants', tag: 'Techwear', icon: 'trend' },
        { phrase: 'Heavyweight twill parachute utility cargos', tag: 'Parachute', icon: 'trend' },
        { phrase: 'Bungee ankle modular streetwear cargos', tag: 'Cargos', icon: 'trend' }
      );
    }

    // If typing something related to tees / tshirts / oversized / acid wash
    if (/tee|tshirt|over|acid|graph|heavy|street|cyber/.test(raw)) {
      suggestions.push(
        { phrase: 'Cyberfest noir drop-shoulder graphic tee', tag: 'T-Shirts', icon: 'trend' },
        { phrase: 'Rebel soul charcoal acid-wash heavy tee', tag: 'Acid Wash', icon: 'trend' },
        { phrase: 'Urban paradox studio minimalist white tee', tag: 'Core Essential', icon: 'trend' }
      );
    }

    // Generic dynamically mapped completions from product titles matching characters
    const titleMatches = (products || [])
      .filter(p => p.name.toLowerCase().includes(raw) || (p.tags && p.tags.some(t => t.includes(raw))))
      .slice(0, 3)
      .map(p => ({
        phrase: p.name,
        tag: p.category,
        icon: 'trend'
      }));

    titleMatches.forEach(tm => {
      if (!suggestions.some(s => s.phrase.toLowerCase() === tm.phrase.toLowerCase())) {
        suggestions.push(tm);
      }
    });

    // Fallback if no specific category triggered
    if (suggestions.length === 0) {
      suggestions.push(
        { phrase: `${raw} in All Styles`, tag: 'Quick Search', icon: 'search' },
        { phrase: `${raw} oversized fit`, tag: 'Fit Search', icon: 'trend' },
        { phrase: `${raw} streetwear collection`, tag: 'Explore', icon: 'sparkle' }
      );
    }

    return suggestions.slice(0, 5);
  }, [query, products]);

  /**
   * SEMANTIC NLP SCORER:
   * Scores and ranks products based on natural language intent rather than strict exact matching
   */
  const scoredProducts = useMemo(() => {
    if (!query.trim()) return [];

    const raw = query.toLowerCase().trim();

    const scored = (products || []).map(product => {
      let score = 0;
      const name = (product.name || '').toLowerCase();
      const desc = (product.description || '').toLowerCase();
      const cat = (product.category || '').toLowerCase();
      const fit = (product.fit || '').toLowerCase();
      const tags = (product.tags || []).map(t => t.toLowerCase());
      const occasion = (product.occasion || '').toLowerCase();
      const fabric = (product.fabric || '').toLowerCase();

      // 1. Exact string matches
      if (name.includes(raw)) score += 50;
      if (tags.some(t => t.includes(raw))) score += 35;
      if (desc.includes(raw)) score += 20;
      if (cat.includes(raw)) score += 30;

      // 2. Token-level matches
      queryTokens.forEach(tok => {
        if (name.includes(tok)) score += 25;
        if (tags.some(t => t.includes(tok))) score += 20;
        if (cat.includes(tok)) score += 15;
        if (fit.includes(tok)) score += 15;
        if (desc.includes(tok)) score += 10;
        if (fabric.includes(tok)) score += 12;

        // Typo tolerance fuzzy check on tokens
        tags.forEach(t => {
          if (levenshteinDistance(tok, t) <= 1) score += 15;
        });
      });

      // 3. NLP Intent Category Boost
      if (nlpAnalysis?.category && product.category === nlpAnalysis.category) {
        score += 45;
      }

      // 4. NLP Occasion / Lifestyle Match Boost
      if (nlpAnalysis?.occasion && nlpAnalysis.occasion.category === product.category) {
        score += 35;
      }
      if (nlpAnalysis?.occasion && occasion.toLowerCase().includes(nlpAnalysis.occasion.category.toLowerCase())) {
        score += 25;
      }

      // 5. NLP Color Match
      if (nlpAnalysis?.colors && nlpAnalysis.colors.length > 0) {
        const hasColor = (product.colors || []).some(c => 
          nlpAnalysis.colors.some(nc => c.name.toLowerCase().includes(nc.toLowerCase()))
        );
        if (hasColor) score += 25;
      }

      // 6. NLP Fit Match
      if (nlpAnalysis?.fit && fit.includes(nlpAnalysis.fit)) {
        score += 20;
      }

      return { product, score };
    });

    // Filter products that have at least some relevance and sort descending
    return scored
      .filter(item => item.score > 15)
      .sort((a, b) => b.score - a.score)
      .map(item => item.product);
  }, [query, queryTokens, nlpAnalysis, products]);

  const handleSubmit = (searchVal) => {
    const val = searchVal || query;
    if (val.trim()) {
      onSearchSubmit(val.trim());
      setIsOpen(false);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      
      {/* Modern Search Input Container */}
      <div className="relative flex items-center">
        <Search className="w-4 h-4 text-purple-400 absolute left-4 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSubmit();
            }
          }}
          placeholder="Search styles, fabrics, occasions (e.g. wedding kurta, linen shirt, baggy cargo)..."
          className="w-full bg-white/[0.06] hover:bg-white/[0.1] focus:bg-[#0E1017] border border-white/15 focus:border-purple-500/80 rounded-full pl-11 pr-10 py-2.5 text-xs text-white placeholder-gray-400 focus:outline-none transition-all duration-200 shadow-inner backdrop-blur-md"
        />

        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Autocomplete & NLP Semantic Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2.5 bg-[#0B0D14]/95 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] z-50 overflow-hidden animate-fadeIn divide-y divide-white/10">
          
          {/* Top Banner: NLP Semantic Intent Detection Indicator */}
          {nlpAnalysis?.occasion && (
            <div className="px-5 py-2.5 bg-gradient-to-r from-purple-950/60 via-purple-900/40 to-black/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
                <span className="text-[11px] font-black text-purple-200 uppercase tracking-wider">
                  NLP Intent Recognized:
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border ${nlpAnalysis.occasion.badgeColor}`}>
                  {nlpAnalysis.occasion.intentLabel}
                </span>
              </div>
              <span className="text-[10px] text-gray-400 font-bold hidden sm:inline">Semantic Filter Active</span>
            </div>
          )}

          {/* Section 1: Real-Time Dynamic Search Query Suggestions (Related to Typing) */}
          <div className="p-3.5 space-y-2">
            <div className="flex items-center justify-between px-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <TrendingUp className="w-3 h-3 text-purple-400" />
                <span>{query ? 'Related Suggestions' : 'Trending Collections'}</span>
              </span>
              <span className="text-[9px] text-purple-400 font-bold">Press Enter ↵</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {dynamicSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSubmit(item.phrase)}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-purple-600/30 border border-white/10 hover:border-purple-500/40 text-xs font-semibold text-gray-200 hover:text-white transition-all flex items-center gap-2 cursor-pointer group hover:scale-[1.02]"
                >
                  <Search className="w-3 h-3 text-gray-500 group-hover:text-purple-300" />
                  <span>{item.phrase}</span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-white/10 text-gray-400 group-hover:text-purple-200">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Real-Time Scored Product Previews (with NLP ranking) */}
          {scoredProducts.length > 0 && (
            <div className="p-3.5 space-y-2.5">
              <div className="flex items-center justify-between px-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Shirt className="w-3 h-3 text-purple-400" />
                  <span>Matching Styles ({scoredProducts.length})</span>
                </span>
                <button
                  onClick={() => handleSubmit(query)}
                  className="text-[10px] text-purple-300 hover:text-white font-black flex items-center gap-1 cursor-pointer"
                >
                  <span>View All Results</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                {scoredProducts.slice(0, 5).map(product => (
                  <div
                    key={product.id || product._id}
                    onClick={() => {
                      onSelectProduct(product);
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-white/[0.07] border border-transparent hover:border-white/10 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-14 rounded-xl overflow-hidden bg-black/50 border border-white/10 flex-shrink-0">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-black uppercase px-2 py-0.2 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            {product.category}
                          </span>
                          <span className="text-[10px] text-gray-400 truncate hidden sm:inline">
                            {product.badge}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-xs text-white group-hover:text-purple-300 transition-colors truncate mt-0.5">
                          {product.name}
                        </h4>
                        <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">
                          {product.fit} • {product.occasion}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0 pl-3">
                      <span className="font-display font-black text-sm text-white block">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[10px] text-gray-500 line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* View Full Category CTA */}
              <button
                onClick={() => handleSubmit(query)}
                className="w-full py-2.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 hover:text-white text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Explore all {scoredProducts.length} matches in Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Section 3: No direct match fallback */}
          {query.trim() && scoredProducts.length === 0 && (
            <div className="p-6 text-center space-y-2">
              <Compass className="w-8 h-8 text-gray-500 mx-auto" />
              <p className="text-xs font-bold text-gray-300">
                No direct keyword match for "{query}"
              </p>
              <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                Try searching for occasions like <span className="text-purple-400">"wedding kurta"</span>, <span className="text-purple-400">"office trousers"</span>, or <span className="text-purple-400">"baggy skate jeans"</span>.
              </p>
              <button
                onClick={() => handleSubmit(query)}
                className="mt-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                Search Complete Catalogue
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
