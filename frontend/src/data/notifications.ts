export type NotificationType =
  | 'critical_error'
  | 'assigned'
  | 'comment'
  | 'error_rate'
  | 'recipe'
  | 'resolved';

export type NotificationGroup = 'Today' | 'Yesterday' | 'Earlier';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  project: string;
  investigationId?: string;
  timestamp: string;
  group: NotificationGroup;
  read: boolean;
}

export const DEMO_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'critical_error',
    title: 'New critical error detected',
    description: "TypeError: Cannot read properties of undefined (reading 'slotId') on /bookings/new.",
    project: 'Campus Booking Portal',
    investigationId: 'INV-0001',
    timestamp: '4 mins ago',
    group: 'Today',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'recipe',
    title: 'Reproduction recipe generated',
    description: 'Illustrative Playwright recipe REC-01 created for booking submission crash.',
    project: 'Campus Booking Portal',
    investigationId: 'INV-0001',
    timestamp: '18 mins ago',
    group: 'Today',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'assigned',
    title: 'Investigation assigned to Alex Rivera',
    description: 'Room availability filter resets pagination unexpectedly.',
    project: 'Campus Booking Portal',
    investigationId: 'INV-0002',
    timestamp: 'Yesterday, 4:15 PM',
    group: 'Yesterday',
    read: false,
  },
  {
    id: 'notif-4',
    type: 'error_rate',
    title: 'Error rate increased above 4.0%',
    description: 'Session error rate reached 4.8% across /bookings/new.',
    project: 'Campus Booking Portal',
    timestamp: 'Yesterday, 11:30 AM',
    group: 'Yesterday',
    read: true,
  },
  {
    id: 'notif-5',
    type: 'resolved',
    title: 'Investigation resolved',
    description: 'Calendar export timeout (INV-0003) marked as resolved by Sam Patel.',
    project: 'Campus Booking Portal',
    investigationId: 'INV-0003',
    timestamp: '3 days ago',
    group: 'Earlier',
    read: true,
  },
];
