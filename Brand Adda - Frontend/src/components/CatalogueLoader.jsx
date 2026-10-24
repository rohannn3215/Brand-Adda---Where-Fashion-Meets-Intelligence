import React, { useEffect } from 'react';

export default function CatalogueLoader({ onComplete }) {
  useEffect(() => {
    // 3.5 seconds pure circular loader as explicitly requested by user
    const timer = setTimeout(() => {
      onComplete?.();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[70] bg-[#07090E]/95 backdrop-blur-2xl flex items-center justify-center select-none animate-fadeIn">
      {/* Ambient background glow */}
      <div className="absolute w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Pure High-End Circular Spinner - ZERO TEXT */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        {/* Outer glowing track */}
        <div className="absolute inset-0 rounded-full border-4 border-white/5" />
        
        {/* Outer spinning gradient ring */}
        <div 
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 border-r-indigo-500 animate-spin shadow-[0_0_25px_rgba(168,85,247,0.4)]" 
          style={{ animationDuration: '1.1s' }} 
        />
        
        {/* Inner counter-spinning cyan ring */}
        <div 
          className="absolute inset-3 rounded-full border-3 border-transparent border-b-cyan-400 border-l-purple-400 animate-spin shadow-[0_0_20px_rgba(6,182,212,0.4)]" 
          style={{ animationDuration: '0.85s', animationDirection: 'reverse' }} 
        />
        
        {/* Center glowing focal point */}
        <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 shadow-[0_0_15px_#C084FC] animate-ping" />
        <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#FFFFFF]" />
      </div>
    </div>
  );
}
