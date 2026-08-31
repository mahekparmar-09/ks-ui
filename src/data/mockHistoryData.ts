import type {
  BookingHistoryItem,
  ProcurementHistoryItem,
  PaymentHistoryItem,
  AIAssessmentHistoryItem,
} from "@/types/history";
import type { Language } from "@/i18n/types";

export interface FarmerProfileData {
  name: string;
  guardianName: string;
  mobile: string;
  village: string;
  tehsil: string;
  district: string;
  state: string;
  preferredLanguage: Language;
  notifications: {
    bookingUpdates: boolean;
    queueUpdates: boolean;
    procurementUpdates: boolean;
    paymentUpdates: boolean;
  };
  accessibility: {
    largerText: boolean;
    highContrast: boolean;
    reducedMotion: boolean;
  };
}

export const MOCK_PROFILE: FarmerProfileData = {
  name: "Ramesh Kumar",
  guardianName: "Shri Dinkar Patil",
  mobile: "+91 98765 43210",
  village: "Dindori Road, Kasbe Sukene",
  tehsil: "Niphad",
  district: "Nashik",
  state: "Maharashtra",
  preferredLanguage: "hi",
  notifications: {
    bookingUpdates: true,
    queueUpdates: true,
    procurementUpdates: true,
    paymentUpdates: true,
  },
  accessibility: {
    largerText: false,
    highContrast: false,
    reducedMotion: false,
  },
};

export const MOCK_BOOKING_HISTORY: BookingHistoryItem[] = [
  {
    id: "bk-1",
    bookingId: "KS-BK-00182",
    produceNameEn: "Tomato",
    produceNameHi: "टमाटर",
    produceEmoji: "🍅",
    category: "vegetable",
    centreName: "Nashik Procurement Centre",
    date: "28 Aug 2026",
    timeSlot: "10:00 AM – 10:30 AM",
    token: "A147",
    status: "COMPLETED",
    quantity: 32,
    unit: "kg",
  },
  {
    id: "bk-2",
    bookingId: "KS-BK-00174",
    produceNameEn: "Onion",
    produceNameHi: "प्याज",
    produceEmoji: "🧅",
    category: "vegetable",
    centreName: "Nashik Procurement Centre",
    date: "30 Aug 2026",
    timeSlot: "09:00 AM – 09:30 AM",
    token: "B204",
    status: "COMPLETED",
    quantity: 50,
    unit: "kg",
  },
  {
    id: "bk-3",
    bookingId: "KS-BK-00159",
    produceNameEn: "Wheat",
    produceNameHi: "गेहूं",
    produceEmoji: "🌾",
    category: "crop",
    centreName: "Niphad Grain & Onion Mandi",
    date: "20 Aug 2026",
    timeSlot: "11:00 AM – 11:30 AM",
    token: "C089",
    status: "COMPLETED",
    quantity: 80,
    unit: "kg",
  },
  {
    id: "bk-4",
    bookingId: "KS-BK-00142",
    produceNameEn: "Potato",
    produceNameHi: "आलू",
    produceEmoji: "🥔",
    category: "vegetable",
    centreName: "Dindori Farmer Service Centre",
    date: "12 Aug 2026",
    timeSlot: "02:00 PM – 02:30 PM",
    token: "A092",
    status: "CANCELLED",
    quantity: 60,
    unit: "kg",
  },
];

export const MOCK_PROCUREMENT_HISTORY: ProcurementHistoryItem[] = [
  {
    id: "pr-1",
    procurementId: "KS-2026-00147",
    bookingId: "KS-BK-00174",
    produceNameEn: "Onion",
    produceNameHi: "प्याज",
    produceEmoji: "🧅",
    category: "vegetable",
    centreName: "Nashik Procurement Centre",
    date: "30 Aug 2026",
    estimatedQuantity: 50,
    acceptedQuantity: 47.5,
    unit: "kg",
    qualityGrade: "Grade A",
    appliedRate: 22,
    totalAmount: 1045,
    paymentStatus: "PAID",
    transactionRef: "TXN-839201",
  },
  {
    id: "pr-2",
    procurementId: "KS-2026-00138",
    bookingId: "KS-BK-00182",
    produceNameEn: "Tomato",
    produceNameHi: "टमाटर",
    produceEmoji: "🍅",
    category: "vegetable",
    centreName: "Nashik Procurement Centre",
    date: "28 Aug 2026",
    estimatedQuantity: 35,
    acceptedQuantity: 32,
    unit: "kg",
    qualityGrade: "Grade A",
    appliedRate: 24,
    totalAmount: 768,
    paymentStatus: "PROCESSING",
    transactionRef: "TXN-819302",
  },
  {
    id: "pr-3",
    procurementId: "KS-2026-00112",
    bookingId: "KS-BK-00159",
    produceNameEn: "Wheat",
    produceNameHi: "गेहूं",
    produceEmoji: "🌾",
    category: "crop",
    centreName: "Niphad Grain & Onion Mandi",
    date: "20 Aug 2026",
    estimatedQuantity: 80,
    acceptedQuantity: 80,
    unit: "kg",
    qualityGrade: "Grade A",
    appliedRate: 24,
    totalAmount: 1920,
    paymentStatus: "PAID",
    transactionRef: "TXN-798401",
  },
];

export const MOCK_PAYMENT_HISTORY: PaymentHistoryItem[] = [
  {
    id: "pm-1",
    transactionRef: "TXN-839201",
    procurementId: "KS-2026-00147",
    produceNameEn: "Onion",
    produceNameHi: "प्याज",
    produceEmoji: "🧅",
    amount: 1045,
    date: "30 Aug 2026",
    status: "PAID",
    paymentMode: "Direct Bank Transfer (DBT)",
    bankAccountMasked: "State Bank of India (••• 4892)",
  },
  {
    id: "pm-2",
    transactionRef: "TXN-819302",
    procurementId: "KS-2026-00138",
    produceNameEn: "Tomato",
    produceNameHi: "टमाटर",
    produceEmoji: "🍅",
    amount: 768,
    date: "28 Aug 2026",
    status: "PROCESSING",
    paymentMode: "Direct Bank Transfer (DBT)",
    bankAccountMasked: "State Bank of India (••• 4892)",
  },
  {
    id: "pm-3",
    transactionRef: "TXN-798401",
    procurementId: "KS-2026-00112",
    produceNameEn: "Wheat",
    produceNameHi: "गेहूं",
    produceEmoji: "🌾",
    amount: 1920,
    date: "20 Aug 2026",
    status: "PAID",
    paymentMode: "Direct Bank Transfer (DBT)",
    bankAccountMasked: "State Bank of India (••• 4892)",
  },
];

export const MOCK_AI_ASSESSMENT_HISTORY: AIAssessmentHistoryItem[] = [
  {
    id: "ai-1",
    produceNameEn: "Tomato",
    produceNameHi: "टमाटर",
    produceEmoji: "🍅",
    assessmentDate: "27 Aug 2026",
    grade: "Grade A",
    confidencePercent: 92,
    confidenceLabel: "High Confidence",
    observations: [
      "Good overall uniform red color",
      "Firm texture appearance",
      "No visible pest marks or deep cuts",
    ],
    referencePriceMin: 2200,
    referencePriceMax: 2600,
    referenceUnit: "₹ / quintal",
  },
  {
    id: "ai-2",
    produceNameEn: "Onion",
    produceNameHi: "प्याज",
    produceEmoji: "🧅",
    assessmentDate: "25 Aug 2026",
    grade: "Grade A",
    confidencePercent: 84,
    confidenceLabel: "High Confidence",
    observations: [
      "Well-cured outer dry skin",
      "Uniform medium bulb size",
      "Minor surface dust blemishes (non-critical)",
    ],
    referencePriceMin: 2000,
    referencePriceMax: 2300,
    referenceUnit: "₹ / quintal",
  },
  {
    id: "ai-3",
    produceNameEn: "Potato",
    produceNameHi: "आलू",
    produceEmoji: "🥔",
    assessmentDate: "10 Aug 2026",
    grade: "Grade B",
    confidencePercent: 78,
    confidenceLabel: "Medium Confidence",
    observations: [
      "Adequate skin firmness",
      "Minor surface variations observed",
      "Slight greening on a small percentage",
    ],
    referencePriceMin: 1400,
    referencePriceMax: 1700,
    referenceUnit: "₹ / quintal",
  },
];
