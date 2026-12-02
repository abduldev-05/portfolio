'use client';

import React, { useRef } from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'filled' | 'outline';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = 'filled',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafId = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;

    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        }
        rafId.current = null;
      });
    }
  };

  const handleMouseLeave = () => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    if (ref.current) {
      ref.current.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const handleMouseEnter = () => {
    if (ref.current) {
      ref.current.style.transition = 'none';
    }
  };

  const base = `relative inline-flex items-center justify-center px-7 py-3 rounded-full font-bold text-xs sm:text-sm overflow-hidden transition-all duration-200 cursor-pointer ${className}`;
  const styles =
    variant === 'filled'
      ? `${base} bg-[#D4A843] text-[#111008] hover:bg-[#F0C060] shadow-[0_0_25px_rgba(212,168,67,0.35)]`
      : `${base} bg-[#242219] text-[#F0ECD8] border border-[#D4A843]/35 hover:bg-[#1B1810] hover:border-[#F0C060]`;

  const content = (
    <div
      ref={ref}
      style={{
        willChange: 'transform',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={styles}
      onClick={onClick}
    >
      {children}
    </div>
  );

  return href ? <a href={href}>{content}</a> : content;
}
