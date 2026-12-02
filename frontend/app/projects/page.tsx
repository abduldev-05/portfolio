import type { Metadata } from 'next';
import { getProjects } from '@/lib/api';
import { fallbackProjects } from '@/lib/data';
import ProjectsArchive from '@/components/sections/ProjectsArchive';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'All Engineering Projects — Case Studies Archive',
  description:
    'Explore all production AI systems, Next.js 16 web platforms, FastAPI backends, data science tools, and systems engineering projects by Abdul Rehman.',
  alternates: {
    canonical: 'https://abdulrehman.dev/projects',
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects().catch(() => fallbackProjects);
  const resolved = projects.length > 0 ? projects : fallbackProjects;

  return <ProjectsArchive initialProjects={resolved} />;
}
