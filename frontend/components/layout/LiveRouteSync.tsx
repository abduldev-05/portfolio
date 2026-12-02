'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { purgeLegacyAdminLocalStorage } from '@/lib/api';
import { useSiteSettings } from '@/lib/settings-context';

const REFRESH_THROTTLE_MS = 5000;

export default function LiveRouteSync() {
  const pathname = usePathname();
  const router = useRouter();
  const { refreshSettings } = useSiteSettings();
  const lastRefreshRef = useRef<number>(0);
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    purgeLegacyAdminLocalStorage();
  }, []);

  useEffect(() => {
    const prev = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (
      prev &&
      prev.startsWith('/admin') &&
      !pathname.startsWith('/admin')
    ) {
      lastRefreshRef.current = Date.now();
      refreshSettings();
      router.refresh();
    }
  }, [pathname, router, refreshSettings]);

  useEffect(() => {
    const triggerThrottledRefresh = () => {
      const now = Date.now();
      if (now - lastRefreshRef.current < REFRESH_THROTTLE_MS) {
        return;
      }
      lastRefreshRef.current = now;
      refreshSettings();
      router.refresh();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        triggerThrottledRefresh();
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        triggerThrottledRefresh();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [router, refreshSettings]);

  return null;
}
