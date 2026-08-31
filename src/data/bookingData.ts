import type { Centre, ProduceItem, TimeSlot, BookingDate } from "@/types/booking";

export const MOCK_CENTRES: Centre[] = [
  {
    id: "nashik-central",
    name: "Nashik Procurement Centre",
    distanceKm: 4.2,
    openToday: true,
    address: "Plot 12, Main Mandi Road, Nashik, Maharashtra",
    state: "Maharashtra",
    district: "Nashik",
    tehsil: "Nashik",
    village: "Nashik City",
    supportedProduce: ["Wheat", "Rice", "Tomato", "Onion", "Potato"],
    availableSlots: 28,
  },
  {
    id: "dindori-fsc",
    name: "Dindori Farmer Service Centre",
    distanceKm: 12.8,
    openToday: true,
    address: "Near Panchayat Bhawan, Dindori, Maharashtra",
    state: "Maharashtra",
    district: "Nashik",
    tehsil: "Dindori",
    village: "Dindori",
    supportedProduce: ["Tomato", "Onion", "Green Peas", "Maize"],
    availableSlots: 15,
  },
  {
    id: "niphad-grain",
    name: "Niphad Grain & Onion Mandi",
    distanceKm: 19.5,
    openToday: true,
    address: "APMC Yard, Station Road, Niphad, Maharashtra",
    state: "Maharashtra",
    district: "Nashik",
    tehsil: "Niphad",
    village: "Niphad",
    supportedProduce: ["Wheat", "Onion", "Mustard", "Rice"],
    availableSlots: 34,
  },
  {
    id: "pimpalgaon-apmc",
    name: "Pimpalgaon Baswant APMC",
    distanceKm: 26.0,
    openToday: false,
    address: "Highway Junction, Pimpalgaon, Maharashtra",
    state: "Maharashtra",
    district: "Nashik",
    tehsil: "Niphad",
    village: "Pimpalgaon Baswant",
    supportedProduce: ["Tomato", "Onion", "Vegetables"],
    availableSlots: 0,
  },
];

export const MOCK_PRODUCE: ProduceItem[] = [
  // Crops
  { id: "wheat", category: "crop", nameEn: "Wheat", nameHi: "गेहूं", emoji: "🌾" },
  { id: "rice", category: "crop", nameEn: "Rice", nameHi: "चावल", emoji: "🌾" },
  { id: "maize", category: "crop", nameEn: "Maize", nameHi: "मक्का", emoji: "🌽" },
  { id: "mustard", category: "crop", nameEn: "Mustard", nameHi: "सरसों", emoji: "🌱" },
  { id: "sugarcane", category: "crop", nameEn: "Sugarcane", nameHi: "गन्ना", emoji: "🎋" },
  { id: "cotton", category: "crop", nameEn: "Cotton", nameHi: "कपास", emoji: "☁️" },
  { id: "soybean", category: "crop", nameEn: "Soybean", nameHi: "सोयाबीन", emoji: "🫘" },
  { id: "barley", category: "crop", nameEn: "Barley", nameHi: "जौ", emoji: "🌾" },
  { id: "millet", category: "crop", nameEn: "Millet", nameHi: "बाजरा", emoji: "🌾" },
  { id: "other-crop", category: "crop", nameEn: "Other", nameHi: "अन्य", emoji: "✍️" },

  // Vegetables
  { id: "tomato", category: "vegetable", nameEn: "Tomato", nameHi: "टमाटर", emoji: "🍅" },
  { id: "onion", category: "vegetable", nameEn: "Onion", nameHi: "प्याज", emoji: "🧅" },
  { id: "potato", category: "vegetable", nameEn: "Potato", nameHi: "आलू", emoji: "🥔" },
  { id: "green-peas", category: "vegetable", nameEn: "Green Peas", nameHi: "मटर", emoji: "🫛" },
  { id: "cabbage", category: "vegetable", nameEn: "Cabbage", nameHi: "पत्ता गोभी", emoji: "🥬" },
  { id: "cauliflower", category: "vegetable", nameEn: "Cauliflower", nameHi: "फूल गोभी", emoji: "🥦" },
  { id: "carrot", category: "vegetable", nameEn: "Carrot", nameHi: "गाजर", emoji: "🥕" },
  { id: "spinach", category: "vegetable", nameEn: "Spinach", nameHi: "पालक", emoji: "🥬" },
  { id: "brinjal", category: "vegetable", nameEn: "Brinjal", nameHi: "बैंगन", emoji: "🍆" },
  { id: "capsicum", category: "vegetable", nameEn: "Capsicum", nameHi: "शिमला मिर्च", emoji: "🫑" },
  { id: "lady-finger", category: "vegetable", nameEn: "Lady Finger", nameHi: "भिंडी", emoji: "🥒" },
  { id: "bottle-gourd", category: "vegetable", nameEn: "Bottle Gourd", nameHi: "लौकी", emoji: "🥒" },
  { id: "other-vegetable", category: "vegetable", nameEn: "Other", nameHi: "अन्य", emoji: "✍️" },
];

export const MOCK_DATES: BookingDate[] = Array.from({ length: 30 }).map((_, i) => {
  const date = new Date(2026, 7, 31); // Start from 31 Aug 2026
  date.setDate(date.getDate() + i);
  
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleDateString('en-US', { month: 'short' });
  
  const isSunday = date.getDay() === 0;
  
  let status: BookingDate["status"] = "available";
  let slotsLeft = Math.floor(Math.random() * 20) + 5;
  
  if (isSunday) {
    status = "closed";
    slotsLeft = 0;
  } else if (i === 3 || i === 12 || i === 18) {
    status = "full";
    slotsLeft = 0;
  } else if (i === 2 || i === 8 || i === 22) {
    status = "few";
    slotsLeft = Math.floor(Math.random() * 4) + 1;
  }

  return {
    date: date.toISOString().split('T')[0],
    dayName,
    display: `${day} ${month}`,
    slotsLeft,
    status,
  };
});

export const MOCK_TIME_SLOTS: TimeSlot[] = [
  { id: "m1", label: "09:00 AM - 10:00 AM", period: "morning", slotsLeft: 3, status: "few" },
  { id: "m2", label: "10:00 AM - 11:00 AM", period: "morning", slotsLeft: 0, status: "full" },
  { id: "m3", label: "11:00 AM - 12:00 PM", period: "morning", slotsLeft: 6, status: "available" },
  { id: "a1", label: "01:00 PM - 02:00 PM", period: "afternoon", slotsLeft: 5, status: "available" },
  { id: "a2", label: "02:00 PM - 03:00 PM", period: "afternoon", slotsLeft: 2, status: "few" },
  { id: "a3", label: "03:00 PM - 04:00 PM", period: "afternoon", slotsLeft: 7, status: "available" },
  { id: "a4", label: "04:00 PM - 05:00 PM", period: "afternoon", slotsLeft: 4, status: "available" },
];

export function generateDemoToken(): string {
  const letters = ["A", "B", "C"];
  const letter = letters[Math.floor(Math.random() * letters.length)];
  const num = Math.floor(140 + Math.random() * 60);
  return `${letter}${num}`;
}
