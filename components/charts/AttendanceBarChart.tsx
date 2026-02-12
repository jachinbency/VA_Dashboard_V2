'use client';

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const attendanceData = [
  { store: 'S1', attended: 26, unattended: 3 },
  { store: 'S2', attended: 20, unattended: 5 },
  { store: 'S3', attended: 28, unattended: 2 },
  { store: 'S4', attended: 19, unattended: 4 },
  { store: 'S5', attended: 30, unattended: 6 },
];

export function AttendanceBarChart(): JSX.Element {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={attendanceData}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
          <XAxis dataKey="store" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ background: '#0f172a', borderColor: 'rgba(148,163,184,0.3)', borderRadius: '12px' }} />
          <Legend />
          <Bar dataKey="attended" fill="#22c55e" radius={[6, 6, 0, 0]} animationDuration={900} />
          <Bar dataKey="unattended" fill="#ef4444" radius={[6, 6, 0, 0]} animationDuration={1100} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
