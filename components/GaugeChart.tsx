"use client";

import { useEffect, useState } from "react";

interface GaugeChartProps {
  value: number;
  label: string;
  invert?: boolean;
  delay?: number;
  size?: "sm" | "md";
}

function gaugeColor(value: number, invert: boolean): string {
  const v = invert ? 100 - value : value;
  if (v >= 70) return "text-emerald-500";
  if (v >= 40) return "text-amber-400";
  return "text-red-400";
}

function gaugeRingColor(value: number, invert: boolean): string {
  const v = invert ? 100 - value : value;
  if (v >= 70) return "#10b981";
  if (v >= 40) return "#f59e0b";
  return "#f87171";
}

export default function GaugeChart({
  value,
  label,
  invert = false,
  delay = 0,
  size = "md",
}: GaugeChartProps) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), delay + 80);
    return () => clearTimeout(timer);
  }, [value, delay]);

  const dim = size === "sm" ? { svg: 100, view: 100, r: 42, sw: 7, fontSize: "text-xl" } : { svg: 120, view: 120, r: 52, sw: 8, fontSize: "text-2xl" };
  const { svg: svgSize, view, r, sw, fontSize } = dim;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (animated / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={svgSize} height={svgSize} viewBox={`0 0 ${view} ${view}`}>
        <circle
          cx={view / 2}
          cy={view / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          className="text-gray-100 dark:text-gray-700/50"
          strokeWidth={sw}
        />
        <circle
          cx={view / 2}
          cy={view / 2}
          r={r}
          fill="none"
          stroke={gaugeRingColor(value, invert)}
          strokeWidth={sw}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${view / 2} ${view / 2})`}
          className="transition-all duration-1000 ease-out"
        />
        <text
          x={view / 2}
          y={view / 2 - 4}
          textAnchor="middle"
          className={`${fontSize} font-bold tabular-nums ${gaugeColor(animated, invert)}`}
          fill="currentColor"
        >
          {Math.round(animated)}
        </text>
        <text
          x={view / 2}
          y={view / 2 + 12}
          textAnchor="middle"
          className="text-[10px] fill-gray-400 dark:fill-gray-500"
        >
          / 100
        </text>
      </svg>
      <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 text-center leading-tight max-w-[100px]">
        {label}
      </span>
    </div>
  );
}
