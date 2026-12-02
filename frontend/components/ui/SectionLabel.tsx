import React from 'react';

export default function SectionLabel({ text, children }: { text?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <div className="w-1.5 h-3.5 rounded-full bg-gradient-to-b from-[#F0C060] to-[#D4A843]" />
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4A843] font-semibold">
        {text || children}
      </span>
    </div>
  );
}
