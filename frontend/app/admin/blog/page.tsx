'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BookOpen, Plus } from 'lucide-react';
import { getAdminHeaders } from '@/lib/api';
import {
  Button,
  EmptyState,
  SkeletonCard,
  StatusBadge,
} from '@/components/ui/Primitives';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface Post {
  id: string;
  title: string;
  slug: string;
  published: boolean;
  views: number;
  readTime: number;
  tags: string[];
  publishedAt: string | null;
  createdAt: string;
}

export default function AdminBlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/blog/admin/all`, {
      headers: getAdminHeaders(),
      cache: 'no-store',
    })
      .then((r) => r.json())
      .then((d) => {
        setPosts(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const togglePublish = async (post: Post) => {
    const res = await fetch(`${API_BASE}/blog/${post.id}`, {
      method: 'PUT',
      cache: 'no-store',
      headers: getAdminHeaders(),
      body: JSON.stringify({ published: !post.published }),
    });
    const data = await res.json();
    if (res.ok && data?.data) {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? data.data : p)));
      router.refresh();
    }
  };

  const deletePost = async (id: string) => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    setDeleting(id);
    await fetch(`${API_BASE}/blog/${id}`, {
      method: 'DELETE',
      cache: 'no-store',
      headers: getAdminHeaders(),
    });
    setPosts((prev) => prev.filter((p) => p.id !== id));
    router.refresh();
    setDeleting(null);
  };

  const published = posts.filter((p) => p.published).length;
  const drafts = posts.filter((p) => !p.published).length;

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div className="space-y-2">
            <Link
              href="/admin"
              className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
            <h1 className="font-serif font-normal text-3xl text-[var(--text-primary)]">
              Blog Publications
            </h1>
            <p className="font-mono text-xs tabular-nums-strict text-[var(--text-secondary)]">
              {published} published &middot; {drafts} drafts
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              href="/admin/settings"
              className="font-mono text-xs"
            >
              Site Settings
            </Button>
            <Button
              variant="primary"
              size="sm"
              href="/admin/blog/new"
              leftIcon={<Plus size={15} strokeWidth={1.5} />}
              className="font-mono text-xs uppercase tracking-[0.08em]"
            >
              New Post
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            <SkeletonCard variant="compact" />
            <SkeletonCard variant="compact" />
            <SkeletonCard variant="compact" />
          </div>
        ) : posts.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No blog posts yet"
            description="Create your first engineering write-up or architecture note to publish to /blog."
            actionLabel="Write First Post"
            actionHref="/admin/blog/new"
          />
        ) : (
          <div className="rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-recessed)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    <th className="py-3.5 px-5 font-medium">Article</th>
                    <th className="py-3.5 px-4 font-medium">Status</th>
                    <th className="py-3.5 px-4 text-right font-medium">Views</th>
                    <th className="py-3.5 px-4 text-right font-medium">Read</th>
                    <th className="py-3.5 px-4 text-right font-medium">Created</th>
                    <th className="py-3.5 px-5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                  {posts.map((post) => (
                    <tr key={post.id}>
                      <td className="py-4 px-5 max-w-[360px]">
                        <p className="font-sans font-medium text-sm text-[var(--text-primary)] truncate">
                          {post.title}
                        </p>
                        {(post.tags || []).length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[10px] text-[var(--text-secondary)] px-2 py-0.5 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <StatusBadge
                          variant={post.published ? 'success' : 'warning'}
                          label={post.published ? 'Published' : 'Draft'}
                        />
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums-strict text-[var(--text-primary)] whitespace-nowrap">
                        {post.views}
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums-strict text-[var(--text-secondary)] whitespace-nowrap">
                        {post.readTime} min
                      </td>
                      <td className="py-4 px-4 text-right font-mono tabular-nums-strict text-[var(--text-secondary)] whitespace-nowrap">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => togglePublish(post)}
                            className="font-mono text-[11px]"
                          >
                            {post.published ? 'Unpublish' : 'Publish'}
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            href={`/admin/blog/${post.id}`}
                            className="font-mono text-[11px]"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            isLoading={deleting === post.id}
                            onClick={() => deletePost(post.id)}
                            className="font-mono text-[11px]"
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
