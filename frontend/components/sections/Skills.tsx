'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Globe,
  Server,
  Sparkles,
  LineChart,
  Database,
  Terminal,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import {
  MaskRise,
  ScrambleText,
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
} from '@/components/motion/KineticPrimitives';

interface SkillDomain {
  id: string;
  num: string;
  title: string;
  shortLabel: string;
  icon: LucideIcon;
  summary: string;
  workflowRole: string;
  items: string[];
}

const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    num: '01',
    title: 'Core Languages',
    shortLabel: 'Languages',
    icon: Code2,
    summary:
      'Clean Python, TypeScript, and C foundations built to stay easy to maintain.',
    workflowRole:
      'Powering everything from typed frontends to low-level systems code.',
    items: ['Python 3.13', 'TypeScript', 'JavaScript', 'C', 'SQL'],
  },
  {
    id: 'frontend',
    num: '02',
    title: 'Frontend Engineering',
    shortLabel: 'Frontend',
    icon: Globe,
    summary:
      'Fast, responsive web apps built with clean components and smooth animations.',
    workflowRole:
      'Turns complex backends into fast, intuitive interfaces across desktop and mobile.',
    items: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    id: 'backend',
    num: '03',
    title: 'Backend & APIs',
    shortLabel: 'Backend',
    icon: Server,
    summary:
      'Clean REST APIs, secure login flows, and dependable server logic.',
    workflowRole:
      'Connects UI actions to databases, auth checks, and background workers reliably.',
    items: ['FastAPI', 'Pydantic v2', 'SQLAlchemy', 'JWT Auth', 'Uvicorn'],
  },
  {
    id: 'ai-agents',
    num: '04',
    title: 'AI & Agents',
    shortLabel: 'AI & Agents',
    icon: Sparkles,
    summary:
      'Document search, custom AI workflows, and practical tool-using agents.',
    workflowRole:
      'Reads uploaded documents, retrieves real context, and outputs verified answers.',
    items: [
      'RAG Pipelines',
      'Multi-Agent Workflows',
      'Tool Calling',
      'Local Ollama',
      'LLM Evals',
    ],
  },
  {
    id: 'data-ml',
    num: '05',
    title: 'Data Science & ML',
    shortLabel: 'Data & ML',
    icon: LineChart,
    summary:
      'Data cleaning, analysis scripts, similarity models, and automated PDF reports.',
    workflowRole:
      'Turns messy spreadsheets and text files into structured insights and models.',
    items: ['Pandas', 'NumPy', 'Scikit-Learn', 'EDA', 'ReportLab'],
  },
  {
    id: 'databases',
    num: '06',
    title: 'Databases & Storage',
    shortLabel: 'Databases',
    icon: Database,
    summary:
      'Structured Postgres and SQLite databases, migrations, and fast search indexing.',
    workflowRole:
      'Keeps application state, CMS content, and search embeddings fast and organized.',
    items: ['NeonDB Postgres', 'SQLite', 'Alembic', 'Vector Indexing'],
  },
  {
    id: 'devops',
    num: '07',
    title: 'DevOps & Linux',
    shortLabel: 'DevOps',
    icon: Terminal,
    summary:
      'Docker setups, Linux environments, and automated API and UI testing.',
    workflowRole:
      'Verifies builds and ships clean deployments without breaking production.',
    items: ['Git / GitHub', 'Docker', 'Ubuntu Linux', 'Pytest', 'Playwright'],
  },
];

type ViewportTier = 'mobile' | 'tablet' | 'desktop';
type ViewMode = 'orbit' | 'all';

export default function Skills() {
  const prefersReduced = useReducedMotion();
  const [stepCount, setStepCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('orbit');
  const [viewportTier, setViewportTier] = useState<ViewportTier>('desktop');

  const total = SKILL_DOMAINS.length;
  const activeIndex = ((stepCount % total) + total) % total;
  const activeDomain = SKILL_DOMAINS[activeIndex] || SKILL_DOMAINS[0];
  const ActiveIcon = activeDomain.icon;

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setViewportTier('mobile');
      } else if (width < 1024) {
        setViewportTier('tablet');
      } else {
        setViewportTier('desktop');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused || viewMode !== 'orbit' || prefersReduced) return;
    const timer = setInterval(() => {
      setStepCount((prev) => prev + 1);
    }, 2100);
    return () => clearInterval(timer);
  }, [isPaused, viewMode, prefersReduced]);

  const handleSelectDomain = (targetIdx: number) => {
    const rawDiff = (targetIdx - activeIndex + total) % total;
    const shortestDelta = rawDiff > total / 2 ? rawDiff - total : rawDiff;
    setStepCount((prev) => prev + shortestDelta);
  };

  const isMobile = viewportTier === 'mobile';
  const isTablet = viewportTier === 'tablet';
  const radius = isMobile ? 116 : isTablet ? 158 : 186;
  const ringDiameter = radius * 2;
  const outerRingDiameter = ringDiameter + (isMobile ? 36 : 56);
  const innerRingDiameter = Math.round(radius * 1.25);
  const orbitRotationDeg = -(stepCount * (360 / total));

  return (
    <section
      id="skills"
      className="py-24 lg:py-32 bg-[#111008] border-t border-[#F0ECD8]/[0.12] relative overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
              />
              <ScrambleText
                text="03 — CORE STACK"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
              />
            </div>
            <h2
              aria-label="The stack behind everything I build."
              className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
            >
              <MaskRise delay={0.05}>The stack behind</MaskRise>
              <MaskRise delay={0.14}>
                <span className="italic font-semibold text-[#D4A843]">
                  everything I build.
                </span>
              </MaskRise>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Skills view mode"
            className="rounded-full border border-[#D4A843]/35 bg-[#14120C] p-1 inline-flex items-center gap-1 self-start md:self-auto"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'orbit'}
              onClick={() => setViewMode('orbit')}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                viewMode === 'orbit'
                  ? 'bg-[#D4A843] text-[#111008] font-medium'
                  : 'text-[#B5AFA0] [@media(hover:hover)]:hover:text-[#F0ECD8]'
              }`}
            >
              Orbit View
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'all'}
              onClick={() => setViewMode('all')}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                viewMode === 'all'
                  ? 'bg-[#D4A843] text-[#111008] font-medium'
                  : 'text-[#B5AFA0] [@media(hover:hover)]:hover:text-[#F0ECD8]'
              }`}
            >
              View All
            </button>
          </div>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
        >
          <AnimatePresence mode="wait">
            {viewMode === 'orbit' ? (
              <motion.div
                key="orbit-mode"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
              >
                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="relative mx-auto flex items-center justify-center select-none w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] lg:w-[450px] lg:h-[450px]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[radial-gradient(circle,rgba(212,168,67,0.16)_0%,transparent_70%)] pointer-events-none"
                  />

                  <div
                    aria-hidden="true"
                    style={{
                      width: outerRingDiameter,
                      height: outerRingDiameter,
                    }}
                    className="absolute rounded-full border border-dashed border-[#D4A843]/18 pointer-events-none"
                  />

                  <div
                    aria-hidden="true"
                    style={{ width: ringDiameter, height: ringDiameter }}
                    className="absolute rounded-full border border-[#D4A843]/35 pointer-events-none"
                  >
                    <span className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
                      <span className="w-7 h-7 rounded-full bg-[#D4A843]/25 blur-[6px]" />
                      <span className="absolute w-2.5 h-2.5 rounded-full bg-[#F0C060] shadow-[0_0_12px_rgba(240,192,96,0.9)]" />
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    style={{
                      width: innerRingDiameter,
                      height: innerRingDiameter,
                    }}
                    className="absolute rounded-full border border-[#F0ECD8]/[0.07] pointer-events-none"
                  />

                  <div className="relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#D4A843]/45 bg-[#12100A]/95 shadow-[0_0_40px_rgba(212,168,67,0.16)] flex flex-col items-center justify-center text-center px-3">
                    <ActiveIcon
                      className="w-5 h-5 sm:w-6 sm:h-6 text-[#F0C060]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] tabular-nums text-[#D4A843] mt-1">
                      {activeDomain.num} / 07
                    </span>
                    <span className="font-serif text-xs sm:text-sm text-[#F0ECD8] leading-tight mt-0.5">
                      {activeDomain.shortLabel}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-[0.18em] text-[#B5AFA0]/70 mt-1">
                      {isPaused || prefersReduced ? 'Paused' : 'Auto'}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: orbitRotationDeg }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.45,
                      ease: MOTION_EASE,
                    }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    {SKILL_DOMAINS.map((domain, idx) => {
                      const NodeIcon = domain.icon;
                      const isActive = idx === activeIndex;
                      const baseAngleDeg = 90 + idx * (360 / total);
                      const rad = (baseAngleDeg * Math.PI) / 180;
                      const x = Number((Math.cos(rad) * radius).toFixed(2));
                      const y = Number((Math.sin(rad) * radius).toFixed(2));

                      return (
                        <div
                          key={domain.id}
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                          }}
                          className={`pointer-events-auto ${
                            isActive ? 'z-20' : 'z-10'
                          }`}
                        >
                          <motion.div
                            animate={{ rotate: -orbitRotationDeg }}
                            transition={{
                              duration: prefersReduced ? 0 : 0.45,
                              ease: MOTION_EASE,
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectDomain(idx)}
                              aria-label={`${domain.num} ${domain.title}`}
                              aria-pressed={isActive}
                              className={`border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                                isMobile
                                  ? 'w-11 h-11 rounded-full flex items-center justify-center'
                                  : 'px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-mono whitespace-nowrap'
                              } ${
                                isActive
                                  ? 'border-[#F0C060] bg-[#1E1A10] text-[#F0ECD8] shadow-[0_0_24px_rgba(212,168,67,0.45)] scale-110'
                                  : 'border-[#D4A843]/35 bg-[#12100A]/95 text-[#B5AFA0] [@media(hover:hover)]:hover:border-[#D4A843]/80 [@media(hover:hover)]:hover:text-[#F0ECD8]'
                              }`}
                            >
                              <NodeIcon
                                size={isMobile ? 16 : 14}
                                strokeWidth={1.6}
                                aria-hidden="true"
                                className={
                                  isActive
                                    ? 'text-[#F0C060] shrink-0'
                                    : 'text-[#D4A843] shrink-0'
                                }
                              />
                              {!isMobile && <span>{domain.shortLabel}</span>}
                            </button>
                          </motion.div>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>

                <div
                  aria-hidden="true"
                  className="mx-auto w-[1px] h-8 sm:h-10 bg-gradient-to-b from-[#F0C060] via-[#D4A843]/60 to-[#D4A843]/20"
                />

                <div
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="max-w-[780px] mx-auto rounded-2xl border border-[#D4A843]/60 bg-[#14120C]/95 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeDomain.id}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced ? undefined : { opacity: 0, y: -10 }
                      }
                      transition={{
                        duration: 0.28,
                        ease: MOTION_EASE,
                      }}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D4A843] tabular-nums">
                          {activeDomain.num} &middot;{' '}
                          {activeDomain.title.toUpperCase()}
                        </span>

                        <div className="inline-flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setStepCount((prev) => prev - 1)}
                            aria-label="Previous skill domain"
                            className="w-9 h-9 rounded-full border border-[#D4A843]/35 bg-[#1A170E] text-[#F0ECD8] inline-flex items-center justify-center transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[#F0C060] [@media(hover:hover)]:hover:text-[#F0C060] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                          >
                            <ChevronLeft
                              size={15}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => setStepCount((prev) => prev + 1)}
                            aria-label="Next skill domain"
                            className="w-9 h-9 rounded-full border border-[#D4A843]/35 bg-[#1A170E] text-[#F0ECD8] inline-flex items-center justify-center transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[#F0C060] [@media(hover:hover)]:hover:text-[#F0C060] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                          >
                            <ChevronRight
                              size={15}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-[28px] text-[#F0ECD8] mt-1 leading-[1.18]">
                        {activeDomain.title}
                      </h3>

                      <p className="font-sans text-sm sm:text-[15px] text-[#B5AFA0] mt-2 leading-relaxed">
                        {activeDomain.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {activeDomain.items.map((item) => (
                          <span
                            key={item}
                            className="px-3.5 py-1.5 rounded-full border border-[#D4A843]/45 bg-[#1A170E] text-xs sm:text-[13px] font-mono text-[#F0ECD8]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#F0ECD8]/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#B5AFA0]">
                        <p className="font-sans leading-relaxed">
                          <span className="text-[#D4A843] font-mono mr-2">
                            In practice:
                          </span>
                          {activeDomain.workflowRole}
                        </p>

                        <div
                          className="inline-flex items-center gap-1.5 shrink-0"
                          aria-label="Skill domain progress"
                        >
                          {SKILL_DOMAINS.map((domain, idx) => {
                            const isDotActive = idx === activeIndex;
                            return (
                              <button
                                key={domain.id}
                                type="button"
                                onClick={() => handleSelectDomain(idx)}
                                aria-label={`Jump to ${domain.title}`}
                                aria-pressed={isDotActive}
                                className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                                  isDotActive
                                    ? 'w-5 bg-[#F0C060]'
                                    : 'w-2 bg-[#D4A843]/35 [@media(hover:hover)]:hover:bg-[#D4A843]/70'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="all-mode"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1040px] mx-auto mt-10"
              >
                {SKILL_DOMAINS.map((domain) => {
                  const DomainIcon = domain.icon;
                  return (
                    <article
                      key={domain.id}
                      className="border border-[#D4A843]/40 bg-[#14120C] rounded-2xl p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-8 h-8 rounded-lg border border-[#D4A843]/35 bg-[#1A170E] text-[#D4A843] inline-flex items-center justify-center shrink-0">
                              <DomainIcon
                                size={15}
                                strokeWidth={1.6}
                                aria-hidden="true"
                              />
                            </span>
                            <div className="min-w-0">
                              <span className="block font-mono text-[10px] tabular-nums text-[#D4A843]">
                                {domain.num}
                              </span>
                              <h3 className="font-serif text-lg font-medium text-[#F0ECD8] leading-snug">
                                {domain.title}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p className="font-sans text-sm text-[#B5AFA0] leading-relaxed">
                          {domain.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {domain.items.map((item) => (
                            <span
                              key={item}
                              className="px-3 py-1 rounded-full border border-[#D4A843]/40 bg-[#1A170E] text-xs font-mono text-[#F0ECD8]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="pt-3 border-t border-[#F0ECD8]/[0.08] font-sans text-xs text-[#B5AFA0]">
                        <span className="text-[#D4A843] font-mono mr-2">
                          In practice:
                        </span>
                        {domain.workflowRole}
                      </p>
                    </article>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
