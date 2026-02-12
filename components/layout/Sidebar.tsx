'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Camera, FileBarChart2, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Live Cam View', href: '/live-cam-view', icon: Camera },
  { label: 'Reports Center', href: '/reports-center', icon: FileBarChart2 },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps): JSX.Element {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-glass-border bg-glass-bg/90 backdrop-blur-glass transition-all duration-300',
        collapsed ? 'w-20' : 'w-72',
      )}
    >
      <div className="flex items-center justify-between border-b border-glass-border p-5">
        {!collapsed && <h1 className="text-sm font-semibold tracking-[0.2em] text-neon-blue">VIBGYOR OPS</h1>}
        <button
          type="button"
          onClick={onToggle}
          className="rounded-full border border-glass-border bg-slate-950/40 p-2 text-neon-blue transition hover:shadow-glow"
          aria-label="Toggle Sidebar"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
      <nav className="mt-5 flex flex-1 flex-col gap-2 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition',
                isActive && 'bg-slate-800/40 text-white',
              )}
            >
              <span
                className={cn(
                  'absolute left-0 top-1/2 h-0 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-neon-blue to-neon-violet transition-all duration-300',
                  isActive ? 'h-8' : 'group-hover:h-6',
                )}
              />
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
