'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface InteractionPoint {
  hour: string;
  duration: number;
}

const durationData: InteractionPoint[] = [
  { hour: '09:00', duration: 4 },
  { hour: '11:00', duration: 6 },
  { hour: '13:00', duration: 8 },
  { hour: '15:00', duration: 7 },
  { hour: '17:00', duration: 9 },
  { hour: '19:00', duration: 5 },
];

export function InteractionDurationLineChart(): JSX.Element {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <AreaChart data={durationData}>
          <defs>
            <linearGradient id="durationGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="durationFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
          <XAxis dataKey="hour" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(148,163,184,0.3)', borderRadius: '12px' }} />
          <Area
            type="monotone"
            dataKey="duration"
            stroke="url(#durationGradient)"
            fill="url(#durationFill)"
            strokeWidth={3}
            animationDuration={1200}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
