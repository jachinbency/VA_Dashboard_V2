'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils';

type HeatMode = 'Peak Hour' | 'Full Day';

export function HeatMapCard(): JSX.Element {
  const [mode, setMode] = useState<HeatMode>('Peak Hour');

  return (
    <GlassCard>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold tracking-wide text-slate-100">Store Heat Map</h3>
        <div className="rounded-xl border border-glass-border bg-slate-900/40 p-1">
          {(['Peak Hour', 'Full Day'] as HeatMode[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setMode(option)}
              className={cn(
                'rounded-lg px-3 py-1 text-xs transition',
                mode === option ? 'bg-neon-violet/30 text-white' : 'text-slate-400',
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-glass-border bg-slate-950/70 p-4">
        <svg viewBox="0 0 400 240" className="h-56 w-full">
          <rect x="20" y="20" width="360" height="200" rx="16" fill="rgba(30,41,59,0.8)" stroke="rgba(148,163,184,0.3)" />
          <rect x="50" y="45" width="120" height="70" rx="10" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.2)" />
          <rect x="185" y="45" width="160" height="45" rx="10" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.2)" />
          <rect x="185" y="105" width="160" height="85" rx="10" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.2)" />
          <rect x="50" y="130" width="120" height="60" rx="10" fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.2)" />
        </svg>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_38%,rgba(56,189,248,0.4),transparent_20%),radial-gradient(circle_at_68%_65%,rgba(239,68,68,0.55),transparent_24%),radial-gradient(circle_at_44%_72%,rgba(234,179,8,0.38),transparent_18%)]" />
        <motion.div
          className="pointer-events-none absolute left-[64%] top-[55%] h-16 w-16 rounded-full bg-red-500/35 blur-2xl"
          animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </GlassCard>
  );
}
