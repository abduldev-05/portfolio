'use client';

import React, { useState, useEffect } from 'react';

export interface KarachiClockProps {
  className?: string;
}

export default function KarachiClock({ className = '' }: KarachiClockProps) {
  const [timeText, setTimeText] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const updateTime = () => {
      try {
        setTimeText(formatter.format(new Date()));
      } catch {
        setTimeText('--:-- PKT');
      }
    };

    updateTime();
    const intervalId = setInterval(updateTime, 30000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A843]/30 bg-[#14120C] px-3.5 py-1.5 font-mono text-[11px] text-[#B5AFA0] tabular-nums ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981] ring-1 ring-[#D4A843]/60" />
      </span>
      <span className="text-[#D4A843]">Karachi, PK</span>
      <span aria-hidden="true" className="text-[#D4A843]/60">
        &middot;
      </span>
      <span className="tabular-nums text-[#F0ECD8]">
        {timeText ?? '--:-- PKT'}
      </span>
      <span aria-hidden="true" className="text-[#D4A843]/60">
        &middot;
      </span>
      <span className="text-[#B5AFA0]">Open for new builds</span>
    </div>
  );
}
