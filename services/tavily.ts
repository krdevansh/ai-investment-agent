// Tavily Search API integration
// Environment: TAVILY_API_KEY in .env.local
// Docs: https://docs.tavily.com

const TAVILY_API_URL = "https://api.tavily.com/search";

export interface TavilyResultItem {
  title: string;
  url: string;
  content: string;
  publishedDate: string;
  score: number;
}

export interface TavilySearchResponse {
  answer: string;
  results: TavilyResultItem[];
  responseTime: number;
}

export interface TavilyResearch {
  overview: string;
  latestNews: { title: string; url: string; date: string }[];
  recentDevelopments: string[];
  financialHighlights: string[];
  sources: { name: string; url: string }[];
  lastUpdated: string;
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

function classifyResult(
  item: TavilyResultItem
): "news" | "financial" | "overview" | "other" {
  const title = item.title.toLowerCase();
  const content = item.content.toLowerCase();
  const combined = title + " " + content;

  if (
    combined.includes("earnings") ||
    combined.includes("revenue") ||
    combined.includes("profit") ||
    combined.includes("financial") ||
    combined.includes("quarterly") ||
    combined.includes("fiscal") ||
    combined.includes("market cap") ||
    combined.includes("stock price")
  ) {
    return "financial";
  }

  if (
    combined.includes("announces") ||
    combined.includes("launches") ||
    combined.includes("acquires") ||
    combined.includes("partnership") ||
    combined.includes("appoints") ||
    combined.includes("ceo") ||
    combined.includes("layoff") ||
    combined.includes("investigation") ||
    combined.includes("lawsuit") ||
    combined.includes("regulator")
  ) {
    return "news";
  }

  if (
    combined.includes("overview") ||
    combined.includes("about") ||
    combined.includes("profile") ||
    combined.includes("history") ||
    combined.includes("founded")
  ) {
    return "overview";
  }

  return "other";
}

function formatRelativeTime(dateStr: string): string {
  if (!dateStr) return "recently";
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? "" : "s"} ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
  } catch {
    return "recently";
  }
}

export async function searchCompany(
  company: string
): Promise<TavilyResearch> {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    throw new Error("TAVILY_API_KEY is not configured in environment variables");
  }

  const response = await fetch(TAVILY_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_key: apiKey,
      query: `${company} company overview financial performance latest news 2026`,
      search_depth: "advanced",
      include_answer: true,
      max_results: 10,
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Tavily rate limit exceeded. Try again later.");
    }
    throw new Error(`Tavily API error: ${response.status} ${response.statusText}`);
  }

  const data: TavilySearchResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`No Tavily results found for "${company}"`);
  }

  const news: { title: string; url: string; date: string }[] = [];
  const financialHighlights: string[] = [];
  const developments: string[] = [];
  const sourceMap = new Map<string, string>();

  for (const item of data.results) {
    const domain = extractDomain(item.url);
    if (domain) sourceMap.set(domain, item.url);

    const category = classifyResult(item);

    if (category === "news") {
      news.push({
        title: item.title,
        url: item.url,
        date: item.publishedDate || "",
      });
    }

    if (
      category === "financial" &&
      item.content &&
      item.content.length < 300
    ) {
      financialHighlights.push(item.content);
    }

    if (
      item.content &&
      item.content.length > 50 &&
      category !== "financial"
    ) {
      developments.push(item.content);
    }
  }

  const sources = Array.from(sourceMap.entries())
    .slice(0, 8)
    .map(([name, url]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      url,
    }));

  // Determine latest date from results
  const dates = data.results
    .map((r) => r.publishedDate)
    .filter(Boolean)
    .sort()
    .reverse();
  const lastUpdated = dates.length > 0 ? dates[0] : new Date().toISOString();

  return {
    overview: data.answer || "",
    latestNews: news.slice(0, 5),
    recentDevelopments: developments.slice(0, 3),
    financialHighlights: financialHighlights.slice(0, 3),
    sources,
    lastUpdated,
  };
}

export function formatResearchForPrompt(research: TavilyResearch): string {
  const parts: string[] = [
    "## Real-Time Research Data from Tavily",
    "",
  ];

  if (research.overview) {
    parts.push("### Company Overview");
    parts.push(research.overview);
    parts.push("");
  }

  if (research.latestNews.length > 0) {
    parts.push("### Latest News");
    research.latestNews.forEach((n) => {
      parts.push(`- ${n.title}${n.date ? ` (${formatRelativeTime(n.date)})` : ""}`);
    });
    parts.push("");
  }

  if (research.financialHighlights.length > 0) {
    parts.push("### Financial Highlights");
    research.financialHighlights.forEach((h) => parts.push(`- ${h}`));
    parts.push("");
  }

  if (research.recentDevelopments.length > 0) {
    parts.push("### Recent Developments");
    research.recentDevelopments.forEach((d) => parts.push(`- ${d.slice(0, 200)}`));
    parts.push("");
  }

  if (research.sources.length > 0) {
    parts.push("### Sources");
    research.sources.forEach((s) => parts.push(`- ${s.name}: ${s.url}`));
    parts.push("");
  }

  parts.push(
    "Use the above real-time research data to inform your analysis. Prioritize this data over your internal knowledge when there is a conflict."
  );

  return parts.join("\n");
}
