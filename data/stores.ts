export type TrafficLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export interface StoreRecord {
  id: string;
  name: string;
  maleCount: number;
  femaleCount: number;
  activeStaff: number;
  alerts: number;
  trafficLevel: TrafficLevel;
}

export const stores: StoreRecord[] = [
  { id: 's-01', name: 'Harbor Point', maleCount: 84, femaleCount: 102, activeStaff: 18, alerts: 1, trafficLevel: 'High' },
  { id: 's-02', name: 'Aurora Plaza', maleCount: 73, femaleCount: 91, activeStaff: 15, alerts: 0, trafficLevel: 'Moderate' },
  { id: 's-03', name: 'Coral Central', maleCount: 96, femaleCount: 117, activeStaff: 21, alerts: 2, trafficLevel: 'High' },
  { id: 's-04', name: 'Violet Heights', maleCount: 62, femaleCount: 79, activeStaff: 13, alerts: 0, trafficLevel: 'Low' },
  { id: 's-05', name: 'Neon Wharf', maleCount: 110, femaleCount: 98, activeStaff: 23, alerts: 3, trafficLevel: 'Critical' },
  { id: 's-06', name: 'Tidal Galleria', maleCount: 81, femaleCount: 88, activeStaff: 16, alerts: 1, trafficLevel: 'Moderate' },
  { id: 's-07', name: 'Spectrum Bay', maleCount: 68, femaleCount: 95, activeStaff: 14, alerts: 0, trafficLevel: 'Moderate' },
  { id: 's-08', name: 'Bluefin Arcade', maleCount: 75, femaleCount: 83, activeStaff: 17, alerts: 1, trafficLevel: 'Moderate' },
  { id: 's-09', name: 'Pulse Marina', maleCount: 89, femaleCount: 110, activeStaff: 19, alerts: 2, trafficLevel: 'High' },
  { id: 's-10', name: 'Echo Terminal', maleCount: 58, femaleCount: 67, activeStaff: 12, alerts: 0, trafficLevel: 'Low' },
  { id: 's-11', name: 'Prism Exchange', maleCount: 104, femaleCount: 123, activeStaff: 24, alerts: 2, trafficLevel: 'Critical' },
];
