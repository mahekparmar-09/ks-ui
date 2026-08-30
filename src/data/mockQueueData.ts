import type { QueueData, CentreDetails } from "@/types/queue";

// NOTE: Demo/mock queue data for the KisanSetu prototype. Structured so it
// can later be swapped for real-time data from WebSocket, SSE, or polling
// without changing the consuming UI components.

export const INITIAL_QUEUE_DATA: QueueData = {
  centreId: "nashik",
  centreName: "Nashik Procurement Centre",
  centreLocation: "Nashik, Maharashtra",
  produce: "Wheat",
  quantity: 250,
  unit: "kg",
  appointmentStart: "10:30 AM",
  appointmentEnd: "11:00 AM",
  currentToken: "A142",
  farmerToken: "A147",
  farmersAhead: 4,
  totalInQueue: 9,
  estimatedWaitMin: 30,
  estimatedWaitMax: 42,
  queueStatus: "NORMAL",
  counter: null,
  lastUpdated: new Date().toISOString(),
};

export const CENTRE_DETAILS: CentreDetails = {
  name: "Nashik Procurement Centre",
  address: "Sample Centre Address, Nashik, Maharashtra",
  hours: "9:00 AM – 5:00 PM",
  status: "OPEN",
  supportedProduce: [
    { emoji: "🌾", nameEn: "Wheat", nameHi: "गेहूं" },
    { emoji: "🌾", nameEn: "Rice", nameHi: "चावल" },
    { emoji: "🍅", nameEn: "Tomato", nameHi: "टमाटर" },
    { emoji: "🧅", nameEn: "Onion", nameHi: "प्याज" },
    { emoji: "🥔", nameEn: "Potato", nameHi: "आलू" },
  ],
};

const AVERAGE_SERVICE_MIN = 7;
const ACTIVE_COUNTERS = 2;

/** Simple deterministic ETA range from a farmers-ahead count. Treated as an estimate only. */
export function calculateEta(farmersAhead: number): { min: number; max: number } {
  const base = (farmersAhead * AVERAGE_SERVICE_MIN) / ACTIVE_COUNTERS;
  return {
    min: Math.max(0, Math.round(base * 0.85)),
    max: Math.round(base * 1.2) + 5,
  };
}

/** Increments the "currently serving" token letter-number pair by one. */
export function nextToken(token: string): string {
  const match = token.match(/^([A-Za-z]+)(\d+)$/);
  if (!match) return token;
  const [, prefix, numStr] = match;
  const nextNum = Number(numStr) + 1;
  return `${prefix}${nextNum}`;
}

/** Advances the queue by one serving step, recalculating derived fields. */
export function advanceQueue(data: QueueData): QueueData {
  const updatedCurrentToken = nextToken(data.currentToken);
  const farmersAhead = Math.max(0, data.farmersAhead - 1);
  const eta = calculateEta(farmersAhead);

  let counter = data.counter;
  if (farmersAhead === 0 && updatedCurrentToken === data.farmerToken) {
    counter = "2";
  }

  return {
    ...data,
    currentToken: updatedCurrentToken,
    farmersAhead,
    estimatedWaitMin: eta.min,
    estimatedWaitMax: eta.max,
    counter,
    lastUpdated: new Date().toISOString(),
  };
}
