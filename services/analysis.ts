import { InvestmentAnalysis } from "@/types/investment";
import { analysisChain } from "./chain";
import { searchCompany, formatResearchForPrompt } from "./tavily";

function extractJson(raw: string): string {
  const match = raw.match(/\{[\s\S]*\}/);
  if (match) return match[0];
  throw new Error("No JSON object found in AI response");
}

function str(d: Record<string, unknown>, key: string, fallback = ""): string {
  return typeof d[key] === "string" && (d[key] as string).trim()
    ? (d[key] as string).trim()
    : fallback;
}

function num(
  d: Record<string, unknown>,
  key: string,
  min = -Infinity,
  max = Infinity,
  fallback = 0
): number {
  const v = d[key];
  return typeof v === "number" && v >= min && v <= max ? v : fallback;
}

function arr(d: Record<string, unknown>, key: string): string[] {
  return Array.isArray(d[key])
    ? (d[key] as unknown[]).filter((s): s is string => typeof s === "string")
    : [];
}

function validateAnalysis(data: unknown, company: string): InvestmentAnalysis {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid response: expected an object");
  }

  const d = data as Record<string, unknown>;

  return {
    company: str(d, "company", company),
    ticker: str(d, "ticker", "N/A"),
    logo: str(d, "logo", ""),
    score: num(d, "score", 0, 100, 0),
    confidenceScore: num(d, "confidenceScore", 0, 100, 0),
    recommendation:
      d.recommendation === "INVEST" || d.recommendation === "PASS"
        ? d.recommendation
        : "PASS",
    ceo: str(d, "ceo", "N/A"),
    industry: str(d, "industry", "N/A"),
    headquarters: str(d, "headquarters", "N/A"),
    marketCap: str(d, "marketCap", "N/A"),
    founded: num(d, "founded", 0, 9999, 0),
    employees: num(d, "employees", 0, 999999999, 0),
    website: str(d, "website", ""),
    currentPrice: str(d, "currentPrice", "N/A"),
    strengths: arr(d, "strengths"),
    weaknesses: arr(d, "weaknesses"),
    risks: arr(d, "risks"),
    summary: str(d, "summary", ""),
    executiveSummary: str(d, "executiveSummary", str(d, "summary", "")),
    businessModel: str(d, "businessModel", ""),
    competitiveAdvantages: arr(d, "competitiveAdvantages"),
    financialHealth: num(d, "financialHealth", 0, 100, 50),
    financialHealthDetails: arr(d, "financialHealthDetails"),
    growthPotential: num(d, "growthPotential", 0, 100, 50),
    growthPotentialDetails: arr(d, "growthPotentialDetails"),
    riskLevel: num(d, "riskLevel", 0, 100, 50),
    riskFactors: arr(d, "riskFactors"),
    investmentThesis: str(d, "investmentThesis", ""),
  };
}

export async function analyzeCompany(
  company: string
): Promise<InvestmentAnalysis> {
  // Step 1: Try Tavily search for real-time data
  let researchContext = "";
  let tavilySources: { name: string; url: string }[] = [];
  let tavilyLastUpdated = "";

  const hasTavilyKey = !!process.env.TAVILY_API_KEY;

  if (hasTavilyKey) {
    try {
      const tavilyData = await searchCompany(company);
      researchContext = formatResearchForPrompt(tavilyData);
      tavilySources = tavilyData.sources;
      tavilyLastUpdated = tavilyData.lastUpdated;
    } catch (err) {
      // Tavily failed — fallback to Gemini-only analysis
      console.warn(
        "Tavily search failed, falling back to Gemini knowledge:",
        err instanceof Error ? err.message : "Unknown error"
      );
    }
  }

  // Step 2: Prepare prompt variables
  const context = researchContext ||
    "No real-time research data is available. Rely on your internal knowledge to conduct the analysis.";

  // Step 3: Run Gemini analysis with research context
  const raw = await analysisChain.invoke({ company, researchContext: context });
  const cleaned = extractJson(raw);
  const data: unknown = JSON.parse(cleaned);
  const analysis = validateAnalysis(data, company);

  // Step 4: Attach Tavily source info if available
  if (tavilySources.length > 0) {
    analysis.tavilyResearch = {
      sources: tavilySources,
      lastUpdated: tavilyLastUpdated,
    };
  }

  return analysis;
}
