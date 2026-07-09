"use client";

import { useEffect, useState } from "react";
import { HistoryItem, InvestmentAnalysis } from "@/types/investment";

interface SidebarProps {
  activeCompany: string | null;
  onSelect: (item: HistoryItem) => void;
  onNewSearch: () => void;
  refreshTrigger?: number;
}

const STORAGE_KEY = "ai-investment-history";
const MAX_ITEMS = 20;

function loadHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(items: HistoryItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* localStorage full or unavailable */
  }
}

export function addToHistory(result: InvestmentAnalysis) {
  const items = loadHistory();
  const existing = items.findIndex(
    (i) => i.ticker.toLowerCase() === result.ticker.toLowerCase()
  );
  if (existing >= 0) items.splice(existing, 1);

  items.unshift({
    id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    company: result.company,
    ticker: result.ticker,
    timestamp: Date.now(),
    result,
  });

  saveHistory(items.slice(0, MAX_ITEMS));
}

export function deleteHistoryItem(id: string) {
  const items = loadHistory().filter((i) => i.id !== id);
  saveHistory(items);
}

export function clearHistory() {
  saveHistory([]);
}

export default function Sidebar({ activeCompany, onSelect, onNewSearch, refreshTrigger = 0 }: SidebarProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, [refreshTrigger]);

  const refresh = () => setHistory(loadHistory());

  const handleSelect = (item: HistoryItem) => {
    onSelect(item);
    setIsOpen(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    deleteHistoryItem(id);
    refresh();
  };

  const handleClear = () => {
    clearHistory();
    refresh();
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-4 left-4 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white/80 text-gray-500 hover:bg-gray-100 transition-all dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-700 md:hidden ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        aria-label="Toggle history"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/20 dark:bg-black/40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-30 h-full w-64 border-r border-gray-200 bg-white/95 backdrop-blur-md transition-transform duration-300 dark:border-gray-700 dark:bg-gray-900/95 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 h-14 border-b border-gray-200 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-900 dark:text-white">Recent Analysis</span>
            <div className="flex items-center gap-1">
              <button
                onClick={onNewSearch}
                className="flex h-7 w-7 items-center justify-center rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-800 transition-all"
                aria-label="New search"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
            {history.length === 0 && (
              <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-8">
                No searches yet
              </p>
            )}
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left transition-all group ${
                  activeCompany === item.company
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gray-100 text-xs font-semibold text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                  {item.company.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {item.company}
                  </div>
                  <div className="text-[11px] text-gray-400 dark:text-gray-500">
                    {item.ticker} &middot; {new Date(item.timestamp).toLocaleDateString()}
                  </div>
                </div>
                <span
                  onClick={(e) => handleDelete(e, item.id)}
                  className="shrink-0 opacity-0 group-hover:opacity-100 p-1 rounded cursor-pointer text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  role="button"
                  tabIndex={0}
                  aria-label="Delete"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </span>
              </button>
            ))}
          </div>

          {history.length > 0 && (
            <div className="px-2 py-2 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleClear}
                className="w-full px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all text-left"
              >
                Clear history
              </button>
            </div>
          )}
          <div className="px-3 py-2.5 border-t border-gray-200 dark:border-gray-700">
            <p className="text-[10px] text-gray-400 dark:text-gray-600 leading-relaxed">
              Stored locally in your browser. Refreshing the page will not remove your analyses, but clearing browser data will.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
