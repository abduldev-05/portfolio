'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSiteSettings } from '@/lib/settings-context';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false, force3D: true });
}

interface ProfileImageProps {
  size?: 'sm' | 'lg';
  className?: string;
  showBadge?: boolean;
}

export default function ProfileImage({
  size = 'lg',
  className = '',
}: ProfileImageProps) {
  const { settings } = useSiteSettings();
  const [error, setError] = useState(false);
  const vaultRef = useRef<HTMLDivElement>(null);
  const isSmall = size === 'sm';
  const avatarSrc = settings.avatarUrl || '/images/profile.jpg';

  useEffect(() => {
    setError(false);
  }, [avatarSrc]);

  useEffect(() => {
    if (isSmall || !vaultRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        vaultRef.current,
        { rotateY: -16, rotateX: 10, y: 36, opacity: 0, transformPerspective: 1200 },
        {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: vaultRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, vaultRef);

    return () => ctx.revert();
  }, [isSmall, error]);

  if (isSmall) {
    return (
      <div
        className={`relative shrink-0 w-8 h-8 rounded-full overflow-hidden border border-[#D4A843] bg-[#111008] text-[#F0ECD8] flex items-center justify-center shadow-md ${className}`}
      >
        <span className="text-[#111008] bg-[#D4A843] w-full h-full font-bold text-[10px] font-sans tracking-wider flex items-center justify-center">
          AR
        </span>
      </div>
    );
  }

  return (
    <div
      ref={vaultRef}
      className={`relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px] mx-auto select-none group ${className}`}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      <div
        className="relative w-full p-2.5 rounded-[26px] bg-[#242219] border border-[#D4A843]/30 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(212,168,67,0.12)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-[#111008] border border-white/[0.08]">
          {error ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#242219] p-6 text-center">
              <span className="font-serif text-5xl font-semibold text-[#D4A843] mb-2">AR</span>
              <span className="font-sans font-medium text-sm text-[#F0ECD8]">{settings.name || 'Abdul Rehman Tahir'}</span>
              <span className="font-mono text-xs text-[#B5AFA0] mt-1">{settings.company || 'AR Growth Lab'}</span>
            </div>
          ) : (
            <Image
              src={avatarSrc}
              alt={settings.name || 'Abdul Rehman Tahir'}
              fill
              priority
              sizes="(max-width: 768px) 340px, 420px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              onError={() => setError(true)}
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111008] via-transparent to-transparent opacity-60 pointer-events-none"
          />

          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between">
            <div className="px-3 py-1.5 rounded-lg bg-[#111008]/90 border border-[#D4A843]/25 backdrop-blur-md">
              <span className="block font-sans font-medium text-xs text-[#F0ECD8]">
                {settings.name || 'Abdul Rehman Tahir'}
              </span>
              <span className="block font-mono text-[9px] text-[#D4A843] uppercase tracking-wider">
                Karachi, Pakistan
              </span>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-[#111008]/90 border border-[#D4A843]/35 backdrop-blur-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#D4A843] animate-pulse" />
              <span className="font-mono text-[9px] text-[#F0C060] font-semibold uppercase tracking-wider">
                Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
