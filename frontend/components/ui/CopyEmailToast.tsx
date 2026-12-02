'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { MOTION_EASE } from '@/components/motion/KineticPrimitives';

export function useCopyEmail(email: string, durationMs = 2200) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyEmail = useCallback(() => {
    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, durationMs);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
  }, [email, durationMs]);

  return { copied, copyEmail };
}

export function CopyEmailToast({ visible }: { visible: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className="fixed bottom-20 md:bottom-6 right-5 z-50 pointer-events-none inline-flex items-center gap-2 rounded-full border border-[#D4A843]/60 bg-[#14120C]/95 px-4 py-2.5 font-mono text-xs text-[#F0ECD8] shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#D4A843]/20 text-[#D4A843]">
            <Check size={11} strokeWidth={2} aria-hidden="true" />
          </span>
          <span>Email copied to clipboard</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
