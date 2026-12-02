'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  onEnter?: () => void;
  onLeave?: () => void;
}

export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  const quickX = useRef<((val: number) => void) | null>(null);
  const quickY = useRef<((val: number) => void) | null>(null);
  const isTouchRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    isTouchRef.current = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 768px)').matches;
    if (isTouchRef.current) return;

    const el = ref.current;
    if (!el) return;
    quickX.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    quickY.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(el);
      quickX.current = null;
      quickY.current = null;
    };
  }, []);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (isTouchRef.current || e.pointerType === 'touch') return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);

      if (quickX.current && quickY.current) {
        quickX.current(dx * strength);
        quickY.current(dy * strength);
      }
    },
    [strength]
  );

  const onPointerLeave = useCallback(() => {
    if (isTouchRef.current) return;
    if (quickX.current && quickY.current) {
      quickX.current(0);
      quickY.current(0);
    }
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}

export default function Magnetic({
  children,
  strength = 0.3,
  className = '',
  onEnter,
  onLeave,
}: MagneticProps) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLDivElement>(strength);

  return (
    <div
      ref={ref}
      className={`inline-flex will-change-transform ${className}`}
      onPointerEnter={onEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        onPointerLeave();
        onLeave?.();
      }}
    >
      {children}
    </div>
  );
}
