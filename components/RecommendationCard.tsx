interface RecommendationCardProps {
  recommendation: "INVEST" | "PASS";
  investmentThesis?: string;
}

export default function RecommendationCard({ recommendation, investmentThesis }: RecommendationCardProps) {
  const isInvest = recommendation === "INVEST";

  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-6 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
      <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
        Final Recommendation
      </h3>
      <div className="flex flex-col items-center gap-4">
        <div
          className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold ${
            isInvest
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              : "bg-red-500/10 text-red-400 border border-red-500/20"
          }`}
        >
          <svg
            className={`h-4 w-4 ${isInvest ? "text-emerald-400" : "text-red-400"}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            {isInvest ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            )}
          </svg>
          {recommendation}
        </div>
        {investmentThesis && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center leading-relaxed">
            {investmentThesis}
          </p>
        )}
      </div>
    </div>
  );
}
