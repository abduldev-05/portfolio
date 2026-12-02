'use client';

import React, { useEffect, useRef, useState } from 'react';

const COUNTER_DURATION_MS = 2950;
const EXIT_TRIGGER_MS = 3000;
const UNMOUNT_TRIGGER_MS = 3480;

export default function Preloader() {
  const [phase, setPhase] = useState<'active' | 'exiting' | 'done'>('active');
  const counterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let startTs: number | null = null;
    let lastInt = -1;

    const step = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;
      const t = Math.min(1, elapsed / COUNTER_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.min(100, Math.round(eased * 100));

      if (val !== lastInt) {
        lastInt = val;
        if (counterRef.current) {
          counterRef.current.textContent = `${String(val).padStart(2, '0')}%`;
        }
      }

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else if (lastInt !== 100) {
        lastInt = 100;
        if (counterRef.current) {
          counterRef.current.textContent = '100%';
        }
      }
    };

    rafId = window.requestAnimationFrame(step);

    const exitTimer = window.setTimeout(() => {
      if (counterRef.current) {
        counterRef.current.textContent = '100%';
      }
      document.body.style.overflow = '';
      setPhase('exiting');
    }, EXIT_TRIGGER_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, UNMOUNT_TRIGGER_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      id="portfolio-preloader"
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-[#0A0906] flex flex-col items-center justify-center px-6 select-none"
      style={{
        transform:
          phase === 'exiting'
            ? 'translate3d(0, -100%, 0)'
            : 'translate3d(0, 0, 0)',
        transition: 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
        pointerEvents: phase === 'exiting' ? 'none' : 'auto',
      }}
    >
      <div className="w-32 h-32 sm:w-40 sm:h-40 relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(212,168,67,0.18)_0%,transparent_70%)]"
        />

        <svg
          viewBox="0 0 160 160"
          className="w-full h-full relative z-10 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="preloaderGoldRing"
              x1="16"
              y1="16"
              x2="144"
              y2="144"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D4A843" />
              <stop offset="50%" stopColor="#F0C060" />
              <stop offset="100%" stopColor="#D4A843" />
            </linearGradient>

            <linearGradient
              id="sunglassesSheenGrad"
              x1="58"
              y1="52"
              x2="82"
              y2="74"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFF3C4" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FFF3C4" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="medallionInnerDepth" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#1A170E" />
              <stop offset="100%" stopColor="#0A0906" />
            </radialGradient>

            <clipPath id="avatarMedallionClip">
              <circle cx="80" cy="80" r="71" />
            </clipPath>

            <clipPath id="sunglassesLensClip">
              <path d="M 61.5 58.5 C 64 57.5 72.5 57.5 75.5 58.8 C 77 59.5 77.2 62 76.6 65.5 C 76 68.2 73.5 69.5 68.5 69.5 C 63.5 69.5 61 68 60.5 64.5 C 60.1 61.5 60.3 59 61.5 58.5 Z" />
              <path d="M 98.5 58.5 C 96 57.5 87.5 57.5 84.5 58.8 C 83 59.5 82.8 62 83.4 65.5 C 84 68.2 86.5 69.5 91.5 69.5 C 96.5 69.5 99 68 99.5 64.5 C 99.9 61.5 99.7 59 98.5 58.5 Z" />
            </clipPath>
          </defs>

          <circle
            cx="80"
            cy="80"
            r="77"
            fill="none"
            stroke="#D4A843"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeDasharray="3.5 5.5"
            className="preloader-spin"
            style={{
              transformOrigin: '80px 80px',
              willChange: 'transform',
              animation: 'preloaderSpin 12s linear infinite',
            }}
          />

          <circle cx="80" cy="80" r="72" fill="url(#medallionInnerDepth)" />

          <circle
            cx="80"
            cy="80"
            r="65"
            fill="none"
            stroke="#D4A843"
            strokeOpacity="0.12"
            strokeWidth="0.75"
          />

          <g clipPath="url(#avatarMedallionClip)">
            <g
              className="preloader-torso-settle"
              style={{
                willChange: 'transform, opacity',
                animation:
                  'preloaderTorsoSettle 0.55s cubic-bezier(0.16, 1, 0.3, 1) both',
              }}
            >
              <path
                d="M 69 88 L 69 104 L 91 104 L 91 88 Z"
                fill="#14120C"
              />
              <path
                d="M 69 90 L 69 101 M 91 90 L 91 101"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.55"
                strokeWidth="1.15"
                strokeLinecap="round"
              />

              <path
                d="M 22 156 C 24 125 41 111 64 103 L 96 103 C 119 111 136 125 138 156 Z"
                fill="#14120C"
              />
              <path
                d="M 22 156 C 24 125 41 111 64 103 M 96 103 C 119 111 136 125 138 156"
                fill="none"
                stroke="#D4A843"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path d="M 65 103 L 80 138 L 95 103 Z" fill="#111008" />
              <path
                d="M 69 97.5 L 80 108 L 72.5 115.5 L 65 103 Z"
                fill="#14120C"
                stroke="#F0ECD8"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M 91 97.5 L 80 108 L 87.5 115.5 L 95 103 Z"
                fill="#14120C"
                stroke="#F0ECD8"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M 65 103 L 80 138 L 95 103"
                fill="none"
                stroke="#F0ECD8"
                strokeOpacity="0.88"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              <path
                d="M 76.5 108 L 83.5 108 L 82 114.5 L 78 114.5 Z"
                fill="#0A0906"
                stroke="#D4A843"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <path
                d="M 78 114.5 L 82 114.5 L 84 131.5 L 80 138 L 76 131.5 Z"
                fill="#0A0906"
                stroke="#D4A843"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />

              <path
                d="M 64 103 L 55 117.5 L 61 119.5 L 57 125.5 L 80 142"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.78"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <path
                d="M 96 103 L 105 117.5 L 99 119.5 L 103 125.5 L 80 142"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.78"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <line
                x1="95"
                y1="129.5"
                x2="110"
                y2="127.5"
                stroke="#D4A843"
                strokeOpacity="0.5"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>

            <g
              className="preloader-head-nod"
              style={{
                transformOrigin: '80px 76px',
                willChange: 'transform',
                animation: 'preloaderHeadNod 3s ease-in-out both',
              }}
            >
              <path
                d="M 57.5 61.5 C 54.2 61.5 53.5 65.5 54.5 69.8 C 55.2 72.4 56.8 73.2 58 72.6"
                fill="#14120C"
                stroke="#D4A843"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M 102.5 61.5 C 105.8 61.5 106.5 65.5 105.5 69.8 C 104.8 72.4 103.2 73.2 102 72.6"
                fill="#14120C"
                stroke="#D4A843"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              <path
                d="M 57.5 53 L 57.5 68 C 57.5 80.5 66.5 91 80 92 C 93.5 91 102.5 80.5 102.5 68 L 102.5 53 Z"
                fill="#14120C"
                stroke="#D4A843"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />

              <path
                d="M 57.5 61.5 C 55.2 53.5 55.5 43.5 61.2 37.5 C 65.5 33 73.5 30.8 82.5 31.2 C 91.5 31.8 98.2 35.2 101.6 41.2 C 104.8 46.5 104.5 54.5 102.5 61.5 C 101.8 55.5 100.2 50 96.5 47.8 C 90.5 49.2 82.5 47.2 73.5 49.2 C 65.8 50.8 60.5 54.2 57.5 61.5 Z"
                fill="#1A170E"
                stroke="#D4A843"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M 63 42.2 C 70.5 37.2 81.5 36.8 92.5 40.8"
                fill="none"
                stroke="#F0C060"
                strokeOpacity="0.65"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path
                d="M 67.5 45.8 C 74.5 43 83.5 43 94 45.2"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.45"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              <path
                d="M 80 65 L 79 73.2 C 79 74.6 81 74.6 81 73.2"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.72"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M 71.5 79.4 C 74.5 77.2 78 77.2 80 78.4 C 82 77.2 85.5 77.2 88.5 79.4"
                fill="none"
                stroke="#D4A843"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              <path
                d="M 75.8 82.2 Q 80 83.4 84.2 82.2"
                fill="none"
                stroke="#B5AFA0"
                strokeOpacity="0.65"
                strokeWidth="1"
                strokeLinecap="round"
              />

              <path
                d="M 61.5 58.5 C 64 57.5 72.5 57.5 75.5 58.8 C 77 59.5 77.2 62 76.6 65.5 C 76 68.2 73.5 69.5 68.5 69.5 C 63.5 69.5 61 68 60.5 64.5 C 60.1 61.5 60.3 59 61.5 58.5 Z"
                fill="#0A0906"
              />
              <path
                d="M 98.5 58.5 C 96 57.5 87.5 57.5 84.5 58.8 C 83 59.5 82.8 62 83.4 65.5 C 84 68.2 86.5 69.5 91.5 69.5 C 96.5 69.5 99 68 99.5 64.5 C 99.9 61.5 99.7 59 98.5 58.5 Z"
                fill="#0A0906"
              />

              <g clipPath="url(#sunglassesLensClip)">
                <g
                  className="preloader-glint-sweep"
                  style={{
                    willChange: 'transform, opacity',
                    animation:
                      'preloaderGlintSweep 3s cubic-bezier(0.16, 1, 0.3, 1) both',
                  }}
                >
                  <polygon
                    points="66,52 79,52 69,74 56,74"
                    fill="url(#sunglassesSheenGrad)"
                  />
                  <line
                    x1="81.5"
                    y1="52"
                    x2="71.5"
                    y2="74"
                    stroke="#FFF3C4"
                    strokeOpacity="0.65"
                    strokeWidth="1"
                  />
                </g>
              </g>

              <path
                d="M 61.5 58.5 C 64 57.5 72.5 57.5 75.5 58.8 C 77 59.5 77.2 62 76.6 65.5 C 76 68.2 73.5 69.5 68.5 69.5 C 63.5 69.5 61 68 60.5 64.5 C 60.1 61.5 60.3 59 61.5 58.5 Z"
                fill="none"
                stroke="#E5B54F"
                strokeWidth="1.4"
              />
              <path
                d="M 98.5 58.5 C 96 57.5 87.5 57.5 84.5 58.8 C 83 59.5 82.8 62 83.4 65.5 C 84 68.2 86.5 69.5 91.5 69.5 C 96.5 69.5 99 68 99.5 64.5 C 99.9 61.5 99.7 59 98.5 58.5 Z"
                fill="none"
                stroke="#E5B54F"
                strokeWidth="1.4"
              />
              <line
                x1="62"
                y1="57.8"
                x2="98"
                y2="57.8"
                stroke="#E5B54F"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              <path
                d="M 77 61.5 Q 80 60 83 61.5"
                fill="none"
                stroke="#E5B54F"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d="M 57.5 60.5 L 60.5 60 M 99.5 60 L 102.5 60.5"
                fill="none"
                stroke="#E5B54F"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </g>

            <g
              className="preloader-hand-wave"
              style={{
                transformOrigin: '124px 124px',
                willChange: 'transform, opacity',
                animation: 'preloaderHandWave 3s ease-in-out both',
              }}
            >
              <path
                d="M 114.5 142 L 117.5 122.5 L 130.5 124.5 L 129.5 144 Z"
                fill="#14120C"
                stroke="#D4A843"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              <line
                x1="117.8"
                y1="122"
                x2="130.2"
                y2="124"
                stroke="#F0ECD8"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 118 121 C 115.5 117.5 112.5 113 111.5 108.5 C 111 106.5 113 105.8 114.2 107.5 L 116 111 L 116.2 96.5 C 116.2 94.8 119 94.8 119 96.5 L 119.3 94.2 C 119.5 92.4 122.5 92.4 122.6 94.2 L 123 96 C 123.2 94.4 126 94.6 126 96.4 L 126.3 99.2 C 126.5 97.8 129 98.2 129 100 L 129.4 113.5 C 129.5 117.5 129.2 120.5 129.5 123 Z"
                fill="#14120C"
                stroke="#D4A843"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 119 96.5 L 118.8 107.2 M 122.7 95.8 L 122.3 107.5 M 126 99 L 125.5 108.5"
                fill="none"
                stroke="#D4A843"
                strokeOpacity="0.82"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
            </g>
          </g>

          <circle
            cx="80"
            cy="80"
            r="72"
            fill="none"
            stroke="url(#preloaderGoldRing)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="452"
            strokeDashoffset="452"
            className="preloader-ring-draw"
            style={{
              transformOrigin: '80px 80px',
              transform: 'rotate(-90deg)',
              animation:
                'preloaderRingDraw 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          />
        </svg>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 w-48 sm:w-56">
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#D4A843]">
          AR GROWTH LAB
        </span>

        <div className="w-full h-[1.5px] bg-[#F0ECD8]/10 overflow-hidden rounded-full">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#D4A843] to-[#F0C060] rounded-full will-change-transform preloader-bar-scale"
            style={{
              transformOrigin: 'left center',
              animation:
                'preloaderBarScale 2.95s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          />
        </div>

        <span
          ref={counterRef}
          className="font-mono text-[11px] tabular-nums text-[#B5AFA0]"
        >
          00%
        </span>
      </div>
    </div>
  );
}
