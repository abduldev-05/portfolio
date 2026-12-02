import React from 'react';

export default function SectionDivider({
  label,
  index,
}: {
  label?: string;
  index?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="relative w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-4 pointer-events-none select-none bg-[#111008]"
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        <div className="flex-1 h-px bg-white/[0.08]" />
        {index ? (
          <div className="mx-4 flex items-center gap-2 px-3 py-1 rounded-md bg-[#242219] border border-[#D4A843]/25 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A843]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A843] font-semibold">
              {index} {label ? `· ${label}` : ''}
            </span>
          </div>
        ) : (
          <div className="w-1.5 h-1.5 mx-3 rotate-45 border border-[#D4A843]/35 bg-[#242219]" />
        )}
        <div className="flex-1 h-px bg-white/[0.08]" />
      </div>
    </div>
  );
}
