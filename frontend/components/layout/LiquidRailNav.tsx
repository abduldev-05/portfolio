'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SCROLL_SPRING } from '@/components/motion/KineticPrimitives';

interface RailSection {
  id: string;
  label: string;
  fallbackId?: string;
}

const RAIL_SECTIONS: RailSection[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'process', label: 'Process', fallbackId: 'experience' },
  { id: 'contact', label: 'Contact' },
];

export default function LiquidRailNav() {
  const [activeId, setActiveId] = useState<string>('hero');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const observedElements: Array<{ el: HTMLElement; sectionId: string }> = [];

    for (const item of RAIL_SECTIONS) {
      const el =
        document.getElementById(item.id) ||
        (item.fallbackId ? document.getElementById(item.fallbackId) : null);
      if (el) {
        observedElements.push({ el, sectionId: item.id });
      }
    }

    if (observedElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestRatio = 0;
        let bestId: string | null = null;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            const match = observedElements.find((item) => item.el === entry.target);
            if (match) {
              bestId = match.sectionId;
            }
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const item of observedElements) {
      observer.observe(item.el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((item: RailSection) => {
    if (item.id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el =
      document.getElementById(item.id) ||
      (item.fallbackId ? document.getElementById(item.fallbackId) : null);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <nav
      aria-label="Section rail navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3 p-2 rounded-full bg-[#18160F]/85 backdrop-blur-md border border-[#D4A843]/25 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
    >
      {RAIL_SECTIONS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'location' : undefined}
            onClick={() => scrollToSection(item)}
            className="group relative w-6 h-6 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            {isActive && (
              <motion.span
                layoutId="liquid-rail-drop"
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: 'spring', ...SCROLL_SPRING }
                }
                aria-hidden="true"
                className="absolute inset-0.5 rounded-full bg-[#D4A843]/25 border border-[#D4A843] shadow-[0_0_12px_rgba(212,168,67,0.55)]"
              />
            )}
            <span
              aria-hidden="true"
              className={`relative z-10 rounded-full transition-transform duration-200 ${
                isActive
                  ? 'w-2 h-2 bg-[#F0C060] scale-110'
                  : 'w-1.5 h-1.5 bg-[#B5AFA0]/55 group-hover:bg-[#F0ECD8] group-hover:scale-125'
              }`}
            />
            <span
              role="tooltip"
              className="pointer-events-none absolute right-9 px-2.5 py-1 rounded-md bg-[#18160F]/95 border border-[#D4A843]/35 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F0ECD8] whitespace-nowrap opacity-0 translate-x-1 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 shadow-lg"
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
