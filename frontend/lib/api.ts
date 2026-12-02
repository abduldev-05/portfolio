import {
  fallbackProjects,
  fallbackBlogPosts,
  defaultSiteSettings,
  normalizeProjectRecord,
  type ProjectItem,
} from '@/lib/data';

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const FASTAPI_TIMEOUT_MS = 1500;

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = FASTAPI_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const externalSignal = options.signal;

  const onExternalAbort = () => {
    controller.abort();
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timer = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  const mergedHeaders = new Headers(options.headers || {});
  if (!mergedHeaders.has('Cache-Control')) {
    mergedHeaders.set('Cache-Control', 'no-cache');
  }

  try {
    return await fetch(url, {
      ...options,
      cache: 'no-store',
      headers: mergedHeaders,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

export function purgeLegacyAdminLocalStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem('admin_token');
    window.localStorage.removeItem('admin_auth');
  } catch {}
}

export function setAdminToken(token: string): void {
  if (typeof window === 'undefined') return;
  purgeLegacyAdminLocalStorage();
  try {
    window.sessionStorage.setItem('admin_token', token);
  } catch {}
  document.cookie = `admin_token=${token}; path=/; SameSite=Lax`;
  document.cookie = `admin_auth=${token}; path=/; SameSite=Lax`;
}

export function clearAdminToken(): void {
  if (typeof window === 'undefined') return;
  purgeLegacyAdminLocalStorage();
  try {
    window.sessionStorage.removeItem('admin_token');
    window.sessionStorage.removeItem('admin_auth');
  } catch {}
  document.cookie =
    'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; SameSite=Lax';
  document.cookie =
    'admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; SameSite=Lax';
  fetch('/api/admin-auth', {
    method: 'DELETE',
    cache: 'no-store',
    keepalive: true,
  }).catch(() => {});
}

export function getAdminToken(): string {
  if (typeof window !== 'undefined') {
    purgeLegacyAdminLocalStorage();
    try {
      const sessionToken = window.sessionStorage.getItem('admin_token');
      if (sessionToken) return sessionToken;
    } catch {}
    return '';
  }
  return '';
}

export function getAdminHeaders(
  extra: Record<string, string> = {}
): Record<string, string> {
  const token = getAdminToken();
  return {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

export async function submitContact(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
  honeypot?: string;
  company_website?: string;
}) {
  if (data.honeypot || data.company_website) {
    return { status: 'success', message: 'Message received' };
  }
  const payload = {
    name: data.name,
    email: data.email,
    subject: data.subject || 'Portfolio Engineering Inquiry',
    message: data.message,
  };
  const res = await fetchWithTimeout(
    `${API_BASE}/contact`,
    {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
      },
      body: JSON.stringify(payload),
    },
    FASTAPI_TIMEOUT_MS
  );
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.detail || json.message || 'Failed to send message');
  }
  return json;
}

export async function getProjects(): Promise<ProjectItem[]> {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/projects`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (!res.ok) return fallbackProjects;
    const json = await res.json();
    const rawList = Array.isArray(json?.data) ? json.data : [];
    if (rawList.length === 0) return fallbackProjects;

    return rawList.map((item: Record<string, unknown>, idx: number) =>
      normalizeProjectRecord(item, idx)
    );
  } catch {
    return fallbackProjects;
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<ProjectItem | null> {
  const localMatch = fallbackProjects.find((p) => p.slug === slug);
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/projects/${slug}`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (res.ok) {
      const json = await res.json();
      if (json?.data) {
        return normalizeProjectRecord(json.data);
      }
    }
  } catch {}
  return localMatch || null;
}

export async function trackPageView(path: string) {
  if (!path || path.startsWith('/admin')) return;
  try {
    await fetchWithTimeout(
      `${API_BASE}/analytics/pageview`,
      {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
        body: JSON.stringify({ path, referrer: document.referrer }),
      },
      FASTAPI_TIMEOUT_MS
    );
  } catch {}
}

export async function getBlogPosts(page = 1, tag?: string) {
  try {
    const params = new URLSearchParams({ page: String(page) });
    if (tag) params.append('tag', tag);
    const res = await fetchWithTimeout(
      `${API_BASE}/blog?${params}`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (!res.ok) return { data: fallbackBlogPosts };
    const json = await res.json();
    if (Array.isArray(json?.data) && json.data.length > 0) {
      return json;
    }
    return { data: fallbackBlogPosts };
  } catch {
    return { data: fallbackBlogPosts };
  }
}

export async function getBlogPost(slug: string) {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/blog/slug/${slug}`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (res.ok) {
      const json = await res.json();
      if (json?.data) return json.data;
    }
  } catch {}
  return fallbackBlogPosts.find((p) => p.slug === slug) || null;
}

export async function getBlogTags() {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/blog/tags`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.data)) return json.data;
    }
  } catch {}
  const map = new Map<string, number>();
  fallbackBlogPosts.forEach((p) => {
    p.tags?.forEach((t) => {
      map.set(t, (map.get(t) || 0) + 1);
    });
  });
  return Array.from(map.entries()).map(([tag, count]) => ({ tag, count }));
}

export async function trackResumeDownload() {
  try {
    await fetchWithTimeout(
      `${API_BASE}/resume/track`,
      {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache',
        },
      },
      FASTAPI_TIMEOUT_MS
    );
  } catch {}
}

export async function getAdminDashboard() {
  const res = await fetchWithTimeout(
    `${API_BASE}/admin/dashboard`,
    {
      cache: 'no-store',
      headers: getAdminHeaders(),
    },
    FASTAPI_TIMEOUT_MS
  );
  const json = await res.json();
  return json.data;
}

export async function getSiteSettings() {
  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/settings`,
      {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      },
      FASTAPI_TIMEOUT_MS
    );
    if (!res.ok) return defaultSiteSettings;
    const json = await res.json();
    return json?.data || defaultSiteSettings;
  } catch {
    return defaultSiteSettings;
  }
}

export async function updateSiteSettings(payload: Record<string, unknown>) {
  const res = await fetchWithTimeout(
    `${API_BASE}/settings`,
    {
      method: 'PUT',
      cache: 'no-store',
      headers: getAdminHeaders(),
      body: JSON.stringify(payload),
    },
    FASTAPI_TIMEOUT_MS
  );
  const json = await res.json();
  if (!res.ok) {
    throw new Error(
      json.detail || json.message || 'Failed to update site settings'
    );
  }
  return json.data;
}
