'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Eye } from 'lucide-react';
import { resolveProjectImage, type ProjectItem } from '@/lib/data';

export interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  onInspect?: (project: ProjectItem, triggerEl?: HTMLElement | null) => void;
}

export default function ProjectCard({
  project,
  onInspect,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  const coverSrc = resolveProjectImage(project);
  const techList = project.technologies?.length
    ? project.technologies
    : project.tech || [];

  return (
    <article className="group rounded-xl bg-[#18160F] border border-[#F0ECD8]/[0.14] hover:border-[#D4A843]/60 overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
      <div>
        <div className="relative h-[145px] sm:h-[175px] w-full overflow-hidden bg-[#111008] border-b border-[#F0ECD8]/[0.08]">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="block relative w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            {!imgError ? (
              <Image
                src={coverSrc}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                onError={() => setImgError(true)}
                className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 bg-[#111008] text-center">
                <span className="font-serif font-bold text-xl text-[#F0ECD8]">
                  {project.title}
                </span>
              </div>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(17, 16, 8, 0.72) 0%, rgba(17, 16, 8, 0.12) 45%, transparent 100%)',
              }}
            />
          </Link>

          <span className="pointer-events-none absolute top-3.5 left-3.5 bg-[#111008]/85 border border-[#D4A843]/35 text-[#D4A843] font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md">
            {project.category}
          </span>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          <Link
            href={`/projects/${project.slug}`}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded"
          >
            <h3 className="font-serif font-bold text-lg sm:text-[21px] leading-[1.2] text-[#F0ECD8] group-hover:text-[#F0C060] transition-colors line-clamp-2">
              {project.title}
            </h3>
          </Link>

          <p className="text-xs sm:text-[13px] text-[#B5AFA0] leading-relaxed mt-1.5 line-clamp-2 font-sans">
            {project.description || project.problem}
          </p>

          {techList.length > 0 && (
            <ul
              aria-label={`${project.title} stack`}
              className="flex flex-wrap gap-1.5 mt-3"
            >
              {techList.slice(0, 3).map((tech) => (
                <li
                  key={tech}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#242219] border border-[#F0ECD8]/10 text-[#F0ECD8]/85"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-[#F0ECD8]/[0.08] bg-[#14120C] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={(e) => onInspect?.(project, e.currentTarget)}
          className="whitespace-nowrap text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.1em] text-[#B5AFA0] hover:text-[#F0ECD8] min-h-[36px] inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded px-1"
        >
          <Eye size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Quick Preview</span>
        </button>

        <Link
          href={`/projects/${project.slug}`}
          className="whitespace-nowrap text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-[#D4A843] hover:text-[#F0C060] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded px-1 min-h-[36px]"
        >
          <span>Case Study</span>
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
