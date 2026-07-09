"use client";

import { InvestmentAnalysis } from "@/types/investment";

interface ExportButtonProps {
  result: InvestmentAnalysis;
}

export default function ExportButton({ result }: ExportButtonProps) {
  const handleExport = () => {
    window.print();
  };

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white/50 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all dark:border-gray-700 dark:bg-gray-800/40 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white print:hidden"
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
      </svg>
      Export PDF
    </button>
  );
}
