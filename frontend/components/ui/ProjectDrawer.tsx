'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import { X, ExternalLink, Github, ArrowRight } from 'lucide-react';
import { resolveProjectImage, type ProjectItem } from '@/lib/data';
import {
  MOTION_EASE,
  MOTION_DURATION,
  SCROLL_SPRING,
} from '@/components/motion/KineticPrimitives';

export type DrawerProject = ProjectItem;

type ReactionKey = 'architecture' | 'performance' | 'aiSystem';

type ReactionCounts = Record<ReactionKey, number>;

const DEFAULT_REACTIONS: ReactionCounts = {
  architecture: 0,
  performance: 0,
  aiSystem: 0,
};

const REACTION_ITEMS: { key: ReactionKey; emoji: string; label: string }[] = [
  { key: 'architecture', emoji: '🔥', label: 'Architecture' },
  { key: 'performance', emoji: '⚡', label: 'Performance' },
  { key: 'aiSystem', emoji: '🧠', label: 'AI System' },
];

export default function ProjectDrawer({
  project,
  onClose,
  returnFocusTo,
}: {
  project: DrawerProject | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}) {
  const pathname = usePathname();
  const openedPathnameRef = useRef<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [reactions, setReactions] = useState<ReactionCounts>(DEFAULT_REACTIONS);
  const [poppedKey, setPoppedKey] = useState<ReactionKey | null>(null);

  useEffect(() => {
    if (!project) {
      openedPathnameRef.current = null;
      return;
    }
    if (openedPathnameRef.current === null) {
      openedPathnameRef.current = pathname;
      return;
    }
    if (openedPathnameRef.current !== pathname) {
      openedPathnameRef.current = null;
      onClose();
    }
  }, [pathname, project, onClose]);

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    if (!project) return;
    try {
      const stored = window.localStorage.getItem(
        `ar-portfolio-reactions-${project.slug}`
      );
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ReactionCounts>;
        setReactions({
          architecture: Number(parsed.architecture) || 0,
          performance: Number(parsed.performance) || 0,
          aiSystem: Number(parsed.aiSystem) || 0,
        });
      } else {
        setReactions(DEFAULT_REACTIONS);
      }
    } catch {
      setReactions(DEFAULT_REACTIONS);
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      returnFocusTo || (document.activeElement as HTMLElement | null);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose, returnFocusTo]);

  const handleReact = (key: ReactionKey) => {
    if (!project) return;
    setPoppedKey(key);
    setReactions((prev) => {
      const next: ReactionCounts = {
        ...prev,
        [key]: prev[key] + 1,
      };
      try {
        window.localStorage.setItem(
          `ar-portfolio-reactions-${project.slug}`,
          JSON.stringify(next)
        );
      } catch {}
      return next;
    });
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (isMobile && info.offset.y > 110) {
      onClose();
    } else if (!isMobile && info.offset.x > 110) {
      onClose();
    }
  };

  const coverSrc = project ? resolveProjectImage(project) : '';
  const techList = project?.technologies?.length
    ? project.technologies
    : project?.tech || [];
  const outcomesList = project?.outcomes?.length
    ? project.outcomes
    : project?.outcome
      ? project.outcome
          .split('·')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
  const githubHref = project?.github_url ?? project?.githubUrl ?? null;
  const liveHref = project?.live_url ?? project?.liveUrl ?? null;

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[80] flex justify-end items-end md:items-stretch">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: MOTION_DURATION, ease: MOTION_EASE },
            }}
            transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#0B0A07]/80 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            drag={prefersReduced ? false : isMobile ? 'y' : 'x'}
            dragConstraints={
              isMobile ? { top: 0, bottom: 0 } : { left: 0, right: 0 }
            }
            dragElastic={
              isMobile ? { top: 0, bottom: 0.45 } : { left: 0, right: 0.45 }
            }
            onDragEnd={handleDragEnd}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : isMobile
                  ? { y: '100%', x: 0 }
                  : { x: '100%', y: 0 }
            }
            animate={{
              x: 0,
              y: 0,
              opacity: 1,
              transition: prefersReduced
                ? { duration: 0.15 }
                : { type: 'spring', ...SCROLL_SPRING },
            }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : isMobile
                  ? {
                      y: '100%',
                      transition: {
                        duration: MOTION_DURATION,
                        ease: MOTION_EASE,
                      },
                    }
                  : {
                      x: '100%',
                      transition: {
                        duration: MOTION_DURATION,
                        ease: MOTION_EASE,
                      },
                    }
            }
            className={
              isMobile
                ? 'fixed inset-x-0 bottom-0 z-[80] w-full max-h-[92vh] rounded-t-2xl bg-[#14120C] border-t border-[#D4A843]/40 shadow-2xl flex flex-col'
                : 'fixed inset-y-0 right-0 z-[80] w-full max-w-2xl bg-[#14120C] border-l border-[#D4A843]/30 shadow-2xl flex flex-col'
            }
          >
            {isMobile && (
              <div
                aria-hidden="true"
                className="w-full flex justify-center pt-2.5 pb-1 bg-[#14120C] rounded-t-2xl shrink-0"
              >
                <span className="w-10 h-1 rounded-full bg-[#F0ECD8]/25" />
              </div>
            )}

            <div className="sticky top-0 z-20 px-5 sm:px-8 py-4 bg-[#14120C] border-b border-[#F0ECD8]/10 flex items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A843]">
                  {project.category}
                  {project.year ? ` · ${project.year}` : ''}
                </span>
                <h2
                  id="drawer-project-title"
                  className="font-serif font-bold text-2xl sm:text-[28px] leading-[1.15] tracking-[-0.02em] text-[#F0ECD8]"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="w-11 h-11 shrink-0 rounded-lg border border-[#F0ECD8]/15 bg-[#242219] text-[#F0ECD8] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer hover:border-[#D4A843]/70 hover:text-[#F0C060] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
              <motion.div
                layoutId={`project-media-${project.slug}`}
                initial={prefersReduced ? false : { scale: 0.96 }}
                animate={{ scale: 1 }}
                transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                className="relative aspect-[16/9] w-full rounded-lg overflow-hidden border border-[#F0ECD8]/12 bg-[#111008]"
              >
                {coverSrc && (
                  <Image
                    src={coverSrc}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover object-center"
                  />
                )}
              </motion.div>

              <section className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/12 p-5 space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A843] font-semibold">
                  The Problem
                </h3>
                <p className="font-sans text-sm leading-[1.65] text-[#B5AFA0]">
                  {project.problem || project.description}
                </p>
              </section>

              <section className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/12 p-5 space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A843] font-semibold">
                  Architecture &amp; Solution
                </h3>
                <p className="font-sans text-sm leading-[1.65] text-[#B5AFA0]">
                  {project.solution || project.description}
                </p>
                {project.architecture && (
                  <p className="font-mono text-xs text-[#F0C060] bg-[#111008] border border-[#D4A843]/25 rounded-lg px-3 py-2 mt-2">
                    {project.architecture}
                  </p>
                )}
              </section>

              {outcomesList.length > 0 && (
                <section className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/12 p-5 space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A843] font-semibold">
                    Verified Outcomes
                  </h3>
                  <ul className="space-y-2.5">
                    {outcomesList.map((out) => (
                      <li
                        key={out}
                        className="flex items-start gap-3 font-sans text-sm leading-[1.55] text-[#F0ECD8]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#D4A843] mt-2 shrink-0"
                        />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {techList.length > 0 && (
                <section className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/12 p-5 space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4A843] font-semibold">
                    Full Technology Stack
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {techList.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#242219] border border-[#F0ECD8]/12 text-[#F0ECD8]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className="px-4 sm:px-8 pt-3 pb-4 border-t border-[#F0ECD8]/10 bg-[#111008] space-y-3">
              <div
                aria-label="Project reactions"
                className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1.5 rounded-xl bg-[#18160F]/90 backdrop-blur-md border border-[#D4A843]/30"
              >
                {REACTION_ITEMS.map((item) => {
                  const count = reactions[item.key];
                  const isPopped = poppedKey === item.key;
                  return (
                    <motion.button
                      key={item.key}
                      type="button"
                      onClick={() => handleReact(item.key)}
                      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                      className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#242219] border border-[#F0ECD8]/10 hover:border-[#D4A843]/55 text-xs font-mono text-[#F0ECD8] inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                    >
                      <span aria-hidden="true">{item.emoji}</span>
                      <span>{item.label}</span>
                      <motion.span
                        key={`${item.key}-${count}`}
                        initial={
                          isPopped && !prefersReduced
                            ? { scale: 1.4, color: '#F0C060' }
                            : false
                        }
                        animate={{ scale: 1, color: '#D4A843' }}
                        transition={{
                          type: 'spring',
                          stiffness: 500,
                          damping: 20,
                        }}
                        className="tabular-nums-strict font-semibold text-[#D4A843] ml-0.5"
                      >
                        {count}
                      </motion.span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="min-h-[44px] px-5 rounded-lg bg-[#D4A843] hover:bg-[#F0C060] text-[#111008] font-mono text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  {githubHref && (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 rounded-lg bg-[#242219] border border-[#F0ECD8]/15 text-[#F0ECD8] font-mono text-xs inline-flex items-center gap-1.5 hover:border-[#D4A843]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                    >
                      <Github size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {liveHref && liveHref !== githubHref && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 rounded-lg bg-[#242219] border border-[#F0ECD8]/15 text-[#F0ECD8] font-mono text-xs inline-flex items-center gap-1.5 hover:border-[#D4A843]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                    >
                      <ExternalLink
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
