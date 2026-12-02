'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  Inbox,
  BarChart3,
  ArrowRight,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { clearAdminToken, getAdminDashboard } from '@/lib/api';
import {
  Button,
  EmptyState,
  SkeletonCard,
  StatusBadge,
  NeuralDivider,
} from '@/components/ui/Primitives';

interface DashboardData {
  overview: {
    totalViews: number;
    viewsLast7Days: number;
    totalContacts: number;
    unreadContacts: number;
    totalProjects: number;
    publishedProjects: number;
    totalBlogPosts: number;
    publishedBlogPosts: number;
    totalBlogViews: number;
    resumeDownloads: number;
    resumeLast7Days: number;
  };
  recentContacts: {
    id: string;
    name: string;
    email: string;
    subject: string;
    status: string;
    createdAt: string;
  }[];
  topPages: { path: string; views: number }[];
}

function StatCard({
  label,
  value,
  sub,
  accent = false,
}: {
  label: string;
  value: number | string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-5 space-y-2">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] truncate">
        {label}
      </p>
      <p
        className={`font-serif font-normal text-3xl leading-none tabular-nums-strict ${
          accent ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'
        }`}
      >
        {value}
      </p>
      {sub && (
        <p className="font-mono text-[11px] tabular-nums-strict text-[var(--text-secondary)] truncate">
          {sub}
        </p>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboard()
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleLogout() {
    clearAdminToken();
    await fetch('/api/admin-auth', {
      method: 'DELETE',
      cache: 'no-store',
    }).catch(() => {});
    window.location.href = '/admin-login';
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1380px] mx-auto space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
            <SkeletonCard variant="metric" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SkeletonCard variant="compact" />
            <SkeletonCard variant="compact" />
          </div>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] flex items-center justify-center px-4 py-28">
        <EmptyState
          icon={ShieldAlert}
          title="Unable to load dashboard stats"
          description="Verify that the FastAPI backend is running and your administrator session is active."
          actionLabel="Sign In Again"
          actionHref="/admin-login"
          className="w-full max-w-md"
        />
      </main>
    );
  }

  const { overview, recentContacts, topPages } = data;
  const maxViews = Math.max(1, topPages[0]?.views || 1);

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-10">
        <header className="space-y-5">
          <NeuralDivider index="ADMIN" label="CONTROL CENTER" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <StatusBadge variant="success" label="Session Active" />
              </div>
              <h1 className="font-serif font-normal text-3xl sm:text-4xl text-[var(--text-primary)]">
                Executive Overview Dashboard
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" size="sm" href="/admin/settings" className="font-mono text-xs">
                Settings
              </Button>
              <Button variant="secondary" size="sm" href="/admin/projects" className="font-mono text-xs">
                Projects
              </Button>
              <Button variant="secondary" size="sm" href="/admin/projects/new" className="font-mono text-xs">
                + Project
              </Button>
              <Button variant="secondary" size="sm" href="/admin/blog" className="font-mono text-xs">
                Blog
              </Button>
              <Button variant="secondary" size="sm" href="/admin/blog/new" className="font-mono text-xs">
                + Post
              </Button>
              <Button variant="secondary" size="sm" href="/admin/messages" className="font-mono text-xs tabular-nums-strict">
                Inbox ({overview.unreadContacts})
              </Button>
              <Button
                variant="ghost"
                size="sm"
                href="/"
                rightIcon={<ExternalLink size={13} strokeWidth={1.5} />}
                className="font-mono text-xs"
              >
                Live Site
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleLogout}
                leftIcon={<LogOut size={13} strokeWidth={1.5} />}
                className="font-mono text-xs"
              >
                Logout
              </Button>
            </div>
          </div>
        </header>

        <section className="rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-primary)] font-semibold">
              Portfolio &amp; Profile CMS
            </span>
            <h2 className="font-serif font-normal text-xl text-[var(--text-primary)]">
              Site &amp; Profile Settings
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] max-w-[60ch]">
              Update identity, bio paragraphs, portrait asset, CV PDF, social links, capabilities, and experience milestones live.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            href="/admin/settings"
            rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
            className="font-mono text-xs uppercase tracking-[0.08em] shrink-0"
          >
            Open CMS Settings
          </Button>
        </section>

        <section
          aria-label="Analytics metrics"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <StatCard
            label="Total Page Views"
            value={overview.totalViews}
            sub={`+${overview.viewsLast7Days} last 7 days`}
          />
          <StatCard
            label="Last 7 Days Views"
            value={overview.viewsLast7Days}
            sub="Rolling 7-day window"
            accent
          />
          <StatCard
            label="Resume Downloads"
            value={overview.resumeDownloads}
            sub={`+${overview.resumeLast7Days} this week`}
            accent
          />
          <StatCard
            label="Projects (Pub / Total)"
            value={`${overview.publishedProjects} / ${overview.totalProjects}`}
            sub={`${overview.publishedProjects} published`}
          />
          <StatCard
            label="Blog Posts (Pub / Total)"
            value={`${overview.publishedBlogPosts} / ${overview.totalBlogPosts}`}
            sub={`${overview.totalBlogPosts - overview.publishedBlogPosts} drafts`}
          />
          <StatCard
            label="Blog Views"
            value={overview.totalBlogViews}
            sub="All articles"
          />
          <StatCard
            label="Total Messages"
            value={overview.totalContacts}
            sub={`${overview.unreadContacts} unread`}
          />
          <StatCard
            label="Unread Messages"
            value={overview.unreadContacts}
            sub="Awaiting response"
            accent={overview.unreadContacts > 0}
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif font-normal text-xl text-[var(--text-primary)]">
                Recent Messages
              </h2>
              <Link
                href="/admin/messages"
                className="min-h-[44px] inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] [@media(hover:hover)]:hover:text-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
              >
                <span>Open Inbox</span>
                <ArrowRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            {recentContacts.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No messages yet"
                description="Incoming inquiries submitted via the Contact form will appear here."
                actionLabel="Open Inbox"
                actionHref="/admin/messages"
                className="border-none bg-[var(--bg-recessed)] py-8"
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[460px]">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      <th className="py-2.5 pr-4 font-medium">Sender</th>
                      <th className="py-2.5 pr-4 font-medium">Subject</th>
                      <th className="py-2.5 pr-4 font-medium">Status</th>
                      <th className="py-2.5 text-right font-medium">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                    {recentContacts.map((contact) => (
                      <tr key={contact.id}>
                        <td className="py-3 pr-4 font-sans font-medium text-[var(--text-primary)] whitespace-nowrap">
                          {contact.name}
                        </td>
                        <td className="py-3 pr-4 font-sans text-[var(--text-secondary)] max-w-[200px] truncate">
                          {contact.subject}
                        </td>
                        <td className="py-3 pr-4 whitespace-nowrap">
                          <StatusBadge
                            variant={
                              contact.status === 'UNREAD'
                                ? 'warning'
                                : contact.status === 'REPLIED'
                                  ? 'success'
                                  : 'info'
                            }
                            label={contact.status}
                          />
                        </td>
                        <td className="py-3 text-right font-mono tabular-nums-strict text-[var(--text-secondary)] whitespace-nowrap">
                          {new Date(contact.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="rounded-[var(--radius-card)] bg-[var(--surface-card)] border border-[var(--border-subtle)] p-6 space-y-5">
            <h2 className="font-serif font-normal text-xl text-[var(--text-primary)]">
              Top Pages Analytics
            </h2>

            {topPages.length === 0 ? (
              <EmptyState
                icon={BarChart3}
                title="No page views recorded"
                description="Page view stats will show up here once visitors browse the site."
                actionLabel="View Live Site"
                actionHref="/"
                className="border-none bg-[var(--bg-recessed)] py-8"
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[380px]">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                      <th className="py-2.5 pr-3 font-medium">#</th>
                      <th className="py-2.5 pr-4 font-medium">Route</th>
                      <th className="py-2.5 pr-4 font-medium">Share</th>
                      <th className="py-2.5 text-right font-medium">Views</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)] text-xs">
                    {topPages.map((page, index) => (
                      <tr key={page.path}>
                        <td className="py-3 pr-3 font-mono tabular-nums-strict text-[var(--text-secondary)]">
                          {String(index + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3 pr-4 font-mono text-[var(--text-primary)]">
                          {page.path}
                        </td>
                        <td className="py-3 pr-4 w-32">
                          <div className="h-1.5 w-full rounded-full bg-[var(--bg-recessed)] overflow-hidden">
                            <div
                              className="h-full bg-[var(--accent-primary)]"
                              style={{
                                width: `${(page.views / maxViews) * 100}%`,
                              }}
                            />
                          </div>
                        </td>
                        <td className="py-3 text-right font-mono tabular-nums-strict font-semibold text-[var(--accent-primary)]">
                          {page.views}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
