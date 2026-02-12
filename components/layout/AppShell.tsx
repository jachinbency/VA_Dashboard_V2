import type { ReactNode } from 'react';
'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps): JSX.Element {
  const [collapsed, setCollapsed] = useState<boolean>(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-base-deepNavy">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-ambient-radial" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-30 dashboard-grid" />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
      <main className={cn('min-h-screen p-6 transition-all duration-300', collapsed ? 'ml-20' : 'ml-72')}>
        <Header />
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
