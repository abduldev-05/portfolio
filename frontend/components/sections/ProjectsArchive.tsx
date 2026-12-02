'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  FolderSearch,
  LayoutGrid,
  Orbit,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { getProjects } from '@/lib/api';
import { fallbackProjects, type ProjectItem } from '@/lib/data';
import ProjectCard from '@/components/ui/ProjectCard';
import ProjectDrawer, {
  type DrawerProject,
} from '@/components/ui/ProjectDrawer';
import { EmptyState } from '@/components/ui/Primitives';
import { MOTION_EASE } from '@/components/motion/KineticPrimitives';

const CATEGORIES = [
  'All',
  'Full Stack & AI',
  'Agentic AI & NLP',
  'Data Science & Algorithms',
  'Systems & Backend',
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];
type ViewMode = 'grid' | 'arc';

export default function ProjectsArchive({
  initialProjects = fallbackProjects,
}: {
  initialProjects?: ProjectItem[];
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeArcIndex, setActiveArcIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<DrawerProject | null>(
    null
  );
  const [drawerTriggerEl, setDrawerTriggerEl] = useState<HTMLElement | null>(
    null
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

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

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) =>
        project.category === activeCategory ||
        project.category.startsWith(activeCategory)
    );
  }, [projects, activeCategory]);

  useEffect(() => {
    setActiveArcIndex(0);
  }, [activeCategory]);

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

  const safeArcIndex = Math.min(
    activeArcIndex,
    Math.max(0, filteredProjects.length - 1)
  );

  const handlePrevArc = () => {
    setActiveArcIndex((prev) =>
      prev <= 0 ? filteredProjects.length - 1 : prev - 1
    );
  };

  const handleNextArc = () => {
    setActiveArcIndex((prev) =>
      prev >= filteredProjects.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <main className="min-h-screen bg-[#111008] pt-28 pb-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#B5AFA0] hover:text-[#F0C060] transition-colors min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]">
                COMPLETE ARCHIVE
              </span>
            </div>

            <h1 className="font-serif font-bold text-[36px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]">
              All Engineering{' '}
              <span className="italic font-semibold text-[#D4A843]">
                Projects.
              </span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#B5AFA0] leading-[1.65] max-w-[60ch]">
              Web apps, document search tools, interactive visualizers, and
              systems projects built by Abdul Rehman at AR Growth Lab.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[42px] px-4 rounded-lg border font-mono text-xs uppercase tracking-[0.10em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                    isSelected
                      ? 'bg-[#D4A843] border-[#D4A843] text-[#111008] font-semibold'
                      : 'bg-[#18160F] border-[#F0ECD8]/[0.16] text-[#B5AFA0] hover:text-[#F0ECD8] hover:border-[#D4A843]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Toggle archive layout"
            className="inline-flex items-center p-1 rounded-xl bg-[#18160F]/75 backdrop-blur-md border border-[#D4A843]/40 shadow-[0_8px_24px_rgba(0,0,0,0.35)] self-start sm:self-auto"
          >
            <button
              type="button"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`min-h-[36px] px-3 rounded-lg font-mono text-[11px] uppercase tracking-[0.10em] inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                viewMode === 'grid'
                  ? 'bg-[#D4A843] text-[#111008] font-semibold'
                  : 'text-[#B5AFA0] hover:text-[#F0ECD8]'
              }`}
            >
              <LayoutGrid size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'arc'}
              onClick={() => setViewMode('arc')}
              className={`min-h-[36px] px-3 rounded-lg font-mono text-[11px] uppercase tracking-[0.10em] inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                viewMode === 'arc'
                  ? 'bg-[#D4A843] text-[#111008] font-semibold'
                  : 'text-[#B5AFA0] hover:text-[#F0ECD8]'
              }`}
            >
              <Orbit size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Arc View</span>
            </button>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <EmptyState
            icon={FolderSearch}
            title="No matching case studies"
            description={`No projects matched "${activeCategory}". Reset the category filter to view all verified engineering case studies.`}
            actionLabel="Show All Projects"
            onAction={() => setActiveCategory('All')}
          />
        ) : (
          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key="grid-view"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
              >
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.slug || project.id}
                    project={project}
                    index={idx}
                    onInspect={handleInspect}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="arc-view"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: MOTION_EASE }}
                className="space-y-8"
              >
                <div className="relative h-[500px] sm:h-[540px] w-full overflow-hidden flex items-center justify-center">
                  {filteredProjects.map((project, idx) => {
                    const offset = idx - safeArcIndex;
                    const absOffset = Math.abs(offset);
                    if (absOffset > 2) return null;
                    const isCenter = offset === 0;
                    const rotateDeg = offset * 6;
                    const translateY = absOffset * 22;
                    const translateX = offset * 280;
                    const scale = isCenter
                      ? 1
                      : Math.max(0.8, 1 - absOffset * 0.1);
                    const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.4;

                    return (
                      <motion.div
                        key={project.slug || project.id}
                        initial={false}
                        animate={{
                          x: translateX,
                          y: translateY,
                          rotate: rotateDeg,
                          scale,
                          opacity,
                        }}
                        transition={
                          prefersReduced
                            ? { duration: 0.15 }
                            : { type: 'spring', stiffness: 280, damping: 28 }
                        }
                        style={{
                          zIndex: 20 - absOffset,
                        }}
                        onClick={() => {
                          if (!isCenter) setActiveArcIndex(idx);
                        }}
                        className={`absolute w-[310px] sm:w-[420px] ${
                          isCenter ? '' : 'cursor-pointer'
                        }`}
                      >
                        <div
                          className={
                            isCenter ? '' : 'pointer-events-none select-none'
                          }
                        >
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

                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrevArc}
                    aria-label="Previous project in arc"
                    className="w-11 h-11 rounded-xl bg-[#18160F]/80 backdrop-blur-md border border-[#D4A843]/40 text-[#F0ECD8] hover:border-[#F0C060] hover:text-[#F0C060] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                  >
                    <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#18160F]/80 backdrop-blur-md border border-[#F0ECD8]/12">
                    <span className="font-mono text-xs tabular-nums-strict text-[#D4A843] font-semibold">
                      {String(safeArcIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-xs text-[#B5AFA0]">/</span>
                    <span className="font-mono text-xs tabular-nums-strict text-[#B5AFA0]">
                      {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleNextArc}
                    aria-label="Next project in arc"
                    className="w-11 h-11 rounded-xl bg-[#18160F]/80 backdrop-blur-md border border-[#D4A843]/40 text-[#F0ECD8] hover:border-[#F0C060] hover:text-[#F0C060] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                  >
                    <ChevronRight
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={handleCloseDrawer}
        returnFocusTo={drawerTriggerEl}
      />
    </main>
  );
}
