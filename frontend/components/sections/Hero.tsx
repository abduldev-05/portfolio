'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useSiteSettings } from '@/lib/settings-context';
import {
  ScrambleText,
  MagneticAction,
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
} from '@/components/motion/KineticPrimitives';

function GitHubMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function Hero() {
  const { settings } = useSiteSettings();
  const prefersReduced = useReducedMotion();

  const githubUrl = settings.githubUrl || 'https://github.com/abdulrehman';
  const avatarSrc = settings.avatarUrl || '/images/profile.jpg';

  return (
    <section
      id="hero"
      className="relative w-full bg-[#0A0906] overflow-x-clip"
    >
      <div className="hidden lg:flex relative min-h-[100svh] max-h-[960px] w-full flex-col justify-between pt-20">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-6 bottom-0 right-0 w-[62%] h-[calc(100%-1.5rem)]">
            <Image
              src={avatarSrc}
              alt="Abdul Rehman"
              fill
              priority
              fetchPriority="high"
              sizes="62vw"
              className="object-cover object-[58%_4%] select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#0A0906] via-[#0A0906]/92 via-40% to-transparent z-[2]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0906]/85 to-transparent z-[2]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0906] via-[#0A0906]/50 to-transparent z-[2]"
            />
          </div>

          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
          >
            <defs>
              <linearGradient
                id="heroGoldBeam"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#D4A843" stopOpacity="0" />
                <stop offset="28%" stopColor="#D4A843" stopOpacity="0.65" />
                <stop offset="56%" stopColor="#FFF2C2" stopOpacity="0.95" />
                <stop offset="80%" stopColor="#E5B54F" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D4A843" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient
                id="heroHorizonGlow"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#D4A843" stopOpacity="0.05" />
                <stop offset="18%" stopColor="#FFF2C2" stopOpacity="0.55" />
                <stop offset="45%" stopColor="#D4A843" stopOpacity="0" />
                <stop offset="70%" stopColor="#D4A843" stopOpacity="0.05" />
                <stop offset="88%" stopColor="#FFF2C2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#E5B54F" stopOpacity="0.3" />
              </linearGradient>
              <filter
                id="heroGoldGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter
                id="subjectMaskBlur"
                x="-25%"
                y="-25%"
                width="150%"
                height="150%"
              >
                <feGaussianBlur stdDeviation="16" />
              </filter>
              <mask id="behindSubjectMask">
                <rect width="1440" height="900" fill="white" />
                <g filter="url(#subjectMaskBlur)">
                  <ellipse cx="965" cy="265" rx="165" ry="155" fill="black" />
                  <ellipse cx="1015" cy="655" rx="255" ry="315" fill="black" />
                </g>
              </mask>
            </defs>

            <g mask="url(#behindSubjectMask)">
              <path
                d="M 1050 430 Q 1230 330 1445 275"
                stroke="url(#heroGoldBeam)"
                strokeWidth="2.2"
                filter="url(#heroGoldGlow)"
              />
              <path
                d="M 350 860 C 660 805, 1080 650, 1445 480"
                stroke="url(#heroGoldBeam)"
                strokeWidth="2.4"
                filter="url(#heroGoldGlow)"
              />
              <path
                d="M 0 888 Q 720 896 1440 886"
                stroke="url(#heroHorizonGlow)"
                strokeWidth="3"
                filter="url(#heroGoldGlow)"
              />
              <path
                d="M 1010 905 Q 1235 815 1445 735"
                stroke="url(#heroGoldBeam)"
                strokeWidth="2"
                opacity="0.85"
                filter="url(#heroGoldGlow)"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto w-full flex-1 px-12 pt-12 pb-10 flex flex-col justify-between">
          <div className="max-w-[590px] my-auto">
            <div className="flex items-center gap-2.5 mb-5">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#E5B54F] shadow-[0_0_8px_rgba(229,181,79,0.75)] shrink-0"
              />
              <ScrambleText
                text="AI ENGINEER · FULL-STACK ARCHITECT · KARACHI"
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A843]"
              />
            </div>

            <h1
              aria-label="Engineering intelligence into real-world systems."
              className="font-serif font-normal text-[64px] xl:text-[76px] leading-[1.03] tracking-[-0.02em] text-[#F5F2E8]"
            >
              <motion.span
                className="block will-change-[clip-path,opacity]"
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                transition={{
                  duration: MOTION_DURATION,
                  delay: MOTION_STAGGER,
                  ease: MOTION_EASE,
                }}
              >
                Engineering
              </motion.span>
              <motion.span
                className="block will-change-[clip-path,opacity]"
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                transition={{
                  duration: MOTION_DURATION,
                  delay: MOTION_STAGGER * 2,
                  ease: MOTION_EASE,
                }}
              >
                <span className="italic text-[#E5B54F]">intelligence</span> into
              </motion.span>
              <motion.span
                className="block will-change-[clip-path,opacity]"
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(0 0 100% 0)', opacity: 0 }
                }
                animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
                transition={{
                  duration: MOTION_DURATION,
                  delay: MOTION_STAGGER * 3,
                  ease: MOTION_EASE,
                }}
              >
                real-world systems<span className="text-[#E5B54F]">.</span>
              </motion.span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION,
                delay: MOTION_STAGGER * 4,
                ease: MOTION_EASE,
              }}
              className="font-sans text-[15px] xl:text-[16px] leading-[1.65] text-[#B8B2A4] max-w-[46ch] mt-6"
            >
              Founder of AR Growth Lab. I build fast Next.js apps, data pipelines,
              and practical AI tools that work reliably in production.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: MOTION_DURATION,
                delay: MOTION_STAGGER * 5,
                ease: MOTION_EASE,
              }}
              className="flex items-center gap-4 mt-8"
            >
              <MagneticAction>
                <Link
                  href="#work"
                  className="group rounded-full bg-gradient-to-r from-[#F0C45A] to-[#D4A843] hover:from-[#F6D072] hover:to-[#E2B54E] text-[#111008] font-sans text-[14px] font-semibold px-7 py-3.5 shadow-[0_0_30px_rgba(229,181,79,0.38)] inline-flex items-center gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0906]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-1"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </MagneticAction>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#D4A843]/45 bg-[#12100A]/80 hover:border-[#F0C45A] hover:bg-[#1A170E] text-[#F5F2E8] font-sans text-[14px] font-medium px-6 py-3.5 inline-flex items-center gap-2.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <GitHubMark className="w-4 h-4 text-[#F5F2E8]" />
                <span>View GitHub</span>
              </a>
            </motion.div>
          </div>

          <div className="flex items-end justify-between w-full mt-12">
            <div>
              <div className="flex items-center gap-3 mb-3.5">
                <span className="font-sans text-[12px] text-[#9E988A]">
                  Trusted by innovative teams
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 h-[1px] bg-[#F0ECD8]/25"
                />
              </div>

              <div className="flex items-center gap-7 text-[14px] font-medium text-[#C5BFB2]">
                <span className="inline-flex items-center gap-2 font-sans">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#C5BFB2]"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="4"
                      fill="currentColor"
                    />
                    <path
                      d="M8.5 16.5V7.5L16.5 17.5V7.5"
                      stroke="#0A0906"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Next.js</span>
                </span>

                <span className="inline-flex items-center gap-2 font-sans">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#C5BFB2]"
                  >
                    <path
                      d="M12 3a4.5 4.5 0 0 1 3.9 2.25 4.5 4.5 0 0 1 3.35 6.3A4.5 4.5 0 0 1 16.5 19.5a4.5 4.5 0 0 1-7.8 1.5A4.5 4.5 0 0 1 4.75 14.7 4.5 4.5 0 0 1 8.1 5.25 4.5 4.5 0 0 1 12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="2.4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span>OpenAI</span>
                </span>

                <span className="inline-flex items-center gap-2 font-sans">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#C5BFB2]"
                  >
                    <path
                      d="M16.8 6.5c1.7 1.1 2.7 3 2.7 5.2 0 3.2-2.1 5.8-5.1 6.6-.7.2-1.4-.3-1.4-1v-2.1c0-.9-.7-1.6-1.6-1.6h-.8c-1.8 0-3.2-1.4-3.2-3.2V9.1c0-2.5 2-4.6 4.6-4.6 1.8 0 3.5.7 4.8 2Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M7.4 9.5C5.5 9.5 4.5 11 4.5 12.8c0 1.4.8 2.4 2 2.7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="14.5" cy="9.5" r="0.9" fill="currentColor" />
                  </svg>
                  <span>PostgreSQL</span>
                </span>

                <span className="inline-flex items-center gap-2 font-sans">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="text-[#C5BFB2]"
                  >
                    <path
                      d="M6.5 11.2C7.4 8.4 9.4 7 12.2 7c3.6 0 4.2 2.7 6 3.2-1.4 1.8-3.2 2.7-6 2.2-1.4-.2-2.3-1.1-3.2-1.4-1.3-.3-2.1.2-2.5 1Z"
                      fill="currentColor"
                    />
                    <path
                      d="M3.8 16.2c.9-2.8 2.9-4.2 5.7-4.2 3.6 0 4.2 2.7 6 3.2-1.4 1.8-3.2 2.7-6 2.2-1.4-.2-2.3-1.1-3.2-1.4-1.3-.3-2.1.2-2.5 1Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>Tailwind CSS</span>
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="flex flex-col items-center gap-1.5 mr-2"
            >
              <div className="w-5 h-8 rounded-full border border-[#F0ECD8]/65 flex items-center justify-center">
                <motion.span
                  animate={prefersReduced ? undefined : { y: [-2, 2, -2] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ArrowDown
                    className="w-2.5 h-2.5 text-[#F0ECD8]"
                    strokeWidth={2}
                  />
                </motion.span>
              </div>
              <span className="font-sans text-[11px] text-[#D8D3C5]">
                Scroll
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex lg:hidden relative w-full flex-col justify-start pt-16 pb-10 sm:pb-14 overflow-hidden bg-[#0A0906]">
        <div className="relative w-full h-[300px] sm:h-[380px] md:h-[430px] overflow-hidden shrink-0">
          <Image
            src="/images/profile.jpg"
            alt="Abdul Rehman"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[50%_14%] select-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0A0906] via-[#0A0906]/50 to-transparent z-[2]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0A0906] to-transparent z-[2]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0A0906] to-transparent z-[2]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0906] via-[#0A0906]/85 to-transparent z-[2]"
          />

          <svg
            viewBox="0 0 400 340"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full z-[3] pointer-events-none"
          >
            <defs>
              <linearGradient
                id="mobileGoldBeam"
                x1="0%"
                y1="100%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#D4A843" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#FFF2C2" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#D4A843" stopOpacity="0.2" />
              </linearGradient>
              <filter
                id="mobileGoldGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter
                id="mobileMaskBlur"
                x="-25%"
                y="-25%"
                width="150%"
                height="150%"
              >
                <feGaussianBlur stdDeviation="14" />
              </filter>
              <mask id="mobileBehindSubjectMask">
                <rect width="400" height="340" fill="white" />
                <ellipse
                  cx="200"
                  cy="210"
                  rx="135"
                  ry="175"
                  fill="black"
                  filter="url(#mobileMaskBlur)"
                />
              </mask>
            </defs>

            <g mask="url(#mobileBehindSubjectMask)">
              <path
                d="M -10 210 Q 100 120 205 145"
                stroke="url(#mobileGoldBeam)"
                strokeWidth="1.6"
                opacity="0.7"
                filter="url(#mobileGoldGlow)"
              />
              <path
                d="M 240 270 Q 325 220 410 195"
                stroke="url(#mobileGoldBeam)"
                strokeWidth="1.8"
                opacity="0.8"
                filter="url(#mobileGoldGlow)"
              />
              <path
                d="M -10 320 Q 200 300 410 235"
                stroke="url(#mobileGoldBeam)"
                strokeWidth="1.5"
                opacity="0.65"
                filter="url(#mobileGoldGlow)"
              />
            </g>
          </svg>
        </div>

        <div className="relative z-20 -mt-6 px-6 flex flex-col items-start">
          <div className="flex items-center gap-2 mb-3">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#E5B54F] shadow-[0_0_8px_rgba(229,181,79,0.75)] shrink-0"
            />
            <ScrambleText
              text="AI ENGINEER · KARACHI"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A843]"
            />
          </div>

          <h1
            aria-label="Engineering intelligence into real-world systems."
            className="font-serif font-normal text-[36px] sm:text-[44px] leading-[1.06] tracking-[-0.02em] text-[#F5F2E8]"
          >
            Engineering
            <br />
            <span className="italic text-[#E5B54F]">intelligence</span>
            <br />
            into real-world
            <br />
            systems<span className="text-[#E5B54F]">.</span>
          </h1>

          <p className="font-sans text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#B8B2A4] mt-3.5 max-w-[36ch]">
            Founder of AR Growth Lab. I build fast Next.js apps, data pipelines,
            and practical AI tools.
          </p>

          <div className="w-full flex flex-col gap-3 mt-5">
            <Link
              href="#work"
              className="w-full justify-center rounded-full bg-gradient-to-r from-[#F0C45A] to-[#D4A843] text-[#111008] font-sans text-[14px] font-semibold py-3.5 shadow-[0_0_24px_rgba(229,181,79,0.32)] inline-flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </Link>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-center rounded-full border border-[#D4A843]/40 bg-[#12100A]/85 text-[#F5F2E8] font-sans text-[14px] font-medium py-3.5 inline-flex items-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
            >
              <GitHubMark className="w-4 h-4 text-[#F5F2E8]" />
              <span>View GitHub</span>
            </a>
          </div>

          <div
            aria-hidden="true"
            className="mt-6 mx-auto flex flex-col items-center gap-1"
          >
            <div className="w-5 h-8 rounded-full border border-[#F0ECD8]/65 flex items-center justify-center">
              <motion.span
                animate={prefersReduced ? undefined : { y: [-2, 2, -2] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <ArrowDown
                  className="w-2.5 h-2.5 text-[#F0ECD8]"
                  strokeWidth={2}
                />
              </motion.span>
            </div>
            <span className="font-sans text-[11px] text-[#D8D3C5]">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}
