import { SparkleIcon } from "./icons";

export function Header() {
  return (
    <header className="border-b border-ink-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-card">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M3 14c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />
            </svg>
          </span>
          <div>
            <p className="text-base font-semibold tracking-tight text-ink-900">
              NewsWave
            </p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-400">
              Real-time newsroom
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="https://newsdata.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-medium text-ink-600 transition hover:border-ink-300 hover:text-ink-900"
          >
            <SparkleIcon className="h-3.5 w-3.5 text-brand-500" />
            Powered by NewsData.io
          </a>
        </div>
      </div>
    </header>
  );
}
