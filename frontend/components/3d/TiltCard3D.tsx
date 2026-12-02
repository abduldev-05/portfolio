'use client';

import React, { useRef, useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';

interface TiltCard3DProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  elevationShadow?: boolean;
}

export function TiltLayer({
  children,
  z = 20,
  className = '',
}: {
  children: React.ReactNode;
  z?: number;
  className?: string;
}) {
  return (
    <div
      className={`w-full ${className}`}
      style={{
        transform: `translateZ(${z}px)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
}

const DEFAULT_MAX_TILT = 6;
const RESTING_SHADOW =
  'inset 0 1px 0 0 rgba(240, 236, 216, 0.08), 0 20px 45px -15px rgba(0, 0, 0, 0.75)';
const ELEVATED_SHADOW =
  'inset 0 1px 0 0 rgba(240, 236, 216, 0.14), 0 25px 55px -12px rgba(0, 0, 0, 0.85), 0 0 35px -6px rgba(212, 168, 67, 0.22)';

export default function TiltCard3D({
  children,
  className = '',
  maxTilt = DEFAULT_MAX_TILT,
  elevationShadow = true,
  style,
  ...props
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const quickRotX = useRef<((val: number) => void) | null>(null);
  const quickRotY = useRef<((val: number) => void) | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const touch = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 768px)').matches;
    if (touch) {
      setIsTouch(true);
      return;
    }

    if (!cardRef.current) return;
    quickRotX.current = gsap.quickTo(cardRef.current, 'rotationX', {
      duration: 0.35,
      ease: 'power3.out',
    });
    quickRotY.current = gsap.quickTo(cardRef.current, 'rotationY', {
      duration: 0.35,
      ease: 'power3.out',
    });
    return () => {
      quickRotX.current = null;
      quickRotY.current = null;
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isTouch || !cardRef.current || e.pointerType === 'touch') return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const nx = (x / rect.width) * 2 - 1;
      const ny = (y / rect.height) * 2 - 1;
      const clampedTilt = Math.min(maxTilt, DEFAULT_MAX_TILT);

      if (quickRotX.current && quickRotY.current) {
        quickRotX.current(-ny * clampedTilt);
        quickRotY.current(nx * clampedTilt);
      }

      cardRef.current.style.setProperty('--mouse-x', `${x.toFixed(0)}px`);
      cardRef.current.style.setProperty('--mouse-y', `${y.toFixed(0)}px`);

      if (elevationShadow) {
        cardRef.current.style.boxShadow = ELEVATED_SHADOW;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
      }
    },
    [isTouch, maxTilt, elevationShadow]
  );

  const handlePointerLeave = useCallback(() => {
    if (isTouch || !cardRef.current) return;
    if (quickRotX.current && quickRotY.current) {
      quickRotX.current(0);
      quickRotY.current(0);
    }
    cardRef.current.style.boxShadow = RESTING_SHADOW;
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  }, [isTouch]);

  if (isTouch) {
    return (
      <div className={`relative rounded-2xl ${className}`} style={style} {...props}>
        <div
          className="relative w-full h-full rounded-[inherit]"
          style={{ boxShadow: RESTING_SHADOW }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        perspective: '1100px',
        ...style,
      }}
      className={`relative rounded-2xl ${className}`}
      {...props}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full h-full rounded-[inherit] will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: RESTING_SHADOW,
        }}
      >
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300 opacity-0 z-20"
          style={{
            background:
              'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 168, 67, 0.16), transparent 60%)',
          }}
        />
        <div
          className="relative w-full h-full rounded-[inherit]"
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
