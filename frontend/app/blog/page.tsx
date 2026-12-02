import { Suspense } from 'react';
import type { Metadata } from 'next';
import BlogClient from './BlogClient';
import BlogLoading from './loading';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Engineering Notes, Experiments & Technical Write-Ups — Abdul Rehman',
  description:
    'Technical research notes, experiments, and architectural analyses by Abdul Rehman on Agentic AI, Data Science pipelines, and production Next.js platforms.',
  keywords: [
    'Engineering Notes',
    'AI Systems Research',
    'Data Science Articles',
    'Next.js 16 Architecture',
    'LangChain Multi-Agent',
    'Abdul Rehman Blog',
    'AR Growth Lab',
  ],
  openGraph: {
    title: 'Engineering Notes, Experiments & Technical Write-Ups — Abdul Rehman',
    description:
      'Technical research notes, experiments, and architectural analyses on Agentic AI, Data Science, and Full-Stack Engineering.',
    url: 'https://abdulrehman.dev/blog',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Abdul Rehman Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Notes — Abdul Rehman',
    description: 'Technical notes on AI, Data Science, and Full-Stack Systems.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://abdulrehman.dev/blog',
  },
};

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogClient />
    </Suspense>
  );
}
