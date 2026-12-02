'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MaskRise,
  ScrambleText,
  MarkerHighlight,
  CountUpMetric,
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
} from '@/components/motion/KineticPrimitives';

interface PhilosophyPrinciple {
  index: string;
  title: string;
  lead: string;
  highlight: string;
  tail: string;
}

const INTRO_LINES = [
  "I'm Abdul Rehman, a CS student in Karachi",
  'and the founder of AR Growth Lab. I enjoy',
  'building useful web apps, data tools, and',
  'AI workflows that ship cleanly without hype.',
];

const PHILOSOPHY_ROWS: PhilosophyPrinciple[] = [
  {
    index: '01',
    title: 'Working Code Over Hype',
    lead: 'Clean ',
    highlight: 'Python and TypeScript code',
    tail: ' built to last.',
  },
  {
    index: '02',
    title: 'Tested Before Launch',
    lead: 'Checked with ',
    highlight: 'fast loads and automated tests',
    tail: ' before launch.',
  },
  {
    index: '03',
    title: 'Start-to-Finish Ownership',
    lead: 'I handle ',
    highlight: 'planning, code, and launch',
    tail: ' directly with you.',
  },
];

const VERIFIED_STATS = [
  { target: 22, suffix: '', label: 'APP ROUTES BUILT' },
  { target: 4, suffix: '', label: 'CASE STUDIES' },
  { target: 100, suffix: '%', label: 'API TESTS PASSING' },
];

export default function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="bg-[#111008] overflow-x-clip py-24 lg:py-32 border-t border-[#F0ECD8]/[0.12] relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
            />
            <ScrambleText
              text="01 — ABOUT ME"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
            />
          </div>

          <h2
            aria-label="Building tools that hold up in real life."
            className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
          >
            <MaskRise delay={0.05}>Building tools that</MaskRise>
            <MaskRise delay={0.14}>
              <span className="italic font-semibold text-[#D4A843]">
                hold up
              </span>{' '}
              in real life.
            </MaskRise>
          </h2>

          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#F0ECD8]/[0.12]">
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <span className="block font-serif text-3xl sm:text-4xl text-[#F0ECD8] leading-none">
                  <CountUpMetric target={stat.target} suffix={stat.suffix} />
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#B5AFA0] leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A843] pt-2">
            AR Growth Lab Founder &bull; Iqra University BSCS &bull; Karachi, PK
          </p>
        </div>

        <div className="lg:col-span-7 space-y-12">
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            whileInView="visible"
            viewport={MOTION_VIEWPORT}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: MOTION_STAGGER,
                },
              },
            }}
            className="font-serif text-2xl sm:text-3xl lg:text-[34px] leading-[1.35] text-[#F0ECD8] max-w-[36ch] space-y-1"
          >
            {INTRO_LINES.map((line) => (
              <motion.span
                key={line}
                variants={
                  prefersReduced
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: MOTION_DURATION,
                            ease: MOTION_EASE,
                          },
                        },
                      }
                }
                className="block will-change-transform"
              >
                {line}
              </motion.span>
            ))}
          </motion.div>

          <ol className="border-t border-[#F0ECD8]/[0.12] divide-y divide-[#F0ECD8]/[0.12] border-b border-[#F0ECD8]/[0.12]">
            {PHILOSOPHY_ROWS.map((row) => (
              <li
                key={row.index}
                className="group relative py-7 sm:py-8 pl-4 pr-2 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:hover:translate-x-[6px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 bottom-6 w-[2px] bg-[#D4A843] origin-top scale-y-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-y-100"
                />

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs tabular-nums-strict text-[#D4A843] font-semibold">
                    {row.index}
                  </span>
                  <div className="sm:col-span-10 space-y-2.5">
                    <h3 className="font-serif font-normal text-xl sm:text-2xl text-[#F0ECD8] leading-[1.2]">
                      {row.index} {row.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-[15px] leading-[1.65] text-[#B5AFA0] max-w-[60ch]">
                      {row.lead}
                      <MarkerHighlight>{row.highlight}</MarkerHighlight>
                      {row.tail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="w-full overflow-hidden py-6 select-none mt-20 pt-10 border-t border-[#F0ECD8]/[0.08]"
      >
        <div className="animate-marquee flex items-center">
          <div className="flex shrink-0 items-center gap-10 pr-10">
            <span
              className="font-serif font-normal text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.02em] text-[#F0ECD8]/10 whitespace-nowrap"
              style={{ WebkitTextStroke: '1px rgba(240, 236, 216, 0.14)' }}
            >
              AI TOOLS · DATA SCIENCE · FULL-STACK WEB · AR GROWTH LAB ·
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-10 pr-10">
            <span
              className="font-serif font-normal text-[clamp(2.5rem,6vw,5.25rem)] leading-none tracking-[-0.02em] text-[#F0ECD8]/10 whitespace-nowrap"
              style={{ WebkitTextStroke: '1px rgba(240, 236, 216, 0.14)' }}
            >
              AI TOOLS · DATA SCIENCE · FULL-STACK WEB · AR GROWTH LAB ·
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
