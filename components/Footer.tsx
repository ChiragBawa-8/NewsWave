export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-200 bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 text-sm text-ink-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          NewsWave · a polished demo of the{" "}
          <a
            href="https://newsdata.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink-700 underline-offset-4 hover:underline"
          >
            NewsData.io
          </a>{" "}
          API.
        </p>
        <p className="text-xs text-ink-400">
          Built with Next.js, TypeScript, Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
