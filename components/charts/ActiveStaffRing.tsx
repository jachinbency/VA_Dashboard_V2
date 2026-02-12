'use client';

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { formatPercentage } from '@/lib/utils';

interface ActiveStaffRingProps {
  active: number;
  total: number;
}

export function ActiveStaffRing({ active, total }: ActiveStaffRingProps): JSX.Element {
  const ratio = total === 0 ? 0 : (active / total) * 100;
  const data = [
    { name: 'active', value: active },
    { name: 'remaining', value: Math.max(total - active, 0) },
  ];

  return (
    <div className="relative h-52 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={58} outerRadius={76} startAngle={90} endAngle={-270}>
            <Cell fill="#22c55e" />
            <Cell fill="rgba(148,163,184,0.2)" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-2xl font-bold text-neon-green">{formatPercentage(ratio)}</p>
        <p className="text-xs text-slate-400">Active Staff Ratio</p>
        <p className="text-sm text-slate-300">{active}/{total}</p>
      </div>
    </div>
  );
}
