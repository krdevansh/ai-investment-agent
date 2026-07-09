export default function Hero() {
  return (
    <div className="text-center space-y-5">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-medium tracking-wide">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        AI-Powered Research
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
        AI{" "}
        <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
          Investment
        </span>{" "}
        Research Agent
      </h1>
      <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
        Get instant, AI-driven investment analysis on any publicly traded company.
        Enter a company name below to receive a comprehensive research report.
      </p>
    </div>
  );
}
