import type {
  Farmer,
  Booking,
  Produce,
  ProcurementStep,
  Payment,
  AppNotification,
} from "@/types/farmer";

// NOTE: This is realistic demo/mock data for the KisanSetu prototype.
// It is intentionally separated from UI components so it can later be
// replaced with real API responses without changing component code.

export const PRODUCE_CATALOG: Record<string, Produce> = {
  wheat: { id: "wheat", category: "crop", nameEn: "Wheat", nameHi: "गेहूं", emoji: "🌾" },
  rice: { id: "rice", category: "crop", nameEn: "Rice", nameHi: "चावल", emoji: "🌾" },
  maize: { id: "maize", category: "crop", nameEn: "Maize", nameHi: "मक्का", emoji: "🌽" },
  pulses: { id: "pulses", category: "crop", nameEn: "Pulses", nameHi: "दालें", emoji: "🫘" },
  tomato: { id: "tomato", category: "vegetable", nameEn: "Tomato", nameHi: "टमाटर", emoji: "🍅" },
  onion: { id: "onion", category: "vegetable", nameEn: "Onion", nameHi: "प्याज", emoji: "🧅" },
  potato: { id: "potato", category: "vegetable", nameEn: "Potato", nameHi: "आलू", emoji: "🥔" },
  carrot: { id: "carrot", category: "vegetable", nameEn: "Carrot", nameHi: "गाजर", emoji: "🥕" },
};

export const MOCK_FARMER: Farmer = {
  id: "farmer-1024",
  name: "Ramesh Patil",
  location: "Nashik, Maharashtra",
  preferredLanguage: "en",
};

export const MOCK_ACTIVE_BOOKING: Booking = {
  id: "KS1024",
  centreId: "nashik",
  centreName: "Nashik Procurement Centre",
  centreLocation: "Nashik, Maharashtra",
  produce: PRODUCE_CATALOG.wheat,
  quantity: 250,
  unit: "kg",
  date: new Date().toISOString().slice(0, 10),
  timeStart: "10:30 AM",
  timeEnd: "11:00 AM",
  token: "A147",
  status: "CHECKED_IN",
};

export const MOCK_UPCOMING_BOOKING: Booking = {
  id: "KS1031",
  centreId: "pune",
  centreName: "Pune Procurement Centre",
  centreLocation: "Pune, Maharashtra",
  produce: PRODUCE_CATALOG.tomato,
  quantity: 180,
  unit: "kg",
  date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
  timeStart: "10:30 AM",
  timeEnd: "11:00 AM",
  token: "B218",
  status: "BOOKED",
};

export const MOCK_PROCUREMENT_STEPS: ProcurementStep[] = [
  { id: "booking_confirmed", state: "completed" },
  { id: "checked_in", state: "completed" },
  { id: "produce_received", state: "current" },
  { id: "weighed", state: "upcoming" },
  { id: "accepted_rejected", state: "upcoming" },
  { id: "payment_processing", state: "upcoming" },
  { id: "paid", state: "upcoming" },
];

export const MOCK_PAYMENT: Payment = {
  bookingId: "KS1024",
  amount: 5574,
  status: "PROCESSING",
  reference: "KS1024",
};

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    type: "TURN_APPROACHING",
    title: "Your turn is approaching",
    description: "2 farmers are ahead",
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    read: false,
  },
  {
    id: "n2",
    type: "BOOKING_CONFIRMED",
    title: "Slot confirmed",
    description: "Nashik Centre • Today",
    timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    read: false,
  },
  {
    id: "n3",
    type: "PAYMENT_PROCESSING",
    title: "Payment processing",
    description: "Procurement #KS1024",
    timestamp: new Date(Date.now() - 26 * 3600000).toISOString(),
    read: true,
  },
];
