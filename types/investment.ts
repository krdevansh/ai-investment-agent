export interface AnalyzeRequest {
  company: string;
}

export interface ResearchSource {
  name: string;
  url: string;
}

export interface TavilyResearch {
  sources: ResearchSource[];
  lastUpdated: string;
}

export interface InvestmentAnalysis {
  company: string;
  ticker: string;
  logo: string;
  score: number;
  confidenceScore: number;
  recommendation: "INVEST" | "PASS";
  ceo: string;
  industry: string;
  headquarters: string;
  marketCap: string;
  founded: number;
  employees: number;
  website: string;
  currentPrice: string;
  strengths: string[];
  weaknesses: string[];
  risks: string[];
  summary: string;
  executiveSummary: string;
  businessModel: string;
  competitiveAdvantages: string[];
  financialHealth: number;
  financialHealthDetails: string[];
  growthPotential: number;
  growthPotentialDetails: string[];
  riskLevel: number;
  riskFactors: string[];
  investmentThesis: string;
  tavilyResearch?: TavilyResearch;
}

export interface HistoryItem {
  id: string;
  company: string;
  ticker: string;
  timestamp: number;
  result: InvestmentAnalysis;
}
