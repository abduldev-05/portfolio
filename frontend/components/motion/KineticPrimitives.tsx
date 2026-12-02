'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useInView,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';
import gsap from 'gsap';

export const MOTION_EASE = [0.16, 1, 0.3, 1] as const;
export const MOTION_DURATION = 0.4;
export const MOTION_STAGGER = 0.05;
export const MOTION_VIEWPORT = { once: true, amount: 'some' as const };
export const SCROLL_SPRING = { stiffness: 240, damping: 30, mass: 0.8 };
const GLYPHS = '01/X#-_';

export function ScrollProgressBar({ className = '' }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 inset-x-0 z-[70] h-[2px] pointer-events-none bg-transparent ${className}`}
    >
      <motion.div
        className="h-full w-full origin-left will-change-transform"
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothProgress,
          background: 'linear-gradient(90deg, #D4A843, #F0C060)',
        }}
      />
    </div>
  );
}

export interface MaskRiseProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  trigger?: 'mount' | 'inView';
  className?: string;
}

export function MaskRise({
  children,
  delay = 0,
  duration = MOTION_DURATION,
  trigger = 'inView',
  className = '',
}: MaskRiseProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const clampedDelay = Math.min(delay, 0.15);

  if (trigger === 'mount') {
    return (
      <span className={`block ${className}`}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration, delay: clampedDelay, ease: MOTION_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: 18, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration, delay: clampedDelay, ease: MOTION_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'p' | 'div';
}

export function ScrambleText({
  text,
  className = '',
  as: Component = 'span',
}: ScrambleTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, MOTION_VIEWPORT);
  const prefersReduced = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const rafRef = useRef<number | null>(null);
  const hasPlayedInitial = useRef(false);

  const runScramble = useCallback(() => {
    if (prefersReduced) {
      setDisplayText(text);
      return;
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const length = text.length;
    const durationMs = MOTION_DURATION * 1000;
    let startTs: number | null = null;

    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;
      const progress = Math.min(1, elapsed / durationMs);
      const lockedCount = Math.floor(progress * length);

      let next = '';
      for (let i = 0; i < length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '\u00A0') {
          next += ch;
        } else if (i < lockedCount) {
          next += ch;
        } else {
          const glyphIndex = Math.floor((elapsed * 0.08 + i * 3) % GLYPHS.length);
          next += GLYPHS[glyphIndex];
        }
      }

      setDisplayText(next);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(text);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text, prefersReduced]);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    if (isInView && !hasPlayedInitial.current) {
      hasPlayedInitial.current = true;
      runScramble();
    }
  }, [isInView, runScramble]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      runScramble();
    }
  };

  return (
    <Component
      aria-label={text}
      onMouseEnter={handlePointerEnter}
      className={className}
    >
      <span ref={containerRef} aria-hidden="true">
        {displayText}
      </span>
    </Component>
  );
}

export interface FlipLinkTextProps {
  text: string;
  className?: string;
  active?: boolean;
}

export function FlipLinkText({
  text,
  className = '',
  active = false,
}: FlipLinkTextProps) {
  return (
    <span
      aria-label={text}
      className={`group/flip relative overflow-hidden inline-flex flex-col h-[1.25em] leading-[1.25em] align-middle ${className}`}
    >
      <span
        aria-hidden="true"
        className={`block transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover/flip:-translate-y-full [@media(hover:hover)]:group-hover:-translate-y-full ${
          active ? 'text-[#F0C060]' : ''
        }`}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="block text-[#F0C060] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover/flip:-translate-y-full [@media(hover:hover)]:group-hover:-translate-y-full"
      >
        {text}
      </span>
    </span>
  );
}

export interface SpotlightSurfaceProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightSurfaceProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const spotOverlayRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    const el = surfaceRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    if (spotOverlayRef.current) {
      spotOverlayRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    if (spotOverlayRef.current) {
      spotOverlayRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={surfaceRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        ref={spotOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0"
        style={{
          background:
            'radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(240, 192, 96, 0.22), transparent 70%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export interface MagneticActionProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticAction({
  children,
  className = '',
  strength = 6,
}: MagneticActionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !wrapperRef.current) return;
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) {
      enabledRef.current = false;
      return;
    }

    enabledRef.current = true;
    quickX.current = gsap.quickTo(wrapperRef.current, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });
    quickY.current = gsap.quickTo(wrapperRef.current, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });

    return () => {
      enabledRef.current = false;
      quickX.current = null;
      quickY.current = null;
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabledRef.current || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    const clampedX = Math.max(-strength, Math.min(strength, relX * strength * 2));
    const clampedY = Math.max(-strength, Math.min(strength, relY * strength * 2));
    quickX.current?.(clampedX);
    quickY.current?.(clampedY);
  };

  const handleMouseLeave = () => {
    if (!enabledRef.current) return;
    quickX.current?.(0);
    quickY.current?.(0);
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex will-change-transform transition-transform duration-75 active:scale-[0.97] ${className}`}
    >
      {children}
    </div>
  );
}

function ScrubWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ opacity }}
      className="inline-block mr-[0.26em] will-change-opacity"
    >
      {word}
    </motion.span>
  );
}

export interface ScrubTextRevealProps {
  text: string;
  className?: string;
}

export function ScrubTextReveal({ text, className = '' }: ScrubTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  if (prefersReduced) {
    return (
      <p ref={containerRef} aria-label={text} className={`relative ${className}`}>
        {text}
      </p>
    );
  }

  return (
    <p ref={containerRef} aria-label={text} className={`relative ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.35 / words.length);
        return (
          <ScrubWord
            key={`${idx}-${word}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}

export interface MarkerHighlightProps {
  children: React.ReactNode;
  className?: string;
}

export function MarkerHighlight({
  children,
  className = '',
}: MarkerHighlightProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`relative inline-block px-1 -mx-0.5 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
        className="absolute inset-0 origin-left bg-[#D4A843]/22 border-b border-[#D4A843]/60 rounded-[2px] pointer-events-none"
      />
      <span className="relative z-10 text-[#F0ECD8]">{children}</span>
    </span>
  );
}

export interface CountUpMetricProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function CountUpMetric({
  target,
  suffix = '',
  duration = MOTION_DURATION * 1000,
  className = '',
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, MOTION_VIEWPORT);
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    let startTs: number | null = null;
    let rafId = 0;

    const tick = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;
      const raw = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - raw, 3);
      setValue(Math.round(eased * target));
      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums-strict ${className}`}>
      {value}
      {suffix}
    </span>
  );
}

export interface TypewriterTelemetryProps {
  text: string;
  className?: string;
}

export function TypewriterTelemetry({
  text,
  className = '',
}: TypewriterTelemetryProps) {
  const prefersReduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    prefersReduced ? text.length : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      setVisibleCount(text.length);
      return;
    }

    setVisibleCount(0);
    let current = 0;
    const intervalMs = Math.max(
      10,
      Math.min(24, Math.floor((MOTION_DURATION * 1000) / Math.max(1, text.length)))
    );
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= text.length) {
        window.clearInterval(timer);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [text, prefersReduced]);

  return (
    <div
      aria-label={text}
      className={`min-h-[24px] font-mono text-xs text-[#F0C060] flex items-center gap-1 ${className}`}
    >
      <span aria-hidden="true" className="truncate">
        {text.slice(0, visibleCount)}
      </span>
      <span
        aria-hidden="true"
        className="inline-block w-[7px] h-[14px] bg-[#D4A843] shrink-0 animate-pulse"
      />
    </div>
  );
}

export interface OutlineFillDisplayProps {
  text: string;
  className?: string;
}

export function OutlineFillDisplay({
  text,
  className = '',
}: OutlineFillDisplayProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span
      aria-label={text}
      className={`group/outline relative inline-block font-serif font-normal leading-[0.98] tracking-[-0.03em] text-[clamp(2.4rem,7vw,6.2rem)] select-none ${className}`}
    >
      <span
        aria-hidden="true"
        className="block text-transparent"
        style={{ WebkitTextStroke: '1px rgba(240, 236, 216, 0.35)' }}
      >
        {text}
      </span>

      <motion.span
        aria-hidden="true"
        initial={
          prefersReduced
            ? { clipPath: 'inset(0 0% 0 0)' }
            : { clipPath: 'inset(0 100% 0 0)' }
        }
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
        className="absolute inset-0 block bg-gradient-to-r from-[#F0ECD8] via-[#F0C060] to-[#D4A843] bg-clip-text text-transparent transition-[filter,transform] duration-300 [@media(hover:hover)]:group-hover/outline:brightness-110"
      >
        {text}
      </motion.span>
    </span>
  );
}
