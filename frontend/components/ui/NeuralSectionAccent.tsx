'use client';

import React from 'react';

interface NeuralSectionAccentProps {
  layerTag?: string;
  alignment?: 'left' | 'right' | 'center';
  className?: string;
}

export default function NeuralSectionAccent({
  layerTag = 'LAYER 01 // SYNAPTIC PIPELINE',
  alignment = 'left',
  className = '',
}: NeuralSectionAccentProps) {
  const isRight = alignment === 'right';
  const isCenter = alignment === 'center';

  return (
    <div
      className={`w-full flex items-center gap-3 select-none pointer-events-none mb-4 ${
        isCenter ? 'justify-center' : isRight ? 'justify-end' : 'justify-start'
      } ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2">
        <svg
          width="180"
          height="24"
          viewBox="0 0 180 24"
          fill="none"
          className="shrink-0 overflow-visible"
        >
          <path
            d="M 2 12 L 40 12 L 52 4 L 115 4 L 127 18 L 178 18"
            stroke="#D4A843"
            strokeWidth="1.2"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M 40 12 L 75 12 L 85 20 L 140 20"
            stroke="#F0C060"
            strokeWidth="0.8"
            strokeOpacity="0.3"
            strokeDasharray="3 3"
          />

          <circle cx="2" cy="12" r="2.5" fill="#D4A843" />
          <circle cx="40" cy="12" r="2.5" fill="#F0C060" />
          <circle cx="52" cy="4" r="2" fill="#D4A843" />
          <circle cx="115" cy="4" r="3" fill="#FFF3C4" />
          <circle cx="127" cy="18" r="2.5" fill="#F0C060" />
          <circle cx="178" cy="18" r="3" fill="#D4A843" />

          <circle cx="115" cy="4" r="6" fill="#F0C060" fillOpacity="0.35" className="animate-ping" />
        </svg>

        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#D4A843] font-semibold px-2 py-0.5 rounded border border-[#D4A843]/30 bg-[#242219]/60 shrink-0">
          {layerTag}
        </span>
      </div>
    </div>
  );
}