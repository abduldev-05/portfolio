'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  clearAdminToken,
  getAdminToken,
  purgeLegacyAdminLocalStorage,
} from '@/lib/api';

export default function AdminSessionGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    purgeLegacyAdminLocalStorage();
    const token = getAdminToken();

    if (!token) {
      clearAdminToken();
      router.replace('/admin-login');
      return;
    }

    setVerified(true);

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        clearAdminToken();
        setVerified(false);
        window.location.replace('/admin-login');
      }
    };

    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
      clearAdminToken();
    };
  }, [router]);

  if (!verified) {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-secondary)]" />
    );
  }

  return <>{children}</>;
}
