'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  className = '',
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const format = (v: number) => `${prefix}${decimals > 0 ? v.toFixed(decimals) : Math.round(v)}${suffix}`;
    const proxy = { v: 0 };
    el.textContent = format(0);

    const tween = gsap.to(proxy, {
      v: end,
      duration: duration / 1000,
      ease: 'power3.out',
      onUpdate: () => {
        el.textContent = format(proxy.v);
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [end, duration, prefix, suffix, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {`${prefix}${decimals > 0 ? (0).toFixed(decimals) : 0}${suffix}`}
    </span>
  );
}
