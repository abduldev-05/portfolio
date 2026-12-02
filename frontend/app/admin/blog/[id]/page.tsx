'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Trash2 } from 'lucide-react';
import { getAdminHeaders } from '@/lib/api';
import { Button, SkeletonCard } from '@/components/ui/Primitives';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export default function EditBlogPost() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    tags: '',
    readTime: 5,
    published: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE}/blog/${id}`, {
      headers: getAdminHeaders(),
      cache: 'no-store',
    })
      .then((r) => r.json())
      .then((d) => {
        const post = d.data;
        if (post) {
          setForm({
            title: post.title || '',
            slug: post.slug || '',
            excerpt: post.excerpt || '',
            content: post.content || '',
            tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
            readTime: post.readTime || post.read_time || 5,
            published: Boolean(post.published),
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const generateSlug = (title: string) =>
    title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

  const handleTitleChange = (title: string) => {
    setForm((f) => ({ ...f, title, slug: generateSlug(title) }));
  };

  const handleSubmit = async (publishedOverride?: boolean) => {
    const finalPublished =
      typeof publishedOverride === 'boolean' ? publishedOverride : form.published;
    setSaving(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/blog/${id}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          excerpt: form.excerpt,
          content: form.content,
          readTime: Number(form.readTime) || 5,
          published: finalPublished,
          tags: form.tags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || data.message || 'Failed to update post');
      }
      router.refresh();
      router.push('/admin/blog');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update post');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this post permanently?')) return;
    await fetch(`${API_BASE}/blog/${id}`, {
      method: 'DELETE',
      cache: 'no-store',
      headers: getAdminHeaders(),
    });
    router.refresh();
    router.push('/admin/blog');
  };

  const inputClass =
    'w-full min-h-[44px] bg-[var(--bg-recessed)] border border-[var(--border-subtle)] focus:border-[var(--border-focus)] text-[var(--text-primary)] placeholder:text-[color-mix(in_oklch,var(--text-secondary)_60%,transparent)] rounded-[var(--radius-control)] px-3.5 py-2.5 text-base sm:text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]';
  const labelClass =
    'block font-mono text-[11px] uppercase tracking-[0.10em] text-[var(--text-primary)] mb-[6px]';

  if (loading) {
    return (
      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl mx-auto space-y-4">
          <SkeletonCard variant="article" />
          <SkeletonCard variant="compact" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div className="space-y-2">
            <Link
              href="/admin/blog"
              className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Blog Posts</span>
            </Link>
            <h1 className="font-serif font-normal text-3xl text-[var(--text-primary)]">
              Edit Post
            </h1>
          </div>

          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            leftIcon={<Trash2 size={14} strokeWidth={1.5} />}
            className="font-mono text-xs"
          >
            Delete Post
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-[var(--radius-inner)] bg-[color-mix(in_oklch,var(--status-danger)_12%,var(--bg-recessed))] border border-[color-mix(in_oklch,var(--status-danger)_42%,transparent)] flex items-start gap-2.5 text-xs font-sans text-[var(--status-danger)]"
          >
            <AlertCircle
              size={15}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 mt-0.5"
            />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-[20px] bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-6 sm:p-8">
          <div>
            <label htmlFor="edit-blog-title" className={labelClass}>
              Title
            </label>
            <input
              id="edit-blog-title"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Post title..."
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
            <div>
              <label htmlFor="edit-blog-slug" className={labelClass}>
                Slug
              </label>
              <input
                id="edit-blog-slug"
                value={form.slug}
                onChange={(e) =>
                  setForm((f) => ({ ...f, slug: e.target.value }))
                }
                placeholder="post-url-slug"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="edit-blog-readtime" className={labelClass}>
                Read Time (minutes)
              </label>
              <input
                id="edit-blog-readtime"
                type="number"
                min={1}
                value={form.readTime}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    readTime: parseInt(e.target.value, 10) || 1,
                  }))
                }
                className={`${inputClass} tabular-nums-strict`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-blog-excerpt" className={labelClass}>
              Excerpt
            </label>
            <textarea
              id="edit-blog-excerpt"
              rows={2}
              value={form.excerpt}
              onChange={(e) =>
                setForm((f) => ({ ...f, excerpt: e.target.value }))
              }
              placeholder="Short description..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <div>
            <label htmlFor="edit-blog-content" className={labelClass}>
              Content (HTML or Markdown)
            </label>
            <textarea
              id="edit-blog-content"
              rows={14}
              value={form.content}
              onChange={(e) =>
                setForm((f) => ({ ...f, content: e.target.value }))
              }
              placeholder="Write your post content here..."
              className={`${inputClass} resize-y leading-relaxed`}
            />
          </div>

          <div>
            <label htmlFor="edit-blog-tags" className={labelClass}>
              Tags (comma separated)
            </label>
            <input
              id="edit-blog-tags"
              value={form.tags}
              onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
              placeholder="Next.js, Python, AI"
              className={inputClass}
            />
          </div>

          <label className="flex items-center justify-between pt-2 cursor-pointer">
            <div>
              <p className="text-[var(--text-primary)] text-sm font-medium">
                Published Status
              </p>
              <p className="text-[var(--text-secondary)] font-mono text-xs">
                {form.published ? 'Currently Published' : 'Currently Draft'}
              </p>
            </div>
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) =>
                setForm((f) => ({ ...f, published: e.target.checked }))
              }
              className="w-5 h-5 accent-[var(--accent-primary)] cursor-pointer"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            <Button
              variant="secondary"
              size="md"
              isLoading={saving}
              onClick={() => handleSubmit(false)}
              className="w-full font-mono text-xs uppercase tracking-[0.08em]"
            >
              Save as Draft
            </Button>
            <Button
              variant="primary"
              size="md"
              isLoading={saving}
              onClick={() => handleSubmit(true)}
              className="w-full font-mono text-xs uppercase tracking-[0.08em]"
            >
              Update &amp; Publish
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
