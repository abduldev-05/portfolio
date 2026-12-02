'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Inbox, Mail, Trash2, ArrowLeft } from 'lucide-react';
import { getAdminHeaders } from '@/lib/api';
import {
  Button,
  EmptyState,
  SkeletonCard,
  StatusBadge,
} from '@/components/ui/Primitives';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  ipAddress: string;
  createdAt: string;
}

const FILTERS = ['ALL', 'UNREAD', 'READ', 'REPLIED', 'ARCHIVED'] as const;

export default function MessagesPage() {
  const router = useRouter();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('ALL');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/contact`, {
      headers: getAdminHeaders(),
      cache: 'no-store',
    })
      .then((r) => r.json())
      .then((d) => {
        setContacts(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const markRead = async (id: string) => {
    await fetch(`${API_BASE}/contact/${id}/read`, {
      method: 'PATCH',
      cache: 'no-store',
      headers: getAdminHeaders(),
    });
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'READ' } : c))
    );
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, status: 'READ' } : null));
    }
    router.refresh();
  };

  const updateStatus = async (
    id: string,
    status: 'READ' | 'REPLIED' | 'ARCHIVED'
  ) => {
    setUpdatingStatus(true);
    try {
      const res = await fetch(`${API_BASE}/contact/${id}/status`, {
        method: 'PATCH',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setContacts((prev) =>
          prev.map((c) => (c.id === id ? { ...c, status } : c))
        );
        if (selected?.id === id) {
          setSelected((prev) => (prev ? { ...prev, status } : null));
        }
        router.refresh();
      }
    } finally {
      setUpdatingStatus(false);
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message from the inbox?')) return;
    const res = await fetch(`${API_BASE}/contact/${id}`, {
      method: 'DELETE',
      cache: 'no-store',
      headers: getAdminHeaders(),
    });
    if (res.ok) {
      setContacts((prev) => prev.filter((c) => c.id !== id));
      if (selected?.id === id) {
        setSelected(null);
      }
      router.refresh();
    }
  };

  const filtered =
    filter === 'ALL'
      ? contacts
      : contacts.filter((c) => c.status === filter);
  const unread = contacts.filter((c) => c.status === 'UNREAD').length;

  const getBadgeVariant = (status: string) => {
    if (status === 'UNREAD') return 'warning';
    if (status === 'REPLIED') return 'success';
    return 'info';
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1380px] mx-auto space-y-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-2">
            <Link
              href="/admin"
              className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.10em] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] rounded-[var(--radius-inner)]"
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Dashboard</span>
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-serif font-normal text-3xl text-[var(--text-primary)]">
                Inbox Inquiries
              </h1>
              {unread > 0 && (
                <StatusBadge variant="warning" label={`${unread} Unread`} />
              )}
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            href="/admin/settings"
            className="font-mono text-xs"
          >
            Site Settings
          </Button>
        </div>

        <div
          role="group"
          aria-label="Filter inbox messages by status"
          className="flex items-center gap-2 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-1"
        >
          {FILTERS.map((f) => {
            const isSelected = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFilter(f)}
                className={`min-h-[44px] shrink-0 snap-start px-4 rounded-[var(--radius-control)] border font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                  isSelected
                    ? 'bg-[var(--surface-elevated)] border-[var(--border-accent)] text-[var(--accent-primary)] font-semibold'
                    : 'bg-[var(--bg-recessed)] border-[var(--border-subtle)] text-[var(--text-secondary)] [@media(hover:hover)]:hover:text-[var(--text-primary)]'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="space-y-3">
            {loading ? (
              <>
                <SkeletonCard variant="compact" />
                <SkeletonCard variant="compact" />
                <SkeletonCard variant="compact" />
              </>
            ) : filtered.length === 0 ? (
              <EmptyState
                icon={Inbox}
                title="No inquiries in this view"
                description={
                  filter === 'ALL'
                    ? 'Submitted contact form messages will appear here.'
                    : `No inquiries currently match the "${filter}" status filter.`
                }
                actionLabel={filter === 'ALL' ? 'Back to Dashboard' : 'Show All Inquiries'}
                onAction={filter === 'ALL' ? undefined : () => setFilter('ALL')}
                actionHref={filter === 'ALL' ? '/admin' : undefined}
              />
            ) : (
              filtered.map((c) => {
                const isSelected = selected?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelected(c);
                      if (c.status === 'UNREAD') markRead(c.id);
                    }}
                    className={`w-full text-left p-5 rounded-[var(--radius-card)] border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                      isSelected
                        ? 'border-[var(--border-accent)] bg-[var(--surface-elevated)]'
                        : 'border-[var(--border-subtle)] bg-[var(--surface-card)] [@media(hover:hover)]:hover:border-[var(--border-accent)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-sans font-medium text-[var(--text-primary)] text-sm">
                          {c.name}
                        </span>
                        <StatusBadge
                          variant={getBadgeVariant(c.status)}
                          label={c.status}
                        />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums-strict text-[var(--text-secondary)] shrink-0">
                        {new Date(c.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <p className="font-sans text-xs font-medium text-[var(--text-primary)] mb-1">
                      {c.subject}
                    </p>
                    <p className="font-sans text-xs text-[var(--text-secondary)] line-clamp-1">
                      {c.message}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          <div className="lg:sticky lg:top-28">
            {selected ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-6 space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif font-normal text-2xl text-[var(--text-primary)] mb-1">
                      {selected.name}
                    </h2>
                    <a
                      href={`mailto:${selected.email}`}
                      className="font-mono text-xs text-[var(--accent-primary)] hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  <StatusBadge
                    variant={getBadgeVariant(selected.status)}
                    label={selected.status}
                  />
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-1">
                    Subject
                  </span>
                  <p className="font-sans text-sm font-medium text-[var(--text-primary)]">
                    {selected.subject}
                  </p>
                </div>

                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] mb-2">
                    Message
                  </span>
                  <div className="bg-[var(--bg-recessed)] border border-[var(--border-subtle)] rounded-[var(--radius-inner)] p-4">
                    <p className="font-sans text-sm leading-[1.65] text-[var(--text-primary)] whitespace-pre-wrap">
                      {selected.message}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={updatingStatus}
                    onClick={() => updateStatus(selected.id, 'READ')}
                    className="font-mono text-xs"
                  >
                    Mark Read
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={updatingStatus}
                    onClick={() => updateStatus(selected.id, 'REPLIED')}
                    className="font-mono text-xs"
                  >
                    Mark Replied
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={updatingStatus}
                    onClick={() => updateStatus(selected.id, 'ARCHIVED')}
                    className="font-mono text-xs"
                  >
                    Archive
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteMessage(selected.id)}
                    leftIcon={<Trash2 size={13} strokeWidth={1.5} />}
                    className="font-mono text-xs ml-auto"
                  >
                    Delete
                  </Button>
                </div>

                <Button
                  variant="primary"
                  size="md"
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                  onClick={() => updateStatus(selected.id, 'REPLIED')}
                  leftIcon={<Mail size={14} strokeWidth={1.5} />}
                  className="w-full font-mono text-xs uppercase tracking-[0.08em]"
                >
                  Reply via Email
                </Button>

                <p className="font-mono text-[11px] tabular-nums-strict text-[var(--text-secondary)] text-center">
                  Received: {new Date(selected.createdAt).toLocaleString()}
                </p>
              </div>
            ) : (
              <EmptyState
                icon={Mail}
                title="No message selected"
                description="Choose an inquiry from the inbox list to inspect full message contents and update its status."
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
