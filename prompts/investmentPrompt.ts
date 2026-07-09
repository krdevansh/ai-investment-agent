import { PromptTemplate } from "@langchain/core/prompts";

const template = `You are a professional investment analyst at a top-tier firm. Conduct a thorough analysis of "{company}".

{researchContext}

Return ONLY valid JSON. No markdown, no code blocks, no text outside the JSON object.

{{
  "company": "",
  "ticker": "",
  "logo": "",
  "score": 0,
  "confidenceScore": 0,
  "recommendation": "",
  "ceo": "",
  "industry": "",
  "headquarters": "",
  "marketCap": "",
  "founded": 0,
  "employees": 0,
  "website": "",
  "currentPrice": "",
  "executiveSummary": "",
  "businessModel": "",
  "competitiveAdvantages": [],
  "financialHealth": 0,
  "financialHealthDetails": [],
  "growthPotential": 0,
  "growthPotentialDetails": [],
  "riskLevel": 0,
  "riskFactors": [],
  "investmentThesis": "",
  "strengths": [],
  "weaknesses": [],
  "risks": [],
  "summary": ""
}}

RULES:
- company: Full legal name (e.g. "Apple Inc.")
- ticker: Stock symbol (e.g. "AAPL")
- logo: Clearbit logo URL (e.g. "https://logo.clearbit.com/apple.com")
- score: Investment attractiveness 0-100
- confidenceScore: Analyst confidence in this analysis 0-100
- recommendation: "INVEST" or "PASS"
- ceo: Current Chief Executive Officer
- industry: Primary industry classification
- headquarters: City, State/Country
- marketCap: String like "$3.2T" or "$450B"
- founded: 4-digit year
- employees: Approximate total headcount
- website: Company URL (e.g. "https://www.apple.com")
- currentPrice: Approximate share price or "N/A"
- executiveSummary: 3-4 sentence overview of the investment thesis and key findings
- businessModel: 2-3 sentence explanation of how the company makes money
- competitiveAdvantages: Exactly 3 competitive moats or advantages
- financialHealth: Financial strength score 0-100
- financialHealthDetails: Exactly 3 bullet points on financial position
- growthPotential: Future growth score 0-100
- growthPotentialDetails: Exactly 3 bullet points on growth outlook
- riskLevel: Overall risk score 0-100 (higher = riskier)
- riskFactors: Exactly 3 key risks or concerns
- investmentThesis: 2-3 sentence actionable investment thesis
- strengths: Exactly 3 strengths
- weaknesses: Exactly 3 weaknesses
- risks: Exactly 3 risks
- summary: 2-3 sentence concise summary`;

export const investmentPromptTemplate = PromptTemplate.fromTemplate(template);
