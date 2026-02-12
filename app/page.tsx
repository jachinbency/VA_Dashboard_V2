'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, UserCheck, Users, Waves } from 'lucide-react';
import { stores, StoreRecord } from '@/data/stores';
import { GlassCard } from '@/components/ui/GlassCard';
import { StoreCarousel } from '@/components/store/StoreCarousel';
import { cn } from '@/lib/utils';
import { GenderDonutChart } from '@/components/charts/GenderDonutChart';
import { InteractionDurationLineChart } from '@/components/charts/InteractionDurationLineChart';
import { AttendanceBarChart } from '@/components/charts/AttendanceBarChart';
import { ActiveStaffRing } from '@/components/charts/ActiveStaffRing';
import { HeatMapCard } from '@/components/charts/HeatMapCard';

type ViewMode = 'Network Overview' | 'Store Detail View';

const trafficScore: Record<StoreRecord['trafficLevel'], number> = {
  Low: 25,
  Moderate: 50,
  High: 75,
  Critical: 100,
};

export default function DashboardPage(): JSX.Element {
  const [viewMode, setViewMode] = useState<ViewMode>('Network Overview');
  const [selectedStore, setSelectedStore] = useState<StoreRecord>(stores[0]);

  const metrics = useMemo(() => {
    const maleTotal = stores.reduce((acc, store) => acc + store.maleCount, 0);
    const femaleTotal = stores.reduce((acc, store) => acc + store.femaleCount, 0);
    const activeStaff = stores.reduce((acc, store) => acc + store.activeStaff, 0);
    const alerts = stores.reduce((acc, store) => acc + store.alerts, 0);
    const avgTraffic = Math.round(stores.reduce((acc, store) => acc + trafficScore[store.trafficLevel], 0) / stores.length);

    return {
      maleTotal,
      femaleTotal,
      customers: maleTotal + femaleTotal,
      activeStaff,
      alerts,
      avgTraffic,
    };
  }, []);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-4">
        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-300">Total Customers</p>
            <Users size={18} className="text-neon-blue" />
          </div>
          <p className="text-3xl font-bold">{metrics.customers}</p>
          <p className="mt-2 text-xs text-slate-400">
            M: <span className="text-neon-blue">{metrics.maleTotal}</span> • F: <span className="text-neon-pink">{metrics.femaleTotal}</span>
          </p>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-300">Active Staff</p>
            <UserCheck size={18} className="text-neon-green" />
          </div>
          <p className="text-3xl font-bold">{metrics.activeStaff}</p>
          <p className="mt-2 text-xs text-slate-400">Across {stores.length} stores</p>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-300">Active Alerts</p>
            <AlertTriangle size={18} className="text-neon-pink" />
          </div>
          <p className="text-3xl font-bold">{metrics.alerts}</p>
          <p className="mt-2 text-xs text-slate-400">Requires immediate supervisory checks</p>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm text-slate-300">Store Traffic Intensity</p>
            <Waves size={18} className="text-neon-violet" />
          </div>
          <p className="text-3xl font-bold">{metrics.avgTraffic}%</p>
          <div className="mt-3 h-2 rounded-full bg-slate-800">
            <div className="h-2 rounded-full bg-gradient-to-r from-neon-blue via-neon-violet to-neon-pink" style={{ width: `${metrics.avgTraffic}%` }} />
          </div>
        </GlassCard>
      </section>

      <GlassCard className="space-y-5">
        <div className="inline-flex rounded-xl border border-glass-border bg-slate-950/40 p-1">
          {(['Network Overview', 'Store Detail View'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={cn(
                'rounded-lg px-4 py-2 text-sm transition',
                viewMode === mode ? 'bg-gradient-to-r from-neon-blue/30 to-neon-violet/30 text-white' : 'text-slate-400',
              )}
            >
              {mode}
            </button>
          ))}
        </div>

        {viewMode === 'Store Detail View' ? (
          <StoreCarousel stores={stores} selectedStore={selectedStore} setSelectedStore={setSelectedStore} />
        ) : (
          <p className="text-sm text-slate-300">Network Overview enabled. Monitoring aggregate health signals across all stores.</p>
        )}
      </GlassCard>

      <section className="grid gap-4 xl:grid-cols-3">
        <GlassCard className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wide text-slate-100">Staff Monitor</h3>
          <ActiveStaffRing active={selectedStore.activeStaff} total={30} />
          <AttendanceBarChart />
        </GlassCard>

        <GlassCard className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wide text-slate-100">Customer Analytics</h3>
          <GenderDonutChart maleCount={selectedStore.maleCount} femaleCount={selectedStore.femaleCount} />
          <InteractionDurationLineChart />
        </GlassCard>

        <div className="space-y-4">
          <GlassCard>
            <h3 className="mb-3 text-sm font-semibold tracking-wide text-slate-100">Service Monitor</h3>
            <p className="text-sm text-slate-300">Selected Store: <span className="font-semibold text-neon-blue">{selectedStore.name}</span></p>
            <p className="mt-2 text-sm text-slate-400">Traffic Level: {selectedStore.trafficLevel}</p>
            <p className="text-sm text-slate-400">Open Alerts: {selectedStore.alerts}</p>
          </GlassCard>
          <HeatMapCard />
        </div>
      </section>
    </div>
  );
}
