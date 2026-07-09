"use client";

import { useEffect, useState } from "react";

interface ScoreCardProps {
  score: number;
  confidenceScore: number;
  delay?: number;
}

function scoreColor(score: number): string {
  if (score >= 70) return "text-emerald-500";
  if (score >= 40) return "text-amber-400";
  return "text-red-400";
}

function scoreRingColor(score: number): string {
  if (score >= 70) return "#10b981";
  if (score >= 40) return "#f59e0b";
  return "#f87171";
}

export default function ScoreCard({ score, confidenceScore, delay = 0 }: ScoreCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), delay + 100);
    return () => clearTimeout(timer);
  }, [score, delay]);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-6 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
      <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
        Investment Score
      </h3>
      <div className="flex justify-center">
        <svg width="140" height="140" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-gray-100 dark:text-gray-700/50"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={scoreRingColor(score)}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
            className="transition-all duration-1000 ease-out"
          />
          <text
            x="60"
            y="52"
            textAnchor="middle"
            className={`text-3xl font-bold tabular-nums ${scoreColor(animatedScore)}`}
            fill="currentColor"
          >
            {animatedScore}
          </text>
          <text
            x="60"
            y="70"
            textAnchor="middle"
            className="text-[11px] fill-gray-400 dark:fill-gray-500"
          >
            / 100
          </text>
        </svg>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Confidence
          </span>
          <span className="text-[11px] font-mono font-medium text-gray-500 dark:text-gray-400 tabular-nums">
            {Math.round(confidenceScore)}%
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-1000 ease-out"
            style={{ width: `${confidenceScore}%` }}
          />
        </div>
      </div>
    </div>
  );
}
