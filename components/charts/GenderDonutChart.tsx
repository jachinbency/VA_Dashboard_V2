'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatPercentage } from '@/lib/utils';

interface GenderDonutChartProps {
  maleCount: number;
  femaleCount: number;
}

export function GenderDonutChart({ maleCount, femaleCount }: GenderDonutChartProps): JSX.Element {
  const total = maleCount + femaleCount;
  const data = [
    { name: 'Male', value: maleCount, color: '#38bdf8' },
    { name: 'Female', value: femaleCount, color: '#ec4899' },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={4}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#0f172a', borderColor: 'rgba(148,163,184,0.3)', borderRadius: '12px' }}
            formatter={(value: number, name: string) => [
              `${value} (${formatPercentage((value / total) * 100)})`,
              name,
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        {data.map((item) => (
          <div key={item.name} className="rounded-lg border border-glass-border bg-slate-900/50 p-2">
            <p style={{ color: item.color }} className="font-semibold">
              {item.name}
            </p>
            <p>{item.value} ({formatPercentage((item.value / total) * 100)})</p>
          </div>
        ))}
      </div>
    </div>
  );
}
