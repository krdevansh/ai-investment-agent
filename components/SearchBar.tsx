"use client";

import { FormEvent, useState } from "react";

interface SearchBarProps {
  onSubmit: (company: string) => void;
  isLoading: boolean;
  isThinking: boolean;
}

export default function SearchBar({ onSubmit, isLoading, isThinking }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed && !isLoading && !isThinking) {
      onSubmit(trimmed);
    }
  };

  const disabled = isLoading || isThinking;

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Search for a company..."
            disabled={disabled}
            className="w-full h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-white/80 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all dark:bg-gray-800/80 dark:border-gray-700 dark:text-white dark:placeholder-gray-500 dark:focus:ring-emerald-400/30"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="h-12 px-5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all dark:focus:ring-offset-gray-900 shrink-0"
        >
          {disabled ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analyzing
            </span>
          ) : (
            "Analyze"
          )}
        </button>
      </div>
    </form>
  );
}
