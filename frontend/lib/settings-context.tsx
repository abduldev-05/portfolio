'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { defaultSiteSettings, type SiteSettingsData } from '@/lib/data';
import { getSiteSettings } from '@/lib/api';

interface SiteSettingsContextValue {
  settings: SiteSettingsData;
  refreshSettings: () => Promise<void>;
  setSettings: React.Dispatch<React.SetStateAction<SiteSettingsData>>;
}

const SiteSettingsContext = createContext<SiteSettingsContextValue>({
  settings: defaultSiteSettings,
  refreshSettings: async () => {},
  setSettings: () => {},
});

export function SiteSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettingsData>(defaultSiteSettings);

  const refreshSettings = useCallback(async () => {
    try {
      const remote = await getSiteSettings();
      if (remote && typeof remote === 'object') {
        setSettings((prev) => ({
          ...prev,
          ...remote,
          bioParagraphs:
            Array.isArray(remote.bioParagraphs) && remote.bioParagraphs.length > 0
              ? remote.bioParagraphs
              : prev.bioParagraphs,
          metrics:
            Array.isArray(remote.metrics) && remote.metrics.length > 0
              ? remote.metrics
              : prev.metrics,
          skills:
            Array.isArray(remote.skills) && remote.skills.length > 0
              ? remote.skills
              : prev.skills,
          experience:
            Array.isArray(remote.experience) && remote.experience.length > 0
              ? remote.experience
              : prev.experience,
        }));
      }
    } catch {}
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SiteSettingsContext.Provider value={{ settings, refreshSettings, setSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
