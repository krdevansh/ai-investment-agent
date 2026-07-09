"use client";

import { ResearchSource } from "@/types/investment";

interface ResearchSourcesProps {
  sources: ResearchSource[];
  lastUpdated: string;
}

function formatTimestamp(iso: string): string {
  if (!iso) return "recently";
  try {
    const date = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? "" : "s"} ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
    return `over a day ago`;
  } catch {
    return "recently";
  }
}

export default function ResearchSources({ sources, lastUpdated }: ResearchSourcesProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="animate-fade-in-up rounded-2xl border border-gray-200/80 bg-white/50 p-5 sm:p-6 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
      <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
        AI Research Sources
      </h3>

      <div className="flex flex-wrap gap-2 mb-3">
        {sources.map((source) => (
          <a
            key={source.name}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium hover:bg-emerald-500/20 transition-all"
          >
            <svg className="h-3 w-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {source.name}
          </a>
        ))}
      </div>

      <p className="text-[11px] text-gray-400 dark:text-gray-500">
        Last updated: {formatTimestamp(lastUpdated)}
      </p>
    </div>
  );
}
