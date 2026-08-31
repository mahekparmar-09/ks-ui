export type TokenStatus = 'BOOKED' | 'CHECKED_IN' | 'SERVING' | 'IN_WEIGHMENT' | 'QUALITY_CHECK' | 'COMPLETED' | 'SKIPPED' | 'REQUEUED';

export type ExceptionStatus = 'Pending' | 'In Progress' | 'Resolved';
export type ExceptionSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export type QualityGrade = 'A' | 'B' | 'C' | 'Rejected';

export interface FarmerInfo {
  id: string;
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  landAreaAcres: number;
  bankAccountMasked?: string;
  ifscCode?: string;
  registrationNumber?: string;
}

export interface QueueItem {
  id: string;
  tokenNumber: string;
  farmer: FarmerInfo;
  produceName: string;
  cropVariety?: string;
  estimatedQuantityKg: number;
  actualAcceptedQuantityKg?: number;
  appointmentTime: string;
  arrivalTime?: string;
  status: TokenStatus;
  statusLabel: string;
  assignedCounter: string;
  waitingAhead: number;
  vehicleNumber?: string;
  vehicleType?: string;
  notes?: string;
  skipReason?: string;
  aiPreCheck?: AIQualityPreCheck;
}

export interface AIQualityPreCheck {
  suggestedGrade: 'A' | 'B' | 'C' | 'Rejected';
  confidence: number;
  moisturePercent: number;
  foreignMatterPercent: number;
  notes: string;
}

export interface WeighmentRecord {
  id: string;
  tokenNumber: string;
  farmerName: string;
  produceName: string;
  grossWeightKg: number;
  tareWeightKg: number;
  netWeightKg: number;
  unit: string;
  recordedBy: string;
  timestamp: string;
}

export interface ProcurementRecord {
  id: string;
  tokenNumber: string;
  farmer: FarmerInfo;
  produceName: string;
  estimatedQuantityKg: number;
  actualAcceptedQuantityKg: number;
  unit: string;
  aiPreCheck: AIQualityPreCheck;
  officerDecision: 'ACCEPT' | 'REJECT' | 'HOLD';
  officialGrade: QualityGrade;
  appliedRatePerQuintal: number;
  appliedRatePerKg: number;
  estimatedTotalAmount: number;
  status: 'Ready for Completion' | 'Completed' | 'Rejected' | 'Held';
  rejectionReason?: string;
  procuredAt: string;
  officerName: string;
}

export interface OperationalException {
  id: string;
  tokenNumber?: string;
  farmerName?: string;
  exceptionType: string;
  description: string;
  status: ExceptionStatus;
  reportedTime: string;
  assignedOfficer?: string;
  resolution?: string;
  resolutionRemarks?: string;
}

export interface OfficerNotification {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  isRead: boolean;
  type: 'backlog' | 'counter' | 'equipment' | 'capacity' | 'supervisor' | 'system';
}

export interface OfficerProfile {
  name: string;
  officerId: string;
  role: string;
  assignedCentre: string;
  location: string;
  mobile: string;
  email: string;
  language: string;
  preferences: {
    queueAlerts: boolean;
    equipmentAlerts: boolean;
    supervisorMessages: boolean;
    systemNotifications: boolean;
  };
}
