'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/Primitives';
import { purgeLegacyAdminLocalStorage, setAdminToken } from '@/lib/api';

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    purgeLegacyAdminLocalStorage();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Enter the master passkey to continue.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify({ password: password.trim() }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.token) {
        setAdminToken(data.token);
        router.push('/admin');
        router.refresh();
      } else {
        setError(data?.error || 'Incorrect passkey. Please verify and try again.');
      }
    } catch {
      setError('Authentication endpoint unreachable. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)] flex flex-col items-center justify-center px-4 py-24">
      <div className="w-full max-w-sm bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-[var(--radius-card)] p-8">
        <div className="w-12 h-12 mx-auto mb-6 rounded-[var(--radius-inner)] bg-[var(--bg-recessed)] border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent-primary)]">
          <Lock size={20} strokeWidth={1.5} aria-hidden="true" />
        </div>

        <h1 className="font-serif font-normal text-2xl sm:text-3xl text-[var(--text-primary)] text-center mb-2">
          Admin Console
        </h1>
        <p className="font-mono text-xs text-[var(--text-secondary)] text-center mb-8 mx-auto">
          Enter master passkey to access portfolio management
        </p>

        <form onSubmit={handleLogin} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[var(--text-primary)] mb-[6px]"
            >
              Master Passkey
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter passkey"
              required
              autoFocus
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'admin-login-error' : undefined}
              className={`w-full min-h-[44px] bg-[var(--bg-recessed)] border rounded-[var(--radius-control)] px-3.5 py-2.5 text-base sm:text-sm font-mono text-[var(--text-primary)] placeholder:text-[color-mix(in_oklch,var(--text-secondary)_60%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                error
                  ? 'border-[var(--status-danger)]'
                  : 'border-[var(--border-subtle)] focus:border-[var(--border-focus)]'
              }`}
            />
            {error && (
              <p
                id="admin-login-error"
                role="alert"
                className="mt-2 flex items-start gap-1.5 text-[var(--status-danger)] font-sans text-xs"
              >
                <AlertCircle
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0 mt-0.5"
                />
                <span>{error}</span>
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={loading}
            rightIcon={<ArrowRight size={14} strokeWidth={1.5} />}
            className="w-full font-mono text-xs uppercase tracking-[0.10em]"
          >
            Unlock Console
          </Button>
        </form>
      </div>
    </main>
  );
}
