export type ProcurementJourneyStepId =
  | "booked"
  | "checked_in"
  | "received"
  | "weighed"
  | "accepted"
  | "rejected"
  | "processing"
  | "paid";

export interface JourneyStep {
  id: ProcurementJourneyStepId;
  labelEn: string;
  labelHi: string;
  descriptionEn?: string;
  descriptionHi?: string;
  timestamp?: string;
  status: "completed" | "current" | "upcoming" | "rejected";
}

export type ProcurementStatusType =
  | "BOOKED"
  | "CHECKED_IN"
  | "RECEIVED"
  | "WEIGHED"
  | "ACCEPTED"
  | "REJECTED"
  | "PAYMENT_PROCESSING"
  | "PAID";

export type PaymentStatusType = "PROCESSING" | "PAID" | "FAILED" | "EXCEPTION";

export interface ProcurementDetails {
  id: string;
  procurementId: string;
  bookingId: string;
  token: string;
  farmerName: string;
  farmerMobile: string;
  produceNameEn: string;
  produceNameHi: string;
  produceEmoji: string;
  category: "crop" | "vegetable";
  centreName: string;
  centreLocation: string;
  date: string;
  estimatedQuantity: number;
  acceptedQuantity: number;
  unit: "kg" | "quintal";
  qualityGrade: string;
  appliedRate: number; // in ₹ per kg
  totalAmount: number;
  status: ProcurementStatusType;
  paymentStatus: PaymentStatusType;
  paymentDate?: string;
  transactionRef?: string;
  paymentMode?: string;
  bankAccountMasked?: string;
  rejectionReason?: string;
  steps: JourneyStep[];
}
