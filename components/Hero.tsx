export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink-200/70 bg-gradient-to-b from-white via-brand-50/30 to-ink-50">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(800px circle at 15% 10%, rgba(53,102,255,0.10), transparent 40%), radial-gradient(700px circle at 85% 30%, rgba(23,47,177,0.08), transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-brand-700">
            Live · auto-refreshing
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            The world&rsquo;s news, <span className="text-brand-600">filtered</span> your way.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600 sm:text-lg">
            Pull live headlines from thousands of publishers across the globe.
            Combine countries, categories, languages, and sentiment to shape a
            feed that reads how you think.
          </p>
        </div>
      </div>
    </section>
  );
}
