import { OperationalException } from '../types/officerTypes';

export const mockExceptionsData: OperationalException[] = [
  {
    id: 'EXC-018',
    tokenNumber: 'K-018',
    farmerName: 'Mahesh Pawar',
    exceptionType: 'Document Issue',
    description: 'Land record document unavailable',
    status: 'Pending',
    reportedTime: '10:22 AM',
    assignedOfficer: 'Ramesh Patil',
  },
  {
    id: 'EXC-019',
    tokenNumber: 'K-019',
    farmerName: 'Sunita More',
    exceptionType: 'Weighing Machine Unavailable',
    description: 'Weighing machine #2 unavailable',
    status: 'In Progress',
    reportedTime: '10:41 AM',
    assignedOfficer: 'Ramesh Patil',
  },
  {
    id: 'EXC-020',
    tokenNumber: 'K-020',
    farmerName: 'Rahul Patil',
    exceptionType: 'Farmer No-Show',
    description: 'Farmer did not arrive',
    status: 'Resolved',
    reportedTime: '10:55 AM',
    assignedOfficer: 'Ramesh Patil',
    resolution: 'Token marked as No-Show after 3 announcements.',
    resolutionRemarks: 'Farmer notified via SMS.',
  },
];
