'use client';

import { useEffect, useState } from 'react';
import { MoonStar } from 'lucide-react';

export function Header(): JSX.Element {
  const [now, setNow] = useState<string>('');

  useEffect(() => {
    const tick = (): void => {
      setNow(
        new Intl.DateTimeFormat('en-US', {
          dateStyle: 'full',
          timeStyle: 'medium',
        }).format(new Date()),
      );
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="flex items-center justify-between rounded-2xl border border-glass-border bg-glass-bg px-6 py-4 backdrop-blur-glass shadow-card">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">System Time</p>
        <p className="text-sm font-medium text-slate-100">{now}</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="rounded-xl border border-glass-border bg-slate-950/50 px-3 py-2 text-xs font-semibold text-neon-violet transition hover:shadow-glow"
        >
          <span className="inline-flex items-center gap-2">
            <MoonStar size={14} /> Mode Toggle
          </span>
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-neon-blue/60 bg-gradient-to-br from-neon-blue/30 to-neon-violet/40 text-sm font-semibold text-white">
          SA
        </div>
      </div>
    </header>
  );
}
