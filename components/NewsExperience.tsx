"use client";

import { useCallback, useState } from "react";
import type { NewsFilters } from "@/types/news";
import { useNewsFeed } from "@/hooks/useNewsFeed";
import { FilterBar } from "./FilterBar";
import { NewsGrid, NewsGridSkeleton } from "./NewsGrid";
import { StatusBar } from "./StatusBar";
import { ErrorBanner } from "./ErrorBanner";
import { EmptyState } from "./EmptyState";

const EMPTY_FILTERS: NewsFilters = {
  countries: [],
  categories: [],
  languages: [],
  sentiments: [],
  query: "",
};

export function NewsExperience() {
  const [filters, setFilters] = useState<NewsFilters>(EMPTY_FILTERS);
  const {
    articles,
    nextPage,
    totalResults,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    paidFeatureWarnings,
    lastUpdated,
    refresh,
    loadMore,
  } = useNewsFeed(filters);

  const reset = useCallback(() => setFilters(EMPTY_FILTERS), []);

  const sentimentLocked = paidFeatureWarnings.some(
    (warning) => warning.feature === "sentiment"
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={reset}
        onRefresh={refresh}
        refreshing={isRefreshing}
        sentimentLocked={sentimentLocked}
      />

      <StatusBar
        totalResults={totalResults}
        lastUpdated={lastUpdated}
        refreshing={isRefreshing}
      />

      {error && !isLoading && (
        <ErrorBanner message={error} onRetry={refresh} />
      )}

      {isLoading ? (
        <NewsGridSkeleton />
      ) : articles.length === 0 && !error ? (
        <EmptyState
          title="No stories match these filters."
          description="Try removing a country or category, or clearing your search query."
        />
      ) : (
        <>
          <NewsGrid articles={articles} />

          {nextPage && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={loadMore}
                disabled={isLoadingMore}
                className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700 shadow-sm transition hover:border-ink-300 hover:bg-ink-50 disabled:cursor-wait disabled:opacity-60"
              >
                {isLoadingMore ? (
                  <>
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-ink-300 border-t-ink-700" />
                    Loading more
                  </>
                ) : (
                  "Load more stories"
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
