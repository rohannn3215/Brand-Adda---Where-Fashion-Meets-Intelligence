import React, { useState, useEffect } from 'react';
import welcomeMascot from '../assets/welcome_bg.png';

export default function WelcomeLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let interval;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsFadingOut(true);
              setTimeout(() => {
                onComplete?.();
              }, 250);
            }, 150);
            return 100;
          }

          // Smooth 3.5-second cinematic progression (~35ms per step)
          const increment = Math.random() < 0.3 ? 2 : 1;
          const next = prev + increment;
          if (next >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsFadingOut(true);
              setTimeout(() => {
                onComplete?.();
              }, 250);
            }, 150);
            return 100;
          }
          return next;
        });
      }, 35);
    }, 100);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <div 
      style={{ zIndex: 99999 }}
      className={`fixed inset-0 bg-[#000000] text-white flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden transition-opacity duration-250 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* ========================================================================= */}
      {/* 1. FULLSCREEN 3D MASCOT BACKGROUND */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#000000]">
        <img 
          src={welcomeMascot} 
          alt="Brand Adda Welcome"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/welcome_bg.png';
          }}
          className="w-full h-full object-cover object-center filter brightness-100"
        />

        {/* Ambient top and bottom gradient framing */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/90 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black via-black/85 via-50% to-transparent pointer-events-none" />
      </div>

      {/* ========================================================================= */}
      {/* 2. TOP HEADER: ONLY BRAND ADDA LOGO ON LEFT TOP (NO BUTTONS, NO EXTRA TEXT) */}
      {/* ========================================================================= */}
      <header className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-md">
            BRAND
          </span>
          <span className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#C084FC] ml-1.5 drop-shadow-md">
            ADDA
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] ml-1 inline-block" />
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 3. BOTTOM SECTION: ONLY 'Entering into Brand Adda' AND THE LOADING BAR */}
      {/* ========================================================================= */}
      <div className="relative z-20 w-full max-w-md mx-auto flex flex-col items-center text-center space-y-3 pb-6 sm:pb-8">
        
        {/* Title */}
        <h2 className="font-display text-xl sm:text-2xl font-black text-white tracking-tight drop-shadow-lg">
          Entering into Brand Adda
        </h2>

        {/* Sleek Glowing Progress Bar */}
        <div className="w-full space-y-1.5">
          <div className="w-full h-2 rounded-full bg-white/15 overflow-hidden p-0.5 border border-white/20 backdrop-blur-md shadow-2xl">
            <div 
              className="h-full bg-gradient-to-r from-purple-600 via-purple-500 to-[#06B6D4] rounded-full transition-all duration-100 shadow-[0_0_15px_rgba(192,132,252,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-400 px-1">
            <span className="tracking-wider uppercase text-[11px] text-gray-400">Loading...</span>
            <span className="text-white text-xs font-black">{progress}%</span>
          </div>
        </div>

      </div>

    </div>
  );
}
