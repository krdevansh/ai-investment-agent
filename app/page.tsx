"use client";

import { useState, useCallback, useEffect } from "react";
import { InvestmentAnalysis, HistoryItem } from "@/types/investment";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import AiThinking from "@/components/AiThinking";
import ProfileCard from "@/components/ProfileCard";
import SectionCard from "@/components/SectionCard";
import GaugeChart from "@/components/GaugeChart";
import BulletListCard from "@/components/BulletListCard";
import RecommendationCard from "@/components/RecommendationCard";
import ResearchSources from "@/components/ResearchSources";
import Sidebar, { addToHistory } from "@/components/Sidebar";
import ExportButton from "@/components/ExportButton";
import ErrorMessage from "@/components/ErrorMessage";

type Phase = "idle" | "thinking" | "results" | "error";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<InvestmentAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [historyVersion, setHistoryVersion] = useState(0);

  const handleAnalyze = useCallback(async (company: string) => {
    if (!navigator.onLine) {
      setError(
        "No internet connection. Please check your network and try again."
      );
      setPhase("error");
      return;
    }

    setPhase("thinking");
    setError(null);
    setResult(null);
    setSearchTerm(company);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 35000);

      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      setResult(data);
      setPhase("results");
      addToHistory(data);
      setHistoryVersion((v) => v + 1);
    } catch (err) {
      let message: string;
      if (err instanceof DOMException && err.name === "AbortError") {
        message = "Request timed out. Please try again.";
      } else if (err instanceof TypeError) {
        message = "Network error. Please check your connection and try again.";
      } else if (err instanceof Error) {
        message = err.message;
      } else {
        message = "An unexpected error occurred.";
      }
      setError(message);
      setPhase("error");
    }
  }, []);

  const handleHistorySelect = useCallback((item: HistoryItem) => {
    setResult(item.result);
    setSearchTerm(item.company);
    setPhase("results");
    setError(null);
  }, []);

  const handleNewSearch = useCallback(() => {
    setPhase("idle");
    setResult(null);
    setError(null);
    setSearchTerm("");
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        activeCompany={result?.company ?? null}
        onSelect={handleHistorySelect}
        onNewSearch={handleNewSearch}
        refreshTrigger={historyVersion}
      />

      <div className="md:pl-64 transition-all duration-300">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 md:py-20 space-y-8 sm:space-y-10">
          <div className="no-print">
            <Hero />
            <div className="mt-8">
              <SearchBar
                onSubmit={handleAnalyze}
                isLoading={phase === "thinking"}
                isThinking={phase === "thinking"}
              />
            </div>
          </div>

          {phase === "thinking" && (
            <div className="animate-fade-in-up">
              <AiThinking isComplete={false} />
            </div>
          )}

          {phase === "error" && (
            <div className="animate-fade-in-up">
              <ErrorMessage
                message={error || ""}
                onRetry={() => searchTerm && handleAnalyze(searchTerm)}
              />
            </div>
          )}

          {phase === "results" && result && (
            <div className="space-y-5 sm:space-y-6">
              <div className="flex items-center justify-between no-print">
                <div />
                <ExportButton result={result} />
              </div>

              {result.tavilyResearch && (
                <div className="animate-fade-in-up" style={{ animationDelay: "0ms" }}>
                  <ResearchSources
                    sources={result.tavilyResearch.sources}
                    lastUpdated={result.tavilyResearch.lastUpdated}
                  />
                </div>
              )}

              <div className="animate-fade-in-up" style={{ animationDelay: result.tavilyResearch ? "80ms" : "0ms" }}>
                <ProfileCard
                  company={result.company}
                  ticker={result.ticker}
                  logo={result.logo}
                  ceo={result.ceo}
                  industry={result.industry}
                  headquarters={result.headquarters}
                  marketCap={result.marketCap}
                  founded={result.founded}
                  employees={result.employees}
                  website={result.website}
                  currentPrice={result.currentPrice}
                />
              </div>

              {result.executiveSummary && (
                <div className="animate-fade-in-up" style={{ animationDelay: "50ms" }}>
                  <SectionCard title="Executive Summary">
                    <p>{result.executiveSummary}</p>
                  </SectionCard>
                </div>
              )}

              <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
                <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-5 sm:p-6 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
                  <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-5">
                    Dashboard
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 sm:gap-2 justify-items-center">
                    <GaugeChart value={result.score} label="Score" delay={100} />
                    <GaugeChart value={result.riskLevel} label="Risk Level" invert delay={150} />
                    <GaugeChart value={result.growthPotential} label="Growth" delay={200} />
                    <GaugeChart value={result.financialHealth} label="Financial Health" delay={250} />
                    <GaugeChart value={result.confidenceScore} label="Confidence" delay={300} size="sm" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.businessModel && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "150ms" }}>
                    <SectionCard title="Business Model">
                      <p>{result.businessModel}</p>
                    </SectionCard>
                  </div>
                )}
                {result.competitiveAdvantages.length > 0 && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                    <BulletListCard
                      title="Competitive Advantages"
                      items={result.competitiveAdvantages}
                      accentColor="blue"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.financialHealthDetails.length > 0 && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "250ms" }}>
                    <BulletListCard
                      title="Financial Health"
                      items={result.financialHealthDetails}
                      accentColor="emerald"
                    />
                  </div>
                )}
                {result.growthPotentialDetails.length > 0 && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
                    <BulletListCard
                      title="Growth Potential"
                      items={result.growthPotentialDetails}
                      accentColor="purple"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.riskFactors.length > 0 && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "350ms" }}>
                    <BulletListCard
                      title="Risk Factors"
                      items={result.riskFactors}
                      accentColor="red"
                    />
                  </div>
                )}
                {result.investmentThesis && (
                  <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
                    <SectionCard title="Investment Thesis">
                      <p>{result.investmentThesis}</p>
                    </SectionCard>
                  </div>
                )}
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: "450ms" }}>
                <RecommendationCard
                  recommendation={result.recommendation}
                  investmentThesis={result.investmentThesis}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
