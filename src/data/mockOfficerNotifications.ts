import { OfficerNotification } from '../types/officerTypes';

export const mockOfficerNotifications: OfficerNotification[] = [
  {
    id: 'NOTIF-1',
    title: 'High Queue Backlog',
    description: '12 farmers are currently waiting.',
    timeAgo: '5 min ago',
    isRead: false,
    type: 'backlog',
  },
  {
    id: 'NOTIF-2',
    title: 'Counter 3 Paused',
    description: 'Counter temporarily unavailable.',
    timeAgo: '18 min ago',
    isRead: false,
    type: 'counter',
  },
  {
    id: 'NOTIF-3',
    title: 'Weighing Equipment Alert',
    description: 'Weighing machine #2 requires inspection.',
    timeAgo: '32 min ago',
    isRead: false,
    type: 'equipment',
  },
  {
    id: 'NOTIF-4',
    title: 'Slot Capacity Warning',
    description: "Today's afternoon capacity is nearing its limit.",
    timeAgo: '1 hr ago',
    isRead: true,
    type: 'capacity',
  },
  {
    id: 'NOTIF-5',
    title: 'Supervisor Message',
    description: 'Please verify pending exception K-018.',
    timeAgo: '2 hrs ago',
    isRead: true,
    type: 'supervisor',
  },
  {
    id: 'NOTIF-6',
    title: 'System Alert',
    description: 'Daily procurement report is ready.',
    timeAgo: '3 hrs ago',
    isRead: true,
    type: 'system',
  },
];
