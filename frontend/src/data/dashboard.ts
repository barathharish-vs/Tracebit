import type { DashboardMetrics } from '../types/tracebit';

export const DEMO_DASHBOARD: DashboardMetrics = {
  projectName: 'Campus Booking Portal',
  totalSessions: 1420,
  totalErrors: 173,
  activeInvestigations: 2,
  errorRate: '4.8%',
  errorTrend: [
    { day: 'Mon', errors: 18, sessions: 190 },
    { day: 'Tue', errors: 24, sessions: 210 },
    { day: 'Wed', errors: 15, sessions: 185 },
    { day: 'Thu', errors: 31, sessions: 240 },
    { day: 'Fri', errors: 49, sessions: 280 },
    { day: 'Sat', errors: 20, sessions: 155 },
    { day: 'Sun', errors: 16, sessions: 160 },
  ],
  topAffectedPages: [
    { path: '/bookings/new', errors: 128, sessions: 42 },
    { path: '/rooms', errors: 34, sessions: 19 },
    { path: '/bookings/history', errors: 11, sessions: 7 },
  ],
};
