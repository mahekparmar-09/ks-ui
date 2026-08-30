import type { SupportedVegetable, QualityAssessmentResult } from "@/types/aiQuality";

export const SUPPORTED_VEGETABLES: SupportedVegetable[] = [
  {
    id: "onion",
    nameEn: "Onion",
    nameHi: "प्याज",
    emoji: "🧅",
    typicalGrade: "Grade A",
    estimatedPriceMin: 2000,
    estimatedPriceMax: 2300,
    commonFeatures: {
      good: ["Good overall appearance", "Good colour consistency", "Dry outer shell layers"],
      moderate: ["Minor surface dust", "Slight size variance"],
      defects: ["Visible rot / sprouting", "Excessive moisture cuts", "Soft / spongy neck"],
    },
  },
  {
    id: "tomato",
    nameEn: "Tomato",
    nameHi: "टमाटर",
    emoji: "🍅",
    typicalGrade: "Grade A",
    estimatedPriceMin: 2200,
    estimatedPriceMax: 2600,
    commonFeatures: {
      good: ["Uniform reddish tone", "Firm surface texture", "No visible insect marks"],
      moderate: ["Slightly green shoulder", "Minor surface scratches"],
      defects: ["Cracked skin", "Overripe softness", "Pest bore holes"],
    },
  },
  {
    id: "potato",
    nameEn: "Potato",
    nameHi: "आलू",
    emoji: "🥔",
    typicalGrade: "Grade A",
    estimatedPriceMin: 1500,
    estimatedPriceMax: 1850,
    commonFeatures: {
      good: ["Firm skin intact", "Uniform medium-to-large size", "Free of green spots"],
      moderate: ["Minor soil residue", "Small shallow eyes"],
      defects: ["Green patch discoloration", "Sprouted eyes", "Deep hollow heart cuts"],
    },
  },
  {
    id: "carrot",
    nameEn: "Carrot",
    nameHi: "गाजर",
    emoji: "🥕",
    typicalGrade: "Grade A",
    estimatedPriceMin: 2400,
    estimatedPriceMax: 2900,
    commonFeatures: {
      good: ["Bright orange color", "Straight root shape", "Crisp firm texture"],
      moderate: ["Minor root bifurcation", "Tip blemishes"],
      defects: ["Cracking along root", "Black rot spots", "Wilted / rubbery feel"],
    },
  },
  {
    id: "cabbage",
    nameEn: "Cabbage",
    nameHi: "पत्तागोभी",
    emoji: "🥬",
    typicalGrade: "Grade A",
    estimatedPriceMin: 1200,
    estimatedPriceMax: 1600,
    commonFeatures: {
      good: ["Compact head", "Fresh green wrapper leaves", "Clean base cut"],
      moderate: ["Loose outer leaves", "Small non-penetrating tears"],
      defects: ["Core rot", "Black leaf spot disease", "Insect holes in inner head"],
    },
  },
  {
    id: "cauliflower",
    nameEn: "Cauliflower",
    nameHi: "फूलगोभी",
    emoji: "🥦",
    typicalGrade: "Grade A",
    estimatedPriceMin: 1800,
    estimatedPriceMax: 2400,
    commonFeatures: {
      good: ["Dense creamy-white curd", "Tightly packed florets", "Fresh green jacket leaves"],
      moderate: ["Slight riciness", "Minor surface yellowish tinge"],
      defects: ["Brown rot on curd", "Loose opened florets", "Insect presence"],
    },
  },
  {
    id: "green-chilli",
    nameEn: "Green Chilli",
    nameHi: "हरी मिर्च",
    emoji: "🌶️",
    typicalGrade: "Grade A",
    estimatedPriceMin: 3500,
    estimatedPriceMax: 4200,
    commonFeatures: {
      good: ["Glossy dark green skin", "Intact stem", "Turgid firm pod"],
      moderate: ["Slightly curved shape", "Minor tip redness"],
      defects: ["Anthracnose black spots", "Soft rot", "Missing stalk with leakage"],
    },
  },
  {
    id: "brinjal",
    nameEn: "Brinjal",
    nameHi: "बैंगन",
    emoji: "🍆",
    typicalGrade: "Grade A",
    estimatedPriceMin: 1600,
    estimatedPriceMax: 2100,
    commonFeatures: {
      good: ["Deep glossy purple", "Fresh green calyx", "Firm springy flesh"],
      moderate: ["Minor surface rubbing", "Slight size variance"],
      defects: ["Fruit borer holes", "Dull shriveled skin", "Brown calyx decay"],
    },
  },
];

export function generateAssessmentResult(
  vegetable: SupportedVegetable,
  imageCount: number
): QualityAssessmentResult {
  // Deterministic realistic demo result based on vegetable
  const isHighQuality = vegetable.id === "onion" || vegetable.id === "tomato" || vegetable.id === "carrot";
  const confidence = isHighQuality ? 84 + (imageCount > 1 ? 8 : 0) : 78;

  const observations = [
    {
      type: "positive" as const,
      textEn: vegetable.commonFeatures.good[0],
      textHi: vegetable.commonFeatures.good[0],
    },
    {
      type: "positive" as const,
      textEn: vegetable.commonFeatures.good[1],
      textHi: vegetable.commonFeatures.good[1],
    },
    {
      type: "warning" as const,
      textEn: vegetable.commonFeatures.moderate[0] || "Minor surface blemishes (non-critical)",
      textHi: vegetable.commonFeatures.moderate[0] || "मामूली सतही निशान (अहानिकर)",
    },
  ];

  return {
    id: `qa-${Date.now().toString().slice(-6)}`,
    vegetable,
    grade: isHighQuality ? "Grade A" : "Grade B",
    confidence,
    confidenceLevel: confidence >= 80 ? "High Confidence" : "Medium Confidence",
    observations,
    priceRange: {
      min: vegetable.estimatedPriceMin,
      max: vegetable.estimatedPriceMax,
      unit: "₹ / quintal",
    },
    assessedAt: new Date().toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    imageUrls: [],
    isReliable: true,
  };
}
