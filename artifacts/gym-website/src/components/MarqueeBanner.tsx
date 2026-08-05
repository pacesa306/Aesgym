import React from 'react';

const ITEMS = Array(8).fill(null);

export default function MarqueeBanner() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-8 bg-black/70 backdrop-blur-md border-b border-white/8 overflow-hidden flex items-center">
      <div className="flex animate-marquee whitespace-nowrap">
        {ITEMS.map((_, i) => (
          <span key={i} className="flex items-center gap-3 px-8">
            <img src="/logo-bf.png" alt="Bolivia Fitness" className="h-5 w-5 opacity-90 object-contain" />
            <span className="text-white font-heading font-black text-[11px] tracking-[0.25em] uppercase">
              Bolivia Fitness
            </span>
            <span className="relative font-heading font-black text-[11px] tracking-[0.22em] uppercase text-white animate-pulse"
              style={{ textShadow: '0 0 10px #fff, 0 0 22px #fff, 0 0 40px rgba(255,255,255,0.7)' }}>
              ONLINE
            </span>
            <span className="text-primary text-[10px] tracking-[0.2em] font-medium">
              · Suplementos Americanos ·
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
