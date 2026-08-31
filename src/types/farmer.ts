import type { Language } from "@/i18n/types";

export interface Farmer {
  id: string;
  name: string;
  location: string;
  preferredLanguage: Language;
}

export interface FarmerProfile {
  id: string;
  name: string;
  mobile: string;
  preferredLanguage: Language;
}

export type ProduceCategory = "crop" | "vegetable";

export interface Produce {
  id: string;
  category: ProduceCategory;
  nameEn: string;
  nameHi: string;
  nameMr?: string;
  emoji: string;
}

export type QuantityUnit = "kg" | "quintal";

export type BookingStatus =
  | "BOOKED"
  | "CHECKED_IN"
  | "CALLED"
  | "IN_SERVICE"
  | "COMPLETED";

export interface Booking {
  id: string;
  centreId: string;
  centreName: string;
  centreLocation: string;
  produce: Produce;
  quantity: number;
  unit: QuantityUnit;
  date: string; // ISO date
  timeStart: string;
  timeEnd: string;
  token: string;
  status: BookingStatus;
}

export type ProcurementStepId =
  | "booking_confirmed"
  | "checked_in"
  | "produce_received"
  | "weighed"
  | "accepted_rejected"
  | "payment_processing"
  | "paid";

export type ProcurementStepState = "completed" | "current" | "upcoming";

export interface ProcurementStep {
  id: ProcurementStepId;
  state: ProcurementStepState;
}

export type PaymentStatus = "PROCESSING" | "COMPLETED";

export interface Payment {
  bookingId: string;
  amount: number;
  status: PaymentStatus;
  reference: string;
}

export type NotificationType =
  | "BOOKING_CONFIRMED"
  | "APPOINTMENT_REMINDER"
  | "QUEUE_DELAY"
  | "TURN_APPROACHING"
  | "TOKEN_CALLED"
  | "PRODUCE_RECEIVED"
  | "WEIGHED"
  | "ACCEPTED"
  | "REJECTED"
  | "PAYMENT_PROCESSING"
  | "PAYMENT_COMPLETED";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string; // ISO datetime
  read: boolean;
}
