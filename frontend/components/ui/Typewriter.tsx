'use client';

import { useEffect, useState } from 'react';

const ROLES = [
  'Autonomous AI Agents (GIAIC)',
  'Data Science & Predictive ML',
  'Next.js 16 & FastAPI Systems',
];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'waiting' | 'deleting'>('typing');
  const [charPos, setCharPos] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (phase === 'typing') {
      if (charPos < ROLES[index].length) {
        timer = setTimeout(() => {
          setDisplayed(ROLES[index].slice(0, charPos + 1));
          setCharPos((c) => c + 1);
        }, 50);
      } else {
        timer = setTimeout(() => setPhase('waiting'), 2000);
      }
    } else if (phase === 'waiting') {
      timer = setTimeout(() => setPhase('deleting'), 200);
    } else {
      if (charPos > 0) {
        timer = setTimeout(() => {
          setDisplayed(ROLES[index].slice(0, charPos - 1));
          setCharPos((c) => c - 1);
        }, 28);
      } else {
        setIndex((i) => (i + 1) % ROLES.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timer);
  }, [phase, charPos, index]);

  return (
    <span className="text-[#F0C060] font-semibold whitespace-nowrap inline-flex items-center">
      {displayed}
      <span className="inline-block w-[2px] h-[1.1em] bg-[#D4A843] ml-1.5 animate-pulse" />
    </span>
  );
}
