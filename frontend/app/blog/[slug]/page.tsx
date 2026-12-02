import { cache } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getBlogPosts } from '@/lib/api';
import BlogPostContent from '@/components/blog/BlogPostContent';
import { fallbackBlogPosts, BlogPostItem } from '@/lib/data';
import { EmptyState } from '@/components/ui/Primitives';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const BASE_URL = 'https://abdulrehman.dev';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const getBlogPostCached = cache(
  async (slug: string): Promise<BlogPostItem | undefined> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${API_BASE}/blog/slug/${slug}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
        signal: controller.signal,
      }).finally(() => clearTimeout(timer));
      if (res.ok) {
        const data = await res.json();
        if (data?.data) return data.data;
      }
    } catch {}
    return fallbackBlogPosts.find((p) => p.slug === slug);
  }
);

export async function generateMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await Promise.resolve(params);
  const post = await getBlogPostCached(resolvedParams.slug);

  if (!post) {
    return {
      title: 'Article Not Found — Abdul Rehman Tahir',
      description: 'The requested article could not be found.',
      robots: { index: false, follow: false },
    };
  }

  const tags: string[] = Array.isArray(post.tags) ? post.tags : [];
  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toISOString()
    : undefined;

  return {
    title: `${post.title} — Abdul Rehman Tahir`,
    description: post.excerpt,
    keywords: [
      ...tags,
      'Abdul Rehman Tahir',
      'AR Growth Lab',
      'Web Development',
      'Data Science',
      'Pakistan',
    ],
    authors: [{ name: 'Abdul Rehman Tahir', url: BASE_URL }],
    creator: 'Abdul Rehman Tahir',
    openGraph: {
      type: 'article',
      url: `${BASE_URL}/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      siteName: 'Abdul Rehman Tahir — AR Growth Lab',
      publishedTime: publishedDate,
      authors: ['Abdul Rehman Tahir'],
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      creator: '@abdulrehman_dev',
    },
    alternates: {
      canonical: `${BASE_URL}/blog/${post.slug}`,
    },
  };
}

function BlogPostJsonLd({ post }: { post: BlogPostItem & { updatedAt?: string } }) {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Person',
      name: 'Abdul Rehman Tahir',
      url: 'https://abdulrehman.dev',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AR Growth Lab',
      logo: {
        '@type': 'ImageObject',
        url: 'https://abdulrehman.dev/images/profile.jpg',
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://abdulrehman.dev/blog/${post.slug}`,
    },
    keywords: Array.isArray(post.tags) ? post.tags.join(', ') : '',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
    />
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolvedParams = await Promise.resolve(params);
  const post = await getBlogPostCached(resolvedParams.slug);

  let morePosts: BlogPostItem[] = [];
  try {
    const res = await getBlogPosts(1);
    const list: BlogPostItem[] = Array.isArray(res?.data)
      ? res.data
      : fallbackBlogPosts;
    morePosts = list
      .filter((p: BlogPostItem) => p.slug !== resolvedParams.slug)
      .slice(0, 3);
  } catch {
    morePosts = fallbackBlogPosts
      .filter((p: BlogPostItem) => p.slug !== resolvedParams.slug)
      .slice(0, 3);
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] flex items-center justify-center px-4 py-28">
        <EmptyState
          icon={BookOpen}
          title="Article not found"
          description="The publication you requested may have been archived or moved."
          actionLabel="Back to Publications"
          actionHref="/blog"
          className="w-full max-w-lg"
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-24">
      <BlogPostJsonLd post={post} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mb-16">
        <BlogPostContent post={post} />
      </div>

      {morePosts.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 mt-16 pt-12 border-t border-[var(--border-subtle)] space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif font-normal text-2xl sm:text-3xl text-[var(--text-primary)]">
                More Engineering Research
              </h2>
              <p className="font-sans text-sm text-[var(--text-secondary)] mt-1">
                Continue reading technical guides and architecture analyses.
              </p>
            </div>
            <Link
              href="/blog"
              className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.10em] text-[var(--accent-primary)] transition-colors [@media(hover:hover)]:hover:text-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
            >
              <span>All Articles</span>
              <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {morePosts.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="group rounded-[var(--radius-card)] p-6 bg-[var(--surface-card)] border border-[var(--border-subtle)] transition-colors duration-200 [@media(hover:hover)]:hover:border-[var(--border-accent)] flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags?.slice(0, 2).map((tg) => (
                      <span
                        key={tg}
                        className="font-mono text-[10px] text-[var(--accent-primary)] px-2 py-0.5 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
                      >
                        {tg}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif font-normal text-lg text-[var(--text-primary)] leading-[1.2] transition-colors [@media(hover:hover)]:group-hover:text-[var(--accent-hover)]">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs leading-[1.6] text-[var(--text-secondary)] line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-xs text-[var(--text-secondary)]">
                  <span className="tabular-nums-strict text-[var(--accent-primary)]">
                    {item.readTime || 8} min read
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--text-primary)] font-medium">
                    <span>Read</span>
                    <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
