import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps): JSX.Element {
  return (
    <div
      className={cn(
        'rounded-2xl border border-glass-border bg-glass-bg p-5 backdrop-blur-glass shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow',
        className,
      )}
    >
      {children}
    </div>
  );
}
