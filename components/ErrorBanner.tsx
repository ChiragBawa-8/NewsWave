import { AlertIcon } from "./icons";

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4 text-rose-900 sm:flex-row sm:items-start">
      <AlertIcon className="h-5 w-5 shrink-0 text-rose-500" />
      <div className="flex-1">
        <p className="text-sm font-medium">Couldn&rsquo;t load the latest news.</p>
        <p className="text-sm text-rose-800/80">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="self-start rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
        >
          Try again
        </button>
      )}
    </div>
  );
}
