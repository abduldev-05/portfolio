'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  Search,
  Layers,
  Code2,
  Database,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import {
  MaskRise,
  ScrambleText,
  SpotlightSurface,
  TypewriterTelemetry,
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  SCROLL_SPRING,
} from '@/components/motion/KineticPrimitives';

interface ProcessStage {
  num: string;
  name: string;
  title: string;
  icon: LucideIcon;
  command: string;
  methodology: string;
  deliverables: string[];
  tools: string[];
}

const PROCESS_STAGES: ProcessStage[] = [
  {
    num: '01',
    name: 'Discovery',
    title: '01 Discovery',
    icon: Search,
    command: 'Step 01: Mapping out project goals, scope, and timeline',
    methodology:
      'We map out the exact goal, timeline, and scope before writing code.',
    deliverables: [
      'Clear feature checklist',
      'Realistic timeline & milestones',
    ],
    tools: ['Scope Brief', 'Data Review', 'User Flows'],
  },
  {
    num: '02',
    name: 'Architecture',
    title: '02 Architecture',
    icon: Layers,
    command: 'Step 02: Planning database tables, API routes, and page structure',
    methodology:
      'I plan the database tables, API routes, and page layout so the codebase stays clean.',
    deliverables: [
      'Database & API blueprint',
      'Page layout structure',
    ],
    tools: ['FastAPI', 'PostgreSQL', 'Next.js'],
  },
  {
    num: '03',
    name: 'Core Build',
    title: '03 Core Build',
    icon: Code2,
    command: 'Step 03: Building the Next.js frontend and FastAPI backend',
    methodology:
      'I build the responsive Next.js interface and connect it to a fast, clean backend.',
    deliverables: [
      'Responsive Next.js pages',
      'Connected API & database',
    ],
    tools: ['Next.js 16', 'React 19', 'Tailwind CSS'],
  },
  {
    num: '04',
    name: 'AI & Data',
    title: '04 AI & Data',
    icon: Database,
    command: 'Step 04: Wiring up data scripts, document search, and AI flows',
    methodology:
      'I add data pipelines, document search, or AI tools with safe fallbacks built in.',
    deliverables: [
      'Working data or AI workflow',
      'Clean outputs & fallback checks',
    ],
    tools: ['Python', 'Pandas', 'RAG & Agents'],
  },
  {
    num: '05',
    name: 'Testing',
    title: '05 Testing',
    icon: ShieldCheck,
    command: 'Step 05: Running API checks, browser tests, and mobile QA',
    methodology:
      'Every route, form, and mobile layout gets tested with automated checks before launch.',
    deliverables: [
      'Automated Pytest & Playwright checks',
      'Zero-error TypeScript check',
    ],
    tools: ['Pytest', 'Playwright', 'TypeScript'],
  },
  {
    num: '06',
    name: 'Launch',
    title: '06 Launch',
    icon: Rocket,
    command: 'Step 06: Deploying live and handing over full source access',
    methodology:
      'I deploy the app cleanly, check live speed, and hand over full repository ownership.',
    deliverables: [
      'Live production deployment',
      'Full Git repo & walkthrough',
    ],
    tools: ['Docker', 'Vercel', 'Ubuntu Linux'],
  },
];

interface TimelineRecord {
  id: string;
  period: string;
  organization: string;
  role: string;
  location: string;
  summary: string;
  stack: string[];
}

const TIMELINE_RECORDS: TimelineRecord[] = [
  {
    id: '01',
    period: '2024 — Present',
    organization: 'AR Growth Lab',
    role: 'Founder & Lead Developer',
    location: 'Karachi, PK',
    summary:
      'Building Next.js websites, FastAPI backends, data dashboards, and practical AI tools for clients.',
    stack: ['Next.js 16', 'FastAPI', 'PostgreSQL', 'AI Workflows'],
  },
  {
    id: '02',
    period: '2023 — Present',
    organization: 'Iqra University',
    role: 'BS Computer Science (BSCS)',
    location: 'Karachi, PK',
    summary:
      'Studying Computer Science and turning coursework in algorithms, operating systems, and databases into working projects.',
    stack: ['C', 'Python', 'Operating Systems', 'Algorithms'],
  },
  {
    id: '03',
    period: '2024 — Present',
    organization: 'Applied AI & Automation',
    role: 'AI Workflows & RAG Builder',
    location: 'Remote / PK',
    summary:
      'Building document search tools, structured tool-calling workflows, and multi-format file analyzers.',
    stack: ['RAG', 'Transformers', 'PyMuPDF', 'Docker'],
  },
  {
    id: '04',
    period: '2023 — 2024',
    organization: 'NED Academy PITP',
    role: 'Data Science & Python Engineering',
    location: 'Karachi, PK',
    summary:
      'Completed hands-on certifications in Python, data analysis, Scikit-Learn machine learning, and Next.js.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn'],
  },
];

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackWrapRef,
    offset: ['start 0.72', 'end 0.55'],
  });

  const smoothScaleY = useSpring(scrollYProgress, SCROLL_SPRING);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-stage-index');
            if (idxAttr !== null) {
              const parsed = Number(idxAttr);
              if (!Number.isNaN(parsed)) {
                setActiveIdx(parsed);
              }
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.05,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeStage = PROCESS_STAGES[activeIdx] || PROCESS_STAGES[0];
  const ActiveIcon = activeStage.icon;

  const handleSelectStage = (idx: number) => {
    setActiveIdx(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="process"
      className="py-24 lg:py-32 bg-[#111008] border-t border-[#F0ECD8]/[0.12] overflow-x-clip relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
              />
              <ScrambleText
                text="04 — HOW I WORK"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
              />
            </div>

            <h2
              aria-label="From first idea to live launch."
              className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
            >
              <MaskRise delay={0.05}>From first idea to</MaskRise>
              <MaskRise delay={0.14}>
                <span className="italic font-semibold text-[#D4A843]">
                  live launch.
                </span>
              </MaskRise>
            </h2>

            <SpotlightSurface className="rounded-xl bg-[#18160F] border border-[#D4A843]/75 shadow-[0_0_0_1px_rgba(212,168,67,0.22)] p-6 mt-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F0ECD8]/[0.12]">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A843]">
                      CURRENT STEP &middot; {activeStage.num}/06
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {PROCESS_STAGES.map((stage, idx) => (
                      <button
                        key={stage.num}
                        type="button"
                        onClick={() => handleSelectStage(idx)}
                        aria-label={`View step ${stage.num} ${stage.name}`}
                        className={`w-7 h-7 rounded font-mono text-[10px] tabular-nums-strict transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                          idx === activeIdx
                            ? 'bg-[#D4A843] text-[#111008] font-bold'
                            : 'bg-[#242219] text-[#B5AFA0] [@media(hover:hover)]:hover:text-[#F0ECD8]'
                        }`}
                      >
                        {stage.num}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="grid grid-cols-6 gap-1.5"
                >
                  {PROCESS_STAGES.map((stage, idx) => (
                    <div
                      key={stage.num}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx <= activeIdx
                          ? 'bg-[#D4A843]'
                          : 'bg-[#F0ECD8]/12'
                      }`}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.num}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-4xl text-[#D4A843] tabular-nums-strict leading-none">
                          {activeStage.num}
                        </span>
                        <span className="font-serif text-xl text-[#F0ECD8]">
                          {activeStage.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[9px] uppercase tracking-[0.12em] px-2 py-1 rounded bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981]">
                          Active
                        </span>
                        <div className="w-9 h-9 rounded-lg bg-[#242219] border border-[#D4A843]/30 text-[#D4A843] flex items-center justify-center">
                          <ActiveIcon size={17} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#111008] border border-[#F0ECD8]/[0.08] px-3 py-2">
                      <TypewriterTelemetry text={activeStage.command} />
                    </div>

                    <ul className="space-y-2">
                      {activeStage.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2 font-sans text-xs sm:text-[13px] text-[#B5AFA0]"
                        >
                          <CheckCircle2
                            size={14}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="text-[#D4A843] shrink-0 mt-0.5"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightSurface>
          </div>

          <div
            ref={trackWrapRef}
            className="lg:col-span-7 relative pl-8 sm:pl-10 space-y-5"
          >
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-6 bottom-6 w-px bg-[#F0ECD8]/10"
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-6 bottom-6 w-px origin-top bg-gradient-to-b from-[#D4A843] to-[#F0C060] will-change-transform"
              style={{
                scaleY: prefersReduced ? 1 : smoothScaleY,
              }}
            />

            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeIdx;

              return (
                <div
                  key={stage.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    top: `calc(112px + ${idx * 14}px)`,
                    zIndex: idx + 1,
                  }}
                  className="sticky cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[29px] top-7 w-3 h-3 rounded-full border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#D4A843] border-[#F0C060] shadow-[0_0_12px_rgba(212,168,67,0.75)] scale-110'
                        : 'bg-[#111008] border-[#D4A843]/40'
                    }`}
                  />

                  <SpotlightSurface
                    className={`rounded-xl bg-[#18160F] border p-6 transition-colors duration-200 ${
                      isActive
                        ? 'border-[#D4A843]/75 shadow-[0_0_0_1px_rgba(212,168,67,0.22)]'
                        : 'border-[#F0ECD8]/[0.16] [@media(hover:hover)]:hover:border-[#D4A843]/75 [@media(hover:hover)]:hover:shadow-[0_0_0_1px_rgba(212,168,67,0.22)]'
                    }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs tabular-nums-strict font-semibold text-[#D4A843]">
                            {stage.num}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0ECD8]">
                            {stage.name}
                          </span>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-[#242219] border border-[#F0ECD8]/10 text-[#D4A843] flex items-center justify-center">
                          <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="font-serif font-normal text-xl text-[#F0ECD8]">
                        {stage.title}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm leading-[1.6] text-[#B5AFA0]">
                        {stage.methodology}
                      </p>

                      <ul className="flex flex-wrap gap-1.5 pt-2">
                        {stage.tools.map((tool) => (
                          <li
                            key={tool}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#242219] border border-[#F0ECD8]/10 text-[#B5AFA0]"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightSurface>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="experience"
          className="scroll-mt-24 mt-24 pt-16 border-t border-[#F0ECD8]/[0.12] space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center">
                <span
                  aria-hidden="true"
                  className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
                />
                <ScrambleText
                  text="04B — EXPERIENCE & EDUCATION"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
                />
              </div>
              <h2
                aria-label="Background and experience."
                className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
              >
                <MaskRise>
                  Background &amp;{' '}
                  <span className="italic font-semibold text-[#D4A843]">
                    experience.
                  </span>
                </MaskRise>
              </h2>
            </div>
          </div>

          <ol className="border-t border-[#F0ECD8]/[0.12] divide-y divide-[#F0ECD8]/[0.12] border-b border-[#F0ECD8]/[0.12]">
            {TIMELINE_RECORDS.map((record, idx) => (
              <motion.li
                key={record.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: MOTION_DURATION,
                  delay: Math.min(idx * MOTION_STAGGER, 0.25),
                  ease: MOTION_EASE,
                }}
                className="py-6 px-3 -mx-3 rounded-lg grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-baseline transition-colors duration-150 [@media(hover:hover)]:hover:bg-[#191710]/70"
              >
                <div className="lg:col-span-3 flex items-center justify-between lg:block">
                  <span className="font-mono text-xs tabular-nums-strict text-[#D4A843] font-semibold">
                    {record.period}
                  </span>
                  <span className="lg:block font-mono text-[10px] uppercase tracking-[0.10em] text-[#B5AFA0] lg:mt-1">
                    {record.location}
                  </span>
                </div>

                <div className="lg:col-span-4 space-y-1">
                  <h3 className="font-serif font-normal text-xl text-[#F0ECD8]">
                    {record.organization}
                  </h3>
                  <p className="font-mono text-xs text-[#F0C060]">
                    {record.role}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="font-sans text-xs sm:text-sm leading-[1.6] text-[#B5AFA0]">
                    {record.summary}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {record.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#242219] border border-[#F0ECD8]/10 text-[#B5AFA0]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
