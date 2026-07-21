export type PlanType = "critical-illness" | "big-3" | "term-life" | "travel";

export interface Plan {
  id: PlanType;
  title: string;
  description: string;
  tagline: string;
  minPremium: string;
  coverageLimit: string;
}

export interface QuoteRequest {
  planType: PlanType;
  age: number;
  gender: "male" | "female";
  smoker: "yes" | "no";
  coverageAmount: number;
  durationYears: number; // for travel, represents days
  tier?: "basic" | "premium" | "elite"; // for travel
}

export interface QuoteResponse {
  success: boolean;
  annualPremium?: number;
  monthlyPremium?: number;
  premium?: number; // travel
  breakdown: {
    ageFactor?: number;
    smokerFactor?: number;
    genderFactor?: number;
    baseRate?: number;
    days?: number;
    plan?: string;
    destination?: string;
  };
}

export interface ClaimRequest {
  policyNumber: string;
  claimantName: string;
  claimType: string;
  claimAmount: number;
  description: string;
  dateOfEvent: string;
}

export interface ClaimResponse {
  success: boolean;
  claimId: string;
  status: string;
  message: string;
  submittedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "plans" | "claims" | "renewals" | "general";
}
