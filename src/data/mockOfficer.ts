import { OfficerProfile } from '../types/officerTypes';

export const mockOfficerProfile: OfficerProfile = {
  name: 'Ramesh Patil',
  officerId: 'OFF-NSK-0042',
  role: 'Procurement Officer',
  assignedCentre: 'Nashik Procurement Centre',
  location: 'Nashik, Maharashtra',
  mobile: '+91 98765 43210',
  email: 'officer@example.com',
  language: 'English',
  preferences: {
    queueAlerts: true,
    equipmentAlerts: true,
    supervisorMessages: true,
    systemNotifications: true,
  },
};

export const mockDashboardKPIs = {
  totalBooked: 48,
  checkedIn: 31,
  waiting: 12,
  completed: 19,
  pendingProcurement: 12,
  currentlyServingToken: 'K-023',
  currentlyServingFarmer: 'Ramesh Patil',
  currentlyServingProduce: 'Wheat',
  currentlyServingEstQty: 'Approx. 180 kg',
  currentlyServingCounter: 'Counter 2',
  estimatedBacklog: '~42 min',
  centreName: 'Nashik Procurement Centre',
  centreLocation: 'Nashik, Maharashtra',
  centreStatus: 'Centre Open',
  activeCounters: '3 / 4 Active',
  operatingStatus: 'Moving Normally',
};
