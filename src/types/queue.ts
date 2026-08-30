export type QueueStatus = "NORMAL" | "SLIGHT_DELAY" | "HEAVY_DELAY" | "PAUSED";

export interface QueueData {
  centreId: string;
  centreName: string;
  centreLocation: string;
  produce: string;
  quantity: number;
  unit: string;
  appointmentStart: string;
  appointmentEnd: string;
  currentToken: string;
  farmerToken: string;
  farmersAhead: number;
  totalInQueue: number;
  estimatedWaitMin: number;
  estimatedWaitMax: number;
  queueStatus: QueueStatus;
  counter: string | null;
  lastUpdated: string; // ISO datetime
}

export interface CentreDetails {
  name: string;
  address: string;
  hours: string;
  status: "OPEN" | "CLOSED";
  supportedProduce: { emoji: string; nameEn: string; nameHi: string }[];
}
