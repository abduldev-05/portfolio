'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BookOpen, Calendar, Clock, ArrowRight, Search, X } from 'lucide-react';
import { getBlogPosts, getBlogTags } from '@/lib/api';
import { BlogPostItem, fallbackBlogPosts } from '@/lib/data';
import { EmptyState, NeuralDivider, SkeletonCard } from '@/components/ui/Primitives';

interface TagItem {
  tag: string;
  count: number;
}

export default function BlogClient() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [posts, setPosts] = useState<BlogPostItem[]>(fallbackBlogPosts);
  const [tags, setTags] = useState<TagItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setSearchTerm(q);
    }
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      getBlogPosts(1).catch(() => ({ data: fallbackBlogPosts })),
      getBlogTags().catch(() => []),
    ])
      .then(([postsRes, tagsRes]) => {
        if (!mounted) return;
        if (Array.isArray(postsRes?.data) && postsRes.data.length > 0) {
          setPosts(postsRes.data);
        } else {
          setPosts(fallbackBlogPosts);
        }

        if (Array.isArray(tagsRes) && tagsRes.length > 0) {
          setTags(tagsRes);
        } else {
          const map = new Map<string, number>();
          fallbackBlogPosts.forEach((p) => {
            p.tags?.forEach((t) => {
              map.set(t, (map.get(t) || 0) + 1);
            });
          });
          setTags(
            Array.from(map.entries()).map(([tag, count]) => ({ tag, count }))
          );
        }
      })
      .catch(() => {
        if (mounted) setPosts(fallbackBlogPosts);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const featuredPost = posts[0] || null;

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesTag = activeTag === 'All' || p.tags?.includes(activeTag);
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.excerpt.toLowerCase().includes(query) ||
        p.tags?.some((t) => t.toLowerCase().includes(query));
      return matchesTag && matchesSearch;
    });
  }, [posts, activeTag, searchTerm]);

  const uniqueCategories = useMemo(() => {
    const list = ['All'];
    tags.forEach((t) => {
      if (!list.includes(t.tag)) list.push(t.tag);
    });
    return list;
  }, [tags]);

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-12">
        <header className="space-y-6 pb-10 border-b border-[var(--border-subtle)]">
          <NeuralDivider index="BLOG" label="RESEARCH & ARCHITECTURE" />

          <div className="space-y-4">
            <h1 className="font-serif font-normal text-[clamp(2.125rem,4.8vw,3.75rem)] leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)] [text-wrap:balance]">
              Engineering Notes &amp; Technical Write-Ups
            </h1>
            <p className="font-sans text-base sm:text-lg leading-[1.6] text-[var(--text-secondary)] max-w-[65ch] [text-wrap:pretty]">
              Architectural analyses, applied machine learning guides, and
              autonomous AI systems experiments by Abdul Rehman.
            </p>
          </div>

          <div className="relative max-w-md">
            <Search
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--accent-primary)] pointer-events-none"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search engineering articles"
              placeholder="Search articles by title or stack..."
              className="w-full min-h-[44px] bg-[var(--bg-recessed)] border border-[var(--border-subtle)] focus:border-[var(--border-focus)] rounded-[var(--radius-control)] pl-10 pr-11 text-base sm:text-sm font-sans text-[var(--text-primary)] placeholder:text-[color-mix(in_oklch,var(--text-secondary)_60%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search query"
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-[var(--radius-inner)] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
              >
                <X size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </header>

        {featuredPost && activeTag === 'All' && !searchTerm && !loading && (
          <section aria-label="Featured article">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block rounded-[var(--radius-card)] p-6 sm:p-8 lg:p-10 bg-[var(--surface-card)] border border-[var(--border-subtle)] transition-colors duration-200 ease-[var(--ease-out-expo)] [@media(hover:hover)]:hover:border-[var(--border-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-[var(--radius-inner)] font-mono text-[10px] uppercase tracking-[0.12em] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] font-semibold">
                  Featured
                </span>
                {featuredPost.tags?.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-[var(--radius-inner)] font-mono text-[10px] text-[var(--text-secondary)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2 className="font-serif font-normal text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] leading-[1.15] tracking-[-0.025em] mb-4 transition-colors [@media(hover:hover)]:group-hover:text-[var(--accent-hover)]">
                {featuredPost.title}
              </h2>

              <p className="font-sans text-sm sm:text-base leading-[1.62] text-[var(--text-secondary)] max-w-[65ch] mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 tabular-nums-strict">
                    <Calendar
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-[var(--accent-primary)]"
                    />
                    {featuredPost.publishedAt
                      ? new Date(featuredPost.publishedAt).toLocaleDateString(
                          'en-US',
                          { month: 'short', day: 'numeric', year: 'numeric' }
                        )
                      : '2026'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums-strict text-[var(--accent-primary)]">
                    <Clock size={13} strokeWidth={1.5} aria-hidden="true" />
                    {featuredPost.readTime || 8} min read
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[var(--text-primary)] font-medium transition-transform [@media(hover:hover)]:group-hover:translate-x-0.5">
                  <span>Read Article</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-[var(--accent-primary)]"
                  />
                </span>
              </div>
            </Link>
          </section>
        )}

        <section className="space-y-8">
          <div
            role="group"
            aria-label="Filter articles by topic"
            className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-1"
          >
            {uniqueCategories.map((cat) => {
              const isSelected = activeTag === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTag(cat)}
                  className={`min-h-[44px] shrink-0 snap-start px-4 rounded-[var(--radius-control)] border font-mono text-xs uppercase tracking-[0.08em] transition-[transform,background-color,border-color,color] duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                    isSelected
                      ? 'bg-[var(--surface-elevated)] border-[var(--border-accent)] text-[var(--accent-primary)] font-semibold'
                      : 'bg-[var(--bg-recessed)] border-[var(--border-subtle)] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--text-primary)] [@media(hover:hover)]:hover:border-[var(--border-accent)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkeletonCard variant="article" />
              <SkeletonCard variant="article" />
              <SkeletonCard variant="article" />
            </div>
          ) : filteredPosts.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No publications matched"
              description="No engineering articles matched your active topic filter or search query."
              actionLabel="Reset Filters"
              onAction={() => {
                setActiveTag('All');
                setSearchTerm('');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-[var(--radius-card)] p-6 bg-[var(--surface-card)] border border-[var(--border-subtle)] transition-colors duration-200 ease-[var(--ease-out-expo)] [@media(hover:hover)]:hover:border-[var(--border-accent)] flex flex-col justify-between gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
                >
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags?.slice(0, 2).map((tg) => (
                        <span
                          key={tg}
                          className="font-mono text-[10px] text-[var(--accent-primary)] px-2 py-0.5 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-serif font-normal text-xl text-[var(--text-primary)] leading-[1.2] tracking-[-0.02em] transition-colors [@media(hover:hover)]:group-hover:text-[var(--accent-hover)]">
                      {post.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm leading-[1.6] text-[var(--text-secondary)] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-xs text-[var(--text-secondary)]">
                    <span className="tabular-nums-strict text-[var(--accent-primary)]">
                      {post.readTime || 8} min read
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--text-primary)] font-medium transition-transform [@media(hover:hover)]:group-hover:translate-x-0.5">
                      <span>Read</span>
                      <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
