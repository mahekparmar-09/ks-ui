export interface SupportedVegetable {
  id: string;
  nameEn: string;
  nameHi: string;
  emoji: string;
  typicalGrade: "Grade A" | "Grade B";
  estimatedPriceMin: number; // ₹ per quintal
  estimatedPriceMax: number; // ₹ per quintal
  commonFeatures: {
    good: string[];
    moderate: string[];
    defects: string[];
  };
}

export type AssessmentStage = "select" | "upload" | "analysing" | "result";

export interface QualityAssessmentResult {
  id: string;
  vegetable: SupportedVegetable;
  grade: "Grade A" | "Grade B" | "Grade C" | "Low Confidence";
  confidence: number; // 0 - 100
  confidenceLevel: "High Confidence" | "Medium Confidence" | "Low Confidence";
  observations: {
    type: "positive" | "warning" | "alert";
    textEn: string;
    textHi: string;
  }[];
  priceRange: {
    min: number;
    max: number;
    unit: string;
  };
  assessedAt: string;
  imageUrls: string[];
  isReliable: boolean;
}
