"use client";

import { useEffect, useState } from "react";

const STEPS = [
  "Searching real-time data",
  "Researching company profile",
  "Analyzing business model",
  "Evaluating financial health",
  "Generating investment thesis",
];

const STEP_DURATION = 1700;

interface AiThinkingProps {
  isComplete: boolean;
}

export default function AiThinking({ isComplete }: AiThinkingProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isComplete) return;
    setCurrentStep(0);

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= STEPS.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_DURATION);

    return () => clearInterval(interval);
  }, [isComplete]);

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-6 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="relative flex h-5 w-5 items-center justify-center">
            <div className="absolute h-5 w-5 rounded-full border-2 border-emerald-400/30" />
            <div className="h-5 w-5 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            AI Agent Working
          </span>
        </div>

        <div className="space-y-0">
          {STEPS.map((step, i) => {
            const isActive = currentStep === i && !isComplete;
            const isDone = i < currentStep || isComplete;
            const isPending = i > currentStep && !isComplete;

            return (
              <div
                key={step}
                className={`flex items-center gap-3 py-2.5 transition-all duration-500 ${
                  isActive
                    ? "opacity-100 translate-x-0"
                    : isDone
                    ? "opacity-80 translate-x-0"
                    : "opacity-30 translate-x-0"
                }`}
              >
                <div className="flex h-5 w-5 shrink-0 items-center justify-center">
                  {isDone ? (
                    <svg className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <div
                      className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-emerald-400 animate-pulse-dot"
                          : "bg-gray-300 dark:bg-gray-600"
                      }`}
                    />
                  )}
                </div>
                <span
                  className={`text-sm transition-colors duration-300 ${
                    isDone
                      ? "text-gray-500 dark:text-gray-400"
                      : isActive
                      ? "text-gray-900 dark:text-gray-100 font-medium"
                      : "text-gray-400 dark:text-gray-600"
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>

        {!isComplete && (
          <div className="mt-4 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500 ease-out"
              style={{
                width: `${((currentStep + 1) / STEPS.length) * 100}%`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
