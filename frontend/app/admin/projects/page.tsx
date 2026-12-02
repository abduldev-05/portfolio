'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Edit2,
  Trash2,
  Star,
  Eye,
  EyeOff,
  ExternalLink,
  Github,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  FolderKanban,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { getAdminHeaders } from '@/lib/api';
import {
  Button,
  EmptyState,
  SkeletonCard,
  StatusBadge,
} from '@/components/ui/Primitives';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  category?: string;
  tech: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  published: boolean;
  order: number;
  imageUrl: string | null;
  createdAt: string;
}

export default function AdminProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const fetchProjects = async () => {
    try {
      const res = await fetch(`${API_BASE}/projects?admin=true`, {
        headers: getAdminHeaders(),
        cache: 'no-store',
      });
      const data = await res.json();
      setProjects(data.data || []);
    } catch {
      setError('Failed to load projects. Ensure the backend API is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'DELETE',
        cache: 'no-store',
        headers: getAdminHeaders(),
      });
      if (!res.ok) throw new Error('Delete failed');
      setProjects((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
      showSuccess(`"${title}" deleted.`);
    } catch {
      setError('Failed to delete project.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    setTogglingId(`${project.id}-featured`);
    try {
      const res = await fetch(`${API_BASE}/projects/${project.id}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({ featured: !project.featured }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error('Update failed');
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? data.data : p))
      );
      router.refresh();
      showSuccess(
        `"${project.title}" ${!project.featured ? 'marked featured' : 'unfeatured'}.`
      );
    } catch {
      setError('Failed to update project.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleTogglePublished = async (project: Project) => {
    setTogglingId(`${project.id}-published`);
    try {
      const res = await fetch(`${API_BASE}/projects/${project.id}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({ published: !project.published }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error('Update failed');
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? data.data : p))
      );
      router.refresh();
      showSuccess(
        `"${project.title}" ${!project.published ? 'published' : 'moved to drafts'}.`
      );
    } catch {
      setError('Failed to update project.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleReorder = async (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= projects.length) return;
    const updated = [...projects];
    [updated[fromIndex], updated[toIndex]] = [
      updated[toIndex],
      updated[fromIndex],
    ];
    const reordered = updated.map((p, i) => ({ ...p, order: i + 1 }));
    setProjects(reordered);
    try {
      await fetch(`${API_BASE}/projects/reorder`, {
        method: 'PATCH',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({
          items: reordered.map((p) => ({ id: p.id, order: p.order })),
        }),
      });
      router.refresh();
      showSuccess('Project order updated.');
    } catch {
      setError('Failed to reorder projects.');
      fetchProjects();
    }
  };

  const published = projects.filter((p) => p.published).length;
  const featured = projects.filter((p) => p.featured).length;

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
              Projects Management
            </h1>
            <p className="font-mono text-xs tabular-nums-strict text-[var(--text-secondary)]">
              {projects.length} total &middot; {published} published &middot;{' '}
              {featured} featured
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
              href="/admin/projects/new"
              leftIcon={<Plus size={15} strokeWidth={1.5} />}
              className="font-mono text-xs uppercase tracking-[0.08em]"
            >
              New Project
            </Button>
          </div>
        </div>

        {successMsg && (
          <div
            role="status"
            className="p-4 rounded-[var(--radius-inner)] bg-[color-mix(in_oklch,var(--status-success)_12%,var(--bg-recessed))] border border-[color-mix(in_oklch,var(--status-success)_40%,transparent)] flex items-center gap-2.5 text-xs font-mono text-[var(--status-success)]"
          >
            <CheckCircle2 size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="p-4 rounded-[var(--radius-inner)] bg-[color-mix(in_oklch,var(--status-danger)_12%,var(--bg-recessed))] border border-[color-mix(in_oklch,var(--status-danger)_40%,transparent)] flex items-center justify-between gap-3 text-xs font-mono text-[var(--status-danger)]"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => setError('')}
              className="underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            <SkeletonCard variant="compact" />
            <SkeletonCard variant="compact" />
            <SkeletonCard variant="compact" />
          </div>
        ) : projects.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects in database"
            description="Create your first engineering project to showcase on the portfolio and generate its case study page."
            actionLabel="Add First Project"
            actionHref="/admin/projects/new"
          />
        ) : (
          <div className="rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-recessed)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    <th className="py-3.5 px-4 font-medium">Order</th>
                    <th className="py-3.5 px-4 font-medium">Project</th>
                    <th className="py-3.5 px-4 font-medium">Status</th>
                    <th className="py-3.5 px-4 font-medium">Links</th>
                    <th className="py-3.5 px-5 text-right font-medium">
                      Controls
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                  {projects.map((project, index) => (
                    <tr key={project.id}>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Move ${project.title} up`}
                            disabled={index === 0}
                            onClick={() => handleReorder(index, index - 1)}
                            className="w-8 h-8 rounded-[var(--radius-inner)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp size={13} strokeWidth={1.5} />
                          </button>
                          <span className="font-mono tabular-nums-strict text-xs text-[var(--text-primary)] w-6 text-center">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            aria-label={`Move ${project.title} down`}
                            disabled={index === projects.length - 1}
                            onClick={() => handleReorder(index, index + 1)}
                            className="w-8 h-8 rounded-[var(--radius-inner)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown size={13} strokeWidth={1.5} />
                          </button>
                        </div>
                      </td>

                      <td className="py-4 px-4 max-w-[360px]">
                        <p className="font-serif text-base text-[var(--text-primary)]">
                          {project.title}
                        </p>
                        <p className="font-sans text-xs text-[var(--text-secondary)] line-clamp-1 mt-0.5">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.category && (
                            <span className="font-mono text-[10px] text-[var(--accent-primary)] px-2 py-0.5 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-accent)]">
                              {project.category}
                            </span>
                          )}
                          {(project.tech || []).slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[10px] text-[var(--text-secondary)] px-2 py-0.5 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-subtle)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex flex-col items-start gap-1.5">
                          <StatusBadge
                            variant={project.published ? 'success' : 'warning'}
                            label={project.published ? 'Published' : 'Draft'}
                          />
                          {project.featured && (
                            <StatusBadge variant="info" label="Featured" />
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          {project.githubUrl && project.githubUrl !== '#' && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub`}
                              className="w-9 h-9 rounded-[var(--radius-inner)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center justify-center [@media(hover:hover)]:hover:border-[var(--border-accent)] [@media(hover:hover)]:hover:text-[var(--accent-primary)]"
                            >
                              <Github size={14} strokeWidth={1.5} />
                            </a>
                          )}
                          {project.liveUrl && project.liveUrl !== '#' && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} Live Demo`}
                              className="w-9 h-9 rounded-[var(--radius-inner)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center justify-center [@media(hover:hover)]:hover:border-[var(--border-accent)] [@media(hover:hover)]:hover:text-[var(--accent-primary)]"
                            >
                              <ExternalLink size={14} strokeWidth={1.5} />
                            </a>
                          )}
                        </div>
                      </td>

                      <td className="py-4 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(project)}
                            disabled={togglingId === `${project.id}-featured`}
                            aria-label={
                              project.featured
                                ? `Remove ${project.title} from featured`
                                : `Mark ${project.title} as featured`
                            }
                            className={`min-w-[40px] min-h-[40px] rounded-[var(--radius-control)] border inline-flex items-center justify-center cursor-pointer disabled:opacity-40 ${
                              project.featured
                                ? 'border-[var(--border-accent)] bg-[var(--bg-recessed)] text-[var(--accent-primary)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)]'
                            }`}
                          >
                            <Star
                              size={14}
                              strokeWidth={1.5}
                              fill={project.featured ? 'currentColor' : 'none'}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleTogglePublished(project)}
                            disabled={togglingId === `${project.id}-published`}
                            aria-label={
                              project.published
                                ? `Unpublish ${project.title}`
                                : `Publish ${project.title}`
                            }
                            className="min-w-[40px] min-h-[40px] rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-secondary)] inline-flex items-center justify-center cursor-pointer disabled:opacity-40"
                          >
                            {project.published ? (
                              <EyeOff size={14} strokeWidth={1.5} />
                            ) : (
                              <Eye size={14} strokeWidth={1.5} />
                            )}
                          </button>

                          <Link
                            href={`/admin/projects/${project.id}`}
                            aria-label={`Edit ${project.title}`}
                            className="min-w-[40px] min-h-[40px] rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[var(--bg-recessed)] text-[var(--text-primary)] inline-flex items-center justify-center [@media(hover:hover)]:hover:border-[var(--border-accent)]"
                          >
                            <Edit2 size={14} strokeWidth={1.5} />
                          </Link>

                          <Button
                            variant="danger"
                            size="sm"
                            isLoading={deletingId === project.id}
                            onClick={() => handleDelete(project.id, project.title)}
                            aria-label={`Delete ${project.title}`}
                            className="min-w-[40px] px-2.5"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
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
