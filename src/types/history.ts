export type HistoryTab = "history" | "profile";

export type HistoryFilter = "all" | "bookings" | "procurement" | "payments" | "assessments";

export interface BookingHistoryItem {
  id: string;
  bookingId: string;
  produceNameEn: string;
  produceNameHi: string;
  produceEmoji: string;
  category: "crop" | "vegetable";
  centreName: string;
  date: string;
  timeSlot: string;
  token: string;
  status: "BOOKED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";
  quantity: number;
  unit: "kg" | "quintal";
}

export interface ProcurementHistoryItem {
  id: string;
  procurementId: string;
  bookingId?: string;
  produceNameEn: string;
  produceNameHi: string;
  produceEmoji: string;
  category: "crop" | "vegetable";
  centreName: string;
  date: string;
  estimatedQuantity: number;
  acceptedQuantity: number;
  unit: "kg" | "quintal";
  qualityGrade: "Grade A" | "Grade B" | "Grade C" | "Rejected";
  appliedRate: number; // in ₹/kg or ₹/quintal
  totalAmount: number;
  paymentStatus: "PAID" | "PROCESSING" | "FAILED" | "EXCEPTION";
  transactionRef?: string;
  rejectionReason?: string;
}

export interface PaymentHistoryItem {
  id: string;
  transactionRef: string;
  procurementId: string;
  produceNameEn: string;
  produceNameHi: string;
  produceEmoji: string;
  amount: number;
  date: string;
  status: "PAID" | "PROCESSING" | "FAILED" | "EXCEPTION";
  paymentMode: string;
  bankAccountMasked?: string;
}

export interface AIAssessmentHistoryItem {
  id: string;
  produceNameEn: string;
  produceNameHi: string;
  produceEmoji: string;
  assessmentDate: string;
  grade: "Grade A" | "Grade B" | "Grade C" | "Low Confidence";
  confidencePercent: number;
  confidenceLabel: "High Confidence" | "Medium Confidence" | "Low Confidence";
  observations: string[];
  referencePriceMin?: number;
  referencePriceMax?: number;
  referenceUnit?: string;
  imageUrl?: string;
}
