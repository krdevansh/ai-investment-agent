interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/50 p-6 sm:p-7 dark:border-gray-700/50 dark:bg-gray-800/40 backdrop-blur-sm">
      <h3 className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
        Summary
      </h3>
      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        {summary}
      </p>
    </div>
  );
}
