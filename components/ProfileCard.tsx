"use client";

import { useState } from "react";

interface ProfileCardProps {
  company: string;
  ticker: string;
  logo: string;
  ceo: string;
  industry: string;
  headquarters: string;
  marketCap: string;
  founded: number;
  employees: number;
  website: string;
  currentPrice: string;
}

function formatEmployees(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

function extractDomain(url: string): string {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
  } catch {
    return url || "";
  }
}

export default function ProfileCard({
  company,
  ticker,
  logo,
  ceo,
  industry,
  headquarters,
  marketCap,
  founded,
  employees,
  website,
  currentPrice,
}: ProfileCardProps) {
  const [imgError, setImgError] = useState(false);
  const domain = extractDomain(website);
  const logoSrc = logo || (domain ? `https://logo.clearbit.com/${domain}` : "");

  const profileFields = [
    { label: "CEO", value: ceo },
    { label: "Industry", value: industry },
    { label: "Headquarters", value: headquarters },
    { label: "Founded", value: founded > 0 ? String(founded) : "N/A" },
    { label: "Employees", value: employees > 0 ? formatEmployees(employees) : "N/A" },
    { label: "Market Cap", value: marketCap },
    { label: "Website", value: domain || "N/A" },
    { label: "Price", value: currentPrice },
  ];

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-6 sm:p-7 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 overflow-hidden">
          {logoSrc && !imgError ? (
            <img
              src={logoSrc}
              alt={company}
              className="h-10 w-10 object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-lg font-bold text-gray-400 dark:text-gray-500">
              {company.charAt(0)}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-1">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
              {company}
            </h2>
            <span className="inline-flex items-center self-start px-2 py-0.5 rounded-md bg-gray-100 text-xs font-mono font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
              {ticker}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{industry}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3">
        {profileFields.map((field) => (
          <div key={field.label}>
            <dt className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              {field.label}
            </dt>
            <dd className="mt-0.5 text-sm text-gray-700 dark:text-gray-300 truncate">
              {field.value}
            </dd>
          </div>
        ))}
      </div>
    </div>
  );
}
