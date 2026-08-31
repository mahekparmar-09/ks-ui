export type BookingStep = "centre" | "produce" | "date" | "time" | "review" | "confirmation";

export type QuantityUnit = "kg" | "quintal";

export interface Centre {
  id: string;
  name: string;
  distanceKm?: number;
  openToday?: boolean;
  address?: string;
  state?: string;
  district?: string;
  tehsil?: string;
  village?: string;
  supportedProduce?: string[];
  availableSlots?: number;
}

export interface ProduceItem {
  id: string;
  category: "crop" | "vegetable";
  nameEn: string;
  nameHi: string;
  emoji: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  period: "morning" | "afternoon";
  slotsLeft: number;
  status: "available" | "few" | "full";
}

export interface BookingDate {
  date: string;
  dayName: string;
  display: string;
  slotsLeft: number;
  status: "available" | "few" | "full" | "closed";
}

export interface BookingState {
  centre: Centre | null;
  produce: ProduceItem | null;
  customProduceName?: string;
  quantity: string;
  unit: QuantityUnit;
  date: string | null;
  timeSlot: TimeSlot | null;
  token: string | null;
}
