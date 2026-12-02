'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
import {
  MaskRise,
  ScrambleText,
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
} from '@/components/motion/KineticPrimitives';

interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 1,
    category: 'Work',
    question: 'What kinds of projects do you build at AR Growth Lab?',
    answer:
      'I build fast Next.js websites and web apps, Python and FastAPI backends, data dashboards, and practical AI tools like document search or workflow automation.',
  },
  {
    id: 2,
    category: 'Stack',
    question: 'What tech stack do you usually recommend?',
    answer:
      'For most web apps, I use Next.js on the frontend, FastAPI with Python on the backend, and Postgres for data. It is fast, clean to maintain, and easy to grow later.',
  },
  {
    id: 3,
    category: 'AI & Data',
    question: 'How do you keep AI features reliable in real use?',
    answer:
      'I validate every input and response, add safe fallbacks if an API slows down, and test the main flows automatically so edge cases do not break the app.',
  },
  {
    id: 4,
    category: 'Timelines',
    question: 'How long does a typical project take?',
    answer:
      'A focused business site or MVP usually takes 7 to 10 days. Full web apps with an admin panel, database, or AI features usually take 2 to 4 weeks.',
  },
  {
    id: 5,
    category: 'Handoff',
    question: 'Do I get full code ownership and a way to edit content myself?',
    answer:
      'Yes. You get the full Git repository, setup notes, and an admin panel whenever you need to update projects, posts, or text without editing code.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1);
  const prefersReduced = useReducedMotion();

  const handleToggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-24 lg:py-32 bg-[#111008] border-t border-[#F0ECD8]/[0.12] relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
            />
            <ScrambleText
              text="05 — COMMON QUESTIONS"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
            />
          </div>
          <h2
            aria-label="Frequently asked questions."
            className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
          >
            <MaskRise delay={MOTION_STAGGER}>Frequently asked</MaskRise>
            <MaskRise delay={MOTION_STAGGER * 2}>
              <span className="italic font-semibold text-[#D4A843]">
                questions.
              </span>
            </MaskRise>
          </h2>
          <p className="font-sans text-sm sm:text-base leading-[1.6] text-[#B5AFA0] max-w-[44ch]">
            Straight answers on what I build, how I work, timelines, and code
            handoff.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-[#F0ECD8]/[0.12] divide-y divide-[#F0ECD8]/[0.12] border-b border-[#F0ECD8]/[0.12]">
          {FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="group w-full min-h-[56px] py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded-lg"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs tabular-nums-strict text-[#D4A843] font-semibold shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-serif font-normal text-lg sm:text-xl leading-[1.25] transition-colors duration-150 ${
                        isOpen
                          ? 'text-[#F0C060]'
                          : 'text-[#F0ECD8] [@media(hover:hover)]:group-hover:text-[#F0C060]'
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-[transform,background-color,border-color,color] duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'bg-[#D4A843] border-[#D4A843] text-[#111008] rotate-45'
                        : 'bg-[#242219] border-[#F0ECD8]/10 text-[#B5AFA0] [@media(hover:hover)]:group-hover:border-[#D4A843]/50 [@media(hover:hover)]:group-hover:text-[#F0ECD8]'
                    }`}
                  >
                    <Plus size={16} strokeWidth={1.75} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-8 sm:pl-9 pr-4">
                        <p className="font-sans text-sm sm:text-[15px] leading-[1.65] text-[#B5AFA0] max-w-[62ch]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
