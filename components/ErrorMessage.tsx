"use client";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

function getErrorType(msg: string): {
  icon: React.ReactNode;
  title: string;
} {
  const lower = msg.toLowerCase();

  if (lower.includes("timed out") || lower.includes("timeout")) {
    return {
      title: "Request Timed Out",
      icon: (
        <svg className="h-6 w-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    };
  }

  if (lower.includes("rate limit") || lower.includes("too many")) {
    return {
      title: "Rate Limit Reached",
      icon: (
        <svg className="h-6 w-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    };
  }

  if (lower.includes("fetch") || lower.includes("network") || lower.includes("internet") || lower.includes("failed to fetch") || lower.includes("typeerror")) {
    return {
      title: "Network Error",
      icon: (
        <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 4.243a1 1 0 010-1.414" />
        </svg>
      ),
    };
  }

  if (lower.includes("invalid") || lower.includes("not found") || lower.includes("no json")) {
    return {
      title: "Invalid Response",
      icon: (
        <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    };
  }

  return {
    title: "Analysis Failed",
    icon: (
      <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  const { icon, title } = getErrorType(message);

  return (
    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 dark:border-red-500/20 dark:bg-red-500/5">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
          {icon}
        </div>
        <h3 className="text-sm font-medium text-red-400">{title}</h3>
        <p className="text-sm text-red-400/70 max-w-md">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-1 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 text-sm font-medium hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-all"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
