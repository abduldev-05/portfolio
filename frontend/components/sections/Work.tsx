'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjects } from '@/lib/api';
import { fallbackProjects, type ProjectItem } from '@/lib/data';
import ProjectCard from '@/components/ui/ProjectCard';
import ProjectDrawer, {
  type DrawerProject,
} from '@/components/ui/ProjectDrawer';
import {
  MaskRise,
  ScrambleText,
  MOTION_DURATION,
  MOTION_EASE,
} from '@/components/motion/KineticPrimitives';

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (total > 2) {
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
  }
  return offset;
}

export default function Work() {
  const [projects, setProjects] = useState<ProjectItem[]>(fallbackProjects);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<
    'mobile' | 'tablet' | 'laptop' | 'desktop'
  >('desktop');
  const [selectedProject, setSelectedProject] = useState<DrawerProject | null>(
    null
  );
  const [drawerTriggerEl, setDrawerTriggerEl] = useState<HTMLElement | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setViewportMode('mobile');
      } else if (width < 1024) {
        setViewportMode('tablet');
      } else if (width < 1280) {
        setViewportMode('laptop');
      } else {
        setViewportMode('desktop');
      }
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    let isMounted = true;
    getProjects()
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleOpenDrawer = (event: Event) => {
      const custom = event as CustomEvent<{ slug?: string }>;
      const targetSlug = custom.detail?.slug;
      if (!targetSlug) return;
      const found =
        projects.find((p) => p.slug === targetSlug) ||
        fallbackProjects.find((p) => p.slug === targetSlug);
      if (found) {
        setDrawerTriggerEl(document.activeElement as HTMLElement | null);
        setSelectedProject(found);
      }
    };

    window.addEventListener('open-project-drawer', handleOpenDrawer);
    return () => {
      window.removeEventListener('open-project-drawer', handleOpenDrawer);
    };
  }, [projects]);

  const handleInspect = useCallback(
    (project: ProjectItem, triggerEl?: HTMLElement | null) => {
      setDrawerTriggerEl(triggerEl || null);
      setSelectedProject(project);
    },
    []
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const totalProjects = projects.length;
  const safeActiveIndex =
    totalProjects > 0
      ? ((activeIndex % totalProjects) + totalProjects) % totalProjects
      : 0;

  const handlePrev = useCallback(() => {
    if (totalProjects <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
  }, [totalProjects]);

  const handleNext = useCallback(() => {
    if (totalProjects <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalProjects);
  }, [totalProjects]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50) {
      handleNext();
    } else if (info.offset.x > 50) {
      handlePrev();
    }
  };

  const isMobile = viewportMode === 'mobile';
  const isTablet = viewportMode === 'tablet';
  const isLaptop = viewportMode === 'laptop';

  const displayProjects = useMemo(
    () =>
      projects.map((project) => ({
        ...project,
        description: (project.description || '').replace(/\s+\?\s+/g, ' — '),
        problem: (project.problem || '').replace(/\s+\?\s+/g, ' — '),
      })),
    [projects]
  );

  return (
    <section
      id="work"
      className="pt-24 sm:pt-28 pb-28 md:pb-24 lg:py-32 bg-[#111008] border-t border-[#F0ECD8]/[0.12] relative overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="space-y-4">
          <div className="flex items-center">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
            />
            <ScrambleText
              text="02 — SELECTED WORK"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
            />
          </div>
          <h2
            aria-label="Selected projects I've built."
            className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
          >
            <MaskRise delay={0.05}>Selected projects</MaskRise>
            <MaskRise delay={0.1}>
              <span className="italic font-semibold text-[#D4A843]">
                I&apos;ve built.
              </span>
            </MaskRise>
          </h2>
        </div>

        <div className="relative w-full h-[390px] sm:h-[430px] lg:h-[460px] flex items-center justify-center overflow-hidden mt-4 mb-4 select-none">
          {displayProjects.map((project, idx) => {
            const offset = getCircularOffset(idx, safeActiveIndex, totalProjects);
            const absOffset = Math.abs(offset);
            const maxVisible = totalProjects <= 4 ? 1 : 2;
            const isHidden = absOffset > maxVisible;

            const isCenter = offset === 0;
            const step = isMobile
              ? 210
              : isTablet
                ? 220
                : isLaptop
                  ? 280
                  : 330;
            const x = offset * step;
            const y = absOffset * 24;
            const rotate = offset * 7;
            const scale = isHidden
              ? 0.78
              : isCenter
                ? 1
                : absOffset === 1
                  ? 0.88
                  : 0.78;
            const opacity = isHidden
              ? 0
              : isCenter
                ? 1
                : absOffset === 1
                  ? 0.58
                  : 0.28;
            const zIndex = isHidden ? 0 : 30 - absOffset * 10;
            const isSideClickable = !isHidden && absOffset === 1;

            return (
              <motion.div
                key={project.slug || project.id}
                drag={isCenter && !prefersReduced ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                initial={false}
                animate={{
                  x,
                  y,
                  rotate,
                  scale,
                  opacity,
                }}
                transition={
                  prefersReduced
                    ? { duration: 0.15 }
                    : { duration: MOTION_DURATION, ease: MOTION_EASE }
                }
                style={{
                  zIndex,
                  pointerEvents: isHidden ? 'none' : 'auto',
                }}
                aria-hidden={isHidden ? true : undefined}
                onClick={() => {
                  if (isSideClickable) setActiveIndex(idx);
                }}
                className={`absolute w-[285px] sm:w-[340px] lg:w-[380px] rounded-xl border ${
                  isCenter
                    ? 'cursor-grab active:cursor-grabbing border-[#D4A843]/85 shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                    : isSideClickable
                      ? 'cursor-pointer border-transparent'
                      : 'border-transparent'
                }`}
              >
                <div className={isCenter ? '' : 'pointer-events-none'}>
                  <ProjectCard
                    project={project}
                    index={idx}
                    onInspect={handleInspect}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="relative z-50 flex items-center justify-center gap-4 mt-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="relative z-50 w-11 h-11 rounded-full bg-[#18160F]/85 backdrop-blur-md border border-[#D4A843]/45 hover:border-[#F0C060] text-[#F0ECD8] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#18160F]/85 backdrop-blur-md border border-[#D4A843]/30">
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Select featured project"
            >
              {projects.map((project, idx) => {
                const isActive = idx === safeActiveIndex;
                return (
                  <button
                    key={project.slug || project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${project.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                      isActive
                        ? 'w-7 bg-[#D4A843]'
                        : 'w-2 bg-[#F0ECD8]/25 hover:bg-[#F0ECD8]/50'
                    }`}
                  />
                );
              })}
            </div>
            <span className="font-mono text-xs tabular-nums-strict text-[#B5AFA0]">
              <span className="text-[#D4A843] font-semibold">
                {String(safeActiveIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(totalProjects).padStart(2, '0')}
            </span>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="relative z-50 w-11 h-11 rounded-full bg-[#18160F]/85 backdrop-blur-md border border-[#D4A843]/45 hover:border-[#F0C060] text-[#F0ECD8] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-40 mt-6 flex flex-col items-center justify-center gap-3 text-center">
          <Link
            href="/projects"
            className="bg-[#D4A843] hover:bg-[#F0C060] text-[#111008] font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] px-8 py-4 rounded-lg inline-flex items-center gap-3 shadow-[0_10px_30px_rgba(212,168,67,0.22)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111008]"
          >
            <span>Explore More Projects</span>
            <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={handleCloseDrawer}
        returnFocusTo={drawerTriggerEl}
      />
    </section>
  );
}
