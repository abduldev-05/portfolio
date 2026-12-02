'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Share2,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/Primitives';

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  tags: string[];
  publishedAt: string;
  views: number;
  readTime: number;
}

export default function BlogPostContent({ post }: { post: Post }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(
          Math.min(100, Math.max(0, (window.scrollY / total) * 100))
        );
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyArticleLink = () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : `https://abdulrehman.dev/blog/${post.slug}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleNativeShare = async () => {
    const url =
      typeof window !== 'undefined'
        ? window.location.href
        : `https://abdulrehman.dev/blog/${post.slug}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url,
        });
        return;
      } catch {}
    }
    handleCopyArticleLink();
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent-primary)] z-[70] pointer-events-none origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
        <Link
          href="/blog"
          className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] transition-colors [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to Publications</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyArticleLink}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-[var(--radius-control)] bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            {copiedLink ? (
              <>
                <Check
                  size={13}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[var(--status-success)]"
                />
                <span className="text-[var(--status-success)]">Copied</span>
              </>
            ) : (
              <>
                <Copy
                  size={13}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[var(--accent-primary)]"
                />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-[var(--radius-control)] bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            <Share2
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[var(--accent-primary)]"
            />
            <span>Share</span>
          </button>
        </div>
      </div>

      <header className="mb-10 space-y-5">
        <div className="flex flex-wrap gap-2">
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] uppercase tracking-[0.10em] text-[var(--accent-primary)] px-2.5 py-1 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-serif font-normal text-[clamp(1.875rem,4.2vw,3.125rem)] leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
          {post.title}
        </h1>

        <p className="font-sans text-base sm:text-lg leading-[1.62] text-[var(--text-secondary)] max-w-[65ch] [text-wrap:pretty]">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6 border-b border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center gap-3 tabular-nums-strict">
            <span>
              {post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })
                : ''}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-primary)]">
              <BookOpen size={13} strokeWidth={1.5} aria-hidden="true" />
              <span>{post.readTime} min read</span>
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{post.views} views</span>
          </div>

          <span className="text-[var(--accent-primary)]">
            Abdul Rehman &middot; AR Growth Lab
          </span>
        </div>
      </header>

      <article
        className="prose prose-sm sm:prose-base md:prose-lg max-w-none break-words
          prose-headings:font-serif prose-headings:font-normal prose-headings:text-[var(--text-primary)] prose-headings:mt-8 prose-headings:mb-4
          prose-h2:text-xl sm:prose-h2:text-2xl prose-h2:border-b prose-h2:border-[var(--border-subtle)] prose-h2:pb-3
          prose-h3:text-lg sm:prose-h3:text-xl prose-h3:text-[var(--accent-hover)]
          prose-p:text-[var(--text-secondary)] prose-p:leading-[1.75] prose-p:mb-5 prose-p:font-sans prose-p:max-w-[66ch]
          prose-a:text-[var(--accent-primary)] prose-a:no-underline hover:prose-a:underline hover:prose-a:text-[var(--accent-hover)]
          prose-strong:text-[var(--text-primary)]
          prose-code:text-[var(--accent-hover)] prose-code:bg-[var(--surface-card)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-xs prose-code:border prose-code:border-[var(--border-subtle)]
          prose-pre:bg-[var(--bg-recessed)] prose-pre:text-[var(--text-primary)] prose-pre:border prose-pre:border-[var(--border-subtle)] prose-pre:rounded-[var(--radius-inner)] prose-pre:p-4 prose-pre:overflow-x-auto
          prose-blockquote:border-l-[var(--accent-primary)] prose-blockquote:border-l-2 prose-blockquote:text-[var(--text-primary)] prose-blockquote:italic prose-blockquote:bg-[var(--surface-card)] prose-blockquote:border prose-blockquote:border-[var(--border-subtle)] prose-blockquote:rounded-r-[var(--radius-inner)] prose-blockquote:py-3 prose-blockquote:px-4
          prose-ul:text-[var(--text-secondary)] prose-ol:text-[var(--text-secondary)]
          prose-li:marker:text-[var(--accent-primary)] prose-li:mb-2
          prose-hr:border-[var(--border-subtle)]"
        dangerouslySetInnerHTML={{
          __html: post.content || `<p>${post.excerpt}</p>`,
        }}
      />

      <div className="mt-14 p-6 sm:p-8 rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold">
              AR Growth Lab &middot; Technical Advisory
            </span>
            <h3 className="font-serif font-normal text-xl sm:text-2xl text-[var(--text-primary)]">
              Building a system around this architecture?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] max-w-[54ch] leading-[1.6]">
              Collaborate directly with Abdul Rehman to engineer web platforms,
              autonomous AI workflows, or data pipelines.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            href="/#contact"
            rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
            className="font-mono text-xs uppercase tracking-[0.08em] shrink-0"
          >
            Discuss This Topic
          </Button>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/blog"
          className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] transition-colors [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
          <span>Back to Publications</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyArticleLink}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-[var(--radius-control)] bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            {copiedLink ? (
              <>
                <Check
                  size={13}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[var(--status-success)]"
                />
                <span className="text-[var(--status-success)]">Copied</span>
              </>
            ) : (
              <>
                <Copy
                  size={13}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[var(--accent-primary)]"
                />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 rounded-[var(--radius-control)] bg-[var(--surface-card)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            <Share2
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[var(--accent-primary)]"
            />
            <span>Share</span>
          </button>
        </div>
      </div>
    </>
  );
}
