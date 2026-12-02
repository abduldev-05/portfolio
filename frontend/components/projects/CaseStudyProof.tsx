'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '@/components/motion/KineticPrimitives';
import type { EngineeringDecision, ArchitectureNode } from '@/lib/data';

export interface CaseStudyProofProps {
  decisions: EngineeringDecision[];
  nodes: ArchitectureNode[];
}

type ApiStatusState =
  | { mode: 'static' }
  | { mode: 'live'; latencyMs: number };

export default function CaseStudyProof({
  decisions,
  nodes,
}: CaseStudyProofProps) {
  const prefersReduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string>(
    nodes[0]?.id ?? 'input'
  );
  const [apiStatus, setApiStatus] = useState<ApiStatusState>({
    mode: 'static',
  });

  useEffect(() => {
    setActiveNodeId(nodes[0]?.id ?? 'input');
  }, [nodes]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
    const healthUrl = `${apiBase.replace(/\/api\/v1\/?$/, '')}/health`;

    const checkBackend = async () => {
      const startedAt = performance.now();
      try {
        const res = await fetch(healthUrl, {
          method: 'GET',
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!active) return;
        if (res.ok) {
          const latencyMs = Math.max(
            1,
            Math.round(performance.now() - startedAt)
          );
          setApiStatus({ mode: 'live', latencyMs });
          return;
        }
        setApiStatus({ mode: 'static' });
      } catch {
        if (active) {
          setApiStatus({ mode: 'static' });
        }
      } finally {
        clearTimeout(timeoutId);
      }
    };

    checkBackend();

    return () => {
      active = false;
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const activeNode =
    nodes.find((node) => node.id === activeNodeId) || nodes[0] || null;

  return (
    <section
      aria-labelledby="section-engineering-proof"
      className="space-y-8 pt-4 border-t border-[var(--border-subtle)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#D4A843]">
            05 / ENGINEERING PROOF
          </span>
          <h2
            id="section-engineering-proof"
            className="font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[#F0ECD8]"
          >
            Interactive architecture flow
          </h2>
          <p className="font-sans text-sm text-[#B5AFA0]">
            Select any pipeline stage to inspect the stack and data shape.
          </p>
        </div>

        <div className="shrink-0">
          {apiStatus.mode === 'live' ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A843]/40 bg-[#14120C] px-3 py-1 font-mono text-[11px] tabular-nums text-[#D4A843]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.85)] shrink-0"
              />
              <span>Backend Live &middot; {apiStatus.latencyMs}ms</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A843]/30 bg-[#14120C] px-3 py-1 font-mono text-[11px] tabular-nums text-[#B5AFA0]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#D4A843]/75 shrink-0"
              />
              <span>Static Snapshot &middot; Verified Build</span>
            </span>
          )}
        </div>
      </div>

      {nodes.length > 0 && activeNode && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {nodes.map((node, idx) => {
              const isSelected = node.id === activeNode.id;
              const hasNext = idx < nodes.length - 1;
              return (
                <div key={node.id} className="relative">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveNodeId(node.id)}
                    className={`w-full h-full text-left rounded-xl border p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'border-[#F0C060] bg-[#1C1910]'
                        : 'border-[#D4A843]/35 bg-[#12100A] [@media(hover:hover)]:hover:border-[#D4A843]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tabular-nums font-semibold text-[#D4A843]">
                        {node.step}
                      </span>
                      {hasNext && (
                        <ArrowRight
                          size={13}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-[#D4A843]/75 lg:hidden shrink-0"
                        />
                      )}
                    </div>

                    <div className="space-y-1">
                      <span className="block font-serif text-base font-medium leading-[1.25] text-[#F0ECD8]">
                        {node.label}
                      </span>
                      <span className="block font-mono text-[11px] text-[#B5AFA0] truncate">
                        {node.stack}
                      </span>
                    </div>
                  </button>

                  {hasNext && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:flex pointer-events-none absolute top-1/2 -right-3 -translate-y-1/2 z-10 w-3 items-center justify-center text-[#D4A843]"
                    >
                      <ArrowRight size={13} strokeWidth={1.75} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={
                prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
              className="rounded-2xl border border-[#D4A843]/40 bg-[#14120C] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-6 space-y-3 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs tabular-nums font-semibold text-[#D4A843]">
                    {activeNode.step} &middot; {activeNode.label}
                  </span>
                  <span className="rounded-full border border-[#D4A843]/35 bg-[#18160F] px-2.5 py-0.5 font-mono text-[11px] text-[#F0C060]">
                    {activeNode.stack}
                  </span>
                </div>

                <p className="font-sans text-sm sm:text-[15px] leading-[1.65] text-[#B5AFA0]">
                  {activeNode.detail}
                </p>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <div className="bg-[#0A0906] border border-[#F0ECD8]/10 rounded-xl p-4 font-mono text-xs text-[#F0ECD8] overflow-x-auto">
                  <pre className="m-0 whitespace-pre font-mono text-xs leading-[1.6] text-[#F0ECD8]">
                    {activeNode.samplePayload}
                  </pre>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {decisions.length > 0 && (
        <div className="mt-10 pt-2">
          <div className="space-y-1.5">
            <h3 className="font-serif font-normal text-2xl sm:text-3xl leading-[1.15] tracking-[-0.025em] text-[#F0ECD8]">
              Key engineering decisions
            </h3>
            <p className="font-sans text-sm text-[#B5AFA0]">
              The practical trade-offs made while building this system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {decisions.map((decision, idx) => (
              <article
                key={decision.title}
                className="rounded-2xl border border-[#D4A843]/55 bg-[#14120C] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="block font-mono text-xs tabular-nums font-semibold text-[#D4A843]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="font-serif font-semibold text-lg leading-[1.3] text-[#F0ECD8]">
                    {decision.title}
                  </h4>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#F0ECD8]/[0.08]">
                  {[
                    {
                      label: 'Choice',
                      value: decision.choice,
                      highlight: false,
                    },
                    {
                      label: 'Trade-off',
                      value: decision.tradeoff,
                      highlight: false,
                    },
                    {
                      label: 'Result',
                      value: decision.outcome,
                      highlight: true,
                    },
                  ].map((row) => (
                    <div key={row.label} className="space-y-0.5">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#D4A843]">
                        {row.label}
                      </span>
                      <p
                        className={`font-sans text-sm leading-[1.55] ${
                          row.highlight ? 'text-[#F0ECD8]' : 'text-[#B5AFA0]'
                        }`}
                      >
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
