import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  FolderSearch,
} from 'lucide-react';
import { getProjectBySlug } from '@/lib/api';
import {
  fallbackProjects,
  resolveProjectImage,
  getDefaultEngineeringDecisions,
  getDefaultArchitectureNodes,
  type ProjectItem,
} from '@/lib/data';
import CaseStudyProof from '@/components/projects/CaseStudyProof';
import {
  Button,
  StatusBadge,
  EmptyState,
  NeuralDivider,
} from '@/components/ui/Primitives';

const BASE_URL = 'https://abdulrehman.dev';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateStaticParams() {
  return fallbackProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolved = await Promise.resolve(params);
  const project = await getProjectBySlug(resolved.slug);

  if (!project) {
    return {
      title: 'Case Study Not Found — Abdul Rehman Tahir',
      description: 'The requested engineering case study could not be found.',
    };
  }

  return {
    title: `${project.title} — Engineering Case Study | Abdul Rehman Tahir`,
    description: project.description,
    keywords: [
      ...(project.technologies || project.tech || []),
      project.category,
      'Abdul Rehman Tahir',
      'AR Growth Lab',
      'Engineering Case Study',
    ],
    openGraph: {
      title: `${project.title} — Abdul Rehman Tahir`,
      description: project.description,
      url: `${BASE_URL}/projects/${project.slug}`,
      type: 'article',
    },
    alternates: {
      canonical: `${BASE_URL}/projects/${project.slug}`,
    },
  };
}

function getArchitectureStages(project: ProjectItem): string[] {
  if (project.architecture && project.architecture.includes('->')) {
    return project.architecture
      .split('->')
      .map((stage) => stage.trim())
      .filter(Boolean);
  }
  return [
    'User Interface & Input Layer',
    'Core Processing & Validation',
    'Database & State Storage',
    'Clean Output Delivery',
  ];
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolved = await Promise.resolve(params);
  const project = await getProjectBySlug(resolved.slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] max-w-[1040px] mx-auto px-4 sm:px-6 py-28 flex items-center justify-center">
        <EmptyState
          icon={FolderSearch}
          title="Case study not found"
          description="The engineering record you requested could not be located. Return to Selected Projects to inspect all verified case studies."
          actionLabel="Back to Selected Projects"
          actionHref="/#work"
          className="w-full max-w-lg"
        />
      </main>
    );
  }

  const currentIdx = fallbackProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    fallbackProjects[
      (currentIdx >= 0 ? currentIdx + 1 : 0) % fallbackProjects.length
    ];
  const coverSrc = resolveProjectImage(project);
  const statusLabel = project.status || 'Completed';
  const statusVariant = statusLabel === 'Completed' ? 'success' : 'info';
  const architectureStages = getArchitectureStages(project);
  const techList = project.technologies?.length
    ? project.technologies
    : project.tech || [];
  const outcomesList = project.outcomes?.length
    ? project.outcomes
    : project.outcome
      ? project.outcome
          .split('·')
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
  const contributionsList = project.contributions?.length
    ? project.contributions
    : [project.solution || project.description];
  const featuresList = project.features?.length ? project.features : outcomesList;
  const githubHref =
    project.github_url ?? project.githubUrl ?? 'https://github.com/abdulrehman';
  const liveHref = project.live_url ?? project.liveUrl ?? null;
  const decisions = project.engineeringDecisions?.length
    ? project.engineeringDecisions
    : getDefaultEngineeringDecisions(project);
  const nodes = project.architectureNodes?.length
    ? project.architectureNodes
    : getDefaultArchitectureNodes(project);

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] overflow-x-clip">
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-28 space-y-12 sm:space-y-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            href="/#work"
            className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] transition-colors duration-150 [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
          >
            <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>

          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.10em] text-[var(--text-secondary)]">
            <span>Selected Work</span>
            <span aria-hidden="true" className="text-[var(--accent-primary)]">
              /
            </span>
            <span className="text-[var(--accent-primary)]">{project.slug}</span>
          </div>
        </nav>

        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-primary)] font-semibold">
              {project.category}
            </span>
            <StatusBadge variant={statusVariant} label={statusLabel} />
            {project.year && (
              <span className="font-mono text-xs tabular-nums-strict text-[var(--text-secondary)]">
                {project.year}
              </span>
            )}
          </div>

          <h1 className="font-serif font-normal text-[clamp(2.125rem,4.6vw,3.5rem)] leading-[1.1] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="font-sans text-base sm:text-lg leading-[1.62] text-[var(--text-secondary)] max-w-[65ch] [text-wrap:pretty]">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {githubHref && (
              <Button
                variant="secondary"
                size="md"
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<Github size={15} strokeWidth={1.5} />}
                className="font-mono text-xs uppercase tracking-[0.08em]"
              >
                View Source on GitHub
              </Button>
            )}
            {liveHref && liveHref !== githubHref && (
              <Button
                variant="primary"
                size="md"
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<ExternalLink size={15} strokeWidth={1.5} />}
                className="font-mono text-xs uppercase tracking-[0.08em]"
              >
                Launch Live Demo
              </Button>
            )}
          </div>
        </header>

        <figure className="p-3 rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)]">
          <div className="relative w-full aspect-[16/9] rounded-[var(--radius-inner)] overflow-hidden bg-[var(--bg-recessed)]">
            <Image
              src={coverSrc}
              alt={project.title}
              width={1040}
              height={585}
              priority
              sizes="(max-width: 1040px) 100vw, 1040px"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </figure>

        <section aria-labelledby="section-problem" className="space-y-6">
          <NeuralDivider index="01" label="PROBLEM STATEMENT" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2
              id="section-problem"
              className="lg:col-span-4 font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              The Engineering Problem
            </h2>
            <div className="lg:col-span-8 space-y-6">
              <p className="font-sans text-base leading-[1.65] text-[var(--text-primary)] max-w-[65ch] [text-wrap:pretty]">
                {project.problem}
              </p>

              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                  Core Requirements Addressed
                </span>
                <ul className="space-y-2.5 max-w-[65ch]">
                  {featuresList.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-sans text-sm leading-[1.6] text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0 mt-2"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="section-architecture" className="space-y-6">
          <NeuralDivider index="02" label="SYSTEM ARCHITECTURE" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2
              id="section-architecture"
              className="lg:col-span-4 font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              How It Works
            </h2>
            <div className="lg:col-span-8 space-y-6">
              <p className="font-sans text-base leading-[1.65] text-[var(--text-primary)] max-w-[65ch] [text-wrap:pretty]">
                {project.solution}
              </p>

              <ol className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] border-b">
                {architectureStages.map((stage, idx) => (
                  <li
                    key={stage}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono text-xs tabular-nums-strict text-[var(--accent-primary)] font-semibold shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-[var(--text-primary)]">
                        {stage}
                      </span>
                    </div>
                    {idx < architectureStages.length - 1 && (
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-[var(--accent-primary)] shrink-0"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="section-contributions" className="space-y-6">
          <NeuralDivider index="03" label="PERSONAL CONTRIBUTIONS" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2
              id="section-contributions"
              className="lg:col-span-4 font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              What I Built
            </h2>
            <ol className="lg:col-span-8 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] border-b">
              {contributionsList.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-4"
                >
                  <span className="font-mono text-xs tabular-nums-strict text-[var(--accent-primary)] font-semibold shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="font-sans text-sm sm:text-[15px] leading-[1.62] text-[var(--text-secondary)] max-w-[65ch]">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="section-outcomes" className="space-y-6">
          <NeuralDivider index="04" label="VERIFIED OUTCOMES & STACK" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2
              id="section-outcomes"
              className="lg:col-span-4 font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Verified Outcomes &amp; Stack
            </h2>
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {outcomesList.map((outcome) => (
                  <div
                    key={outcome}
                    className="p-4 rounded-[var(--radius-inner)] bg-[var(--surface-card)] border border-[var(--border-subtle)] flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-[var(--accent-primary)] shrink-0 mt-0.5"
                    />
                    <span className="font-mono text-xs sm:text-[13px] text-[var(--text-primary)] leading-[1.5]">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Technology Stack
                </span>
                <ul className="flex flex-wrap gap-2">
                  {techList.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono text-xs px-3 py-1 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <CaseStudyProof decisions={decisions} nodes={nodes} />

        <footer className="p-6 sm:p-8 rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-primary)]">
              Next Case Study
            </span>
            <h3 className="font-serif font-normal text-2xl text-[var(--text-primary)]">
              {nextProject.title}
            </h3>
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              {nextProject.category} &middot; {nextProject.status}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {githubHref && (
              <Button
                variant="secondary"
                size="sm"
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<Github size={14} strokeWidth={1.5} />}
                className="font-mono text-xs"
              >
                GitHub
              </Button>
            )}
            {liveHref && liveHref !== githubHref && (
              <Button
                variant="secondary"
                size="sm"
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<ExternalLink size={14} strokeWidth={1.5} />}
                className="font-mono text-xs"
              >
                Live Demo
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              href={`/projects/${nextProject.slug}`}
              rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
              className="font-mono text-xs uppercase tracking-[0.08em]"
            >
              Next Project
            </Button>
          </div>
        </footer>
      </div>
    </main>
  );
}
