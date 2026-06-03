"use client";

import { FormEvent, useState } from "react";
import {
  CATEGORY_OPTIONS,
  COUNTRY_OPTIONS,
  LANGUAGE_OPTIONS,
  SENTIMENT_OPTIONS,
} from "@/lib/options";
import type { NewsFilters, Sentiment } from "@/types/news";
import { MAX_FILTER_SELECTIONS } from "@/types/news";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { MultiSelect } from "./MultiSelect";
import {
  CloseIcon,
  HistoryIcon,
  RefreshIcon,
  SearchIcon,
  SparkleIcon,
} from "./icons";
import { classNames } from "@/lib/utils";

interface FilterBarProps {
  filters: NewsFilters;
  onChange: (filters: NewsFilters) => void;
  onReset: () => void;
  onRefresh: () => void;
  refreshing: boolean;
  sentimentLocked: boolean;
}

export function FilterBar({
  filters,
  onChange,
  onReset,
  onRefresh,
  refreshing,
  sentimentLocked,
}: FilterBarProps) {
  const [draftQuery, setDraftQuery] = useState(filters.query);
  const { history, addTerm, removeTerm, clearHistory } = useSearchHistory();

  const update = <K extends keyof NewsFilters>(key: K, value: NewsFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  const totalSelected =
    filters.countries.length +
    filters.categories.length +
    filters.languages.length +
    filters.sentiments.length +
    (filters.query ? 1 : 0);

  const runSearch = (rawQuery: string) => {
    const query = rawQuery.trim();
    setDraftQuery(query);
    onChange({ ...filters, query });
    if (query) addTerm(query);
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(draftQuery);
  };

  return (
    <section className="rounded-2xl border border-ink-200 bg-white p-5 shadow-card md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-semibold text-ink-900">Filters</h2>
          <p className="text-sm text-ink-500">
            Up to {MAX_FILTER_SELECTIONS} selections per filter. Combine them to
            narrow the feed.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={submitSearch} className="relative">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              value={draftQuery}
              onChange={(event) => setDraftQuery(event.target.value)}
              placeholder="Search keywords..."
              className="w-56 rounded-xl border border-ink-200 bg-white py-2 pl-9 pr-3 text-sm shadow-sm transition placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            />
          </form>

          <button
            type="button"
            onClick={onRefresh}
            className={classNames(
              "inline-flex items-center gap-1.5 rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm font-medium text-ink-700 shadow-sm transition",
              "hover:border-ink-300 hover:bg-ink-50",
              refreshing && "cursor-wait opacity-60"
            )}
            disabled={refreshing}
            aria-label="Refresh news"
          >
            <RefreshIcon
              className={classNames("h-4 w-4", refreshing && "animate-spin")}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          {totalSelected > 0 && (
            <button
              type="button"
              onClick={() => {
                setDraftQuery("");
                onReset();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-transparent bg-ink-100 px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-200"
            >
              <CloseIcon className="h-3.5 w-3.5" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-ink-400">
            <HistoryIcon className="h-3.5 w-3.5" />
            Recent searches
          </span>
          {history.map((term) => {
            const active = filters.query.toLowerCase() === term.toLowerCase();
            return (
              <span
                key={term}
                className={classNames(
                  "group inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition",
                  active
                    ? "border-brand-300 bg-brand-50 text-brand-700"
                    : "border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:bg-ink-50"
                )}
              >
                <button
                  type="button"
                  onClick={() => runSearch(term)}
                  className="inline-flex items-center gap-1"
                  title={`Search \u201c${term}\u201d`}
                >
                  <SearchIcon className="h-3 w-3 opacity-60" />
                  <span className="max-w-[12rem] truncate">{term}</span>
                </button>
                <button
                  type="button"
                  onClick={() => removeTerm(term)}
                  className="rounded-full p-0.5 text-ink-400 transition hover:bg-ink-200/60 hover:text-ink-700"
                  aria-label={`Remove \u201c${term}\u201d from search history`}
                >
                  <CloseIcon className="h-3 w-3" />
                </button>
              </span>
            );
          })}
          <button
            type="button"
            onClick={clearHistory}
            className="text-xs font-medium text-ink-400 underline-offset-4 transition hover:text-ink-700 hover:underline"
          >
            Clear history
          </button>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MultiSelect
          label="Countries"
          options={COUNTRY_OPTIONS}
          selected={filters.countries}
          max={MAX_FILTER_SELECTIONS}
          onChange={(next) => update("countries", next)}
          placeholder="Any country"
        />
        <MultiSelect
          label="Categories"
          options={CATEGORY_OPTIONS}
          selected={filters.categories}
          max={MAX_FILTER_SELECTIONS}
          onChange={(next) => update("categories", next)}
          placeholder="Any category"
        />
        <MultiSelect
          label="Languages"
          options={LANGUAGE_OPTIONS}
          selected={filters.languages}
          max={MAX_FILTER_SELECTIONS}
          onChange={(next) => update("languages", next)}
          placeholder="Any language"
        />
        <MultiSelect
          label="Sentiment"
          options={SENTIMENT_OPTIONS}
          selected={filters.sentiments}
          max={MAX_FILTER_SELECTIONS}
          onChange={(next) =>
            update("sentiments", next as Sentiment[])
          }
          placeholder="Any sentiment"
          hint={
            <span className="inline-flex items-center gap-1 text-ink-500">
              <SparkleIcon className="h-3 w-3 text-brand-500" />
              <span>
                Sentiment filtering is a paid NewsData.io feature. We&rsquo;ll
                show a notice if your plan can&rsquo;t use it.
              </span>
            </span>
          }
        />
      </div>

      {sentimentLocked && filters.sentiments.length > 0 && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <SparkleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            Sentiment filtering requires a paid NewsData.io plan. We
            automatically dropped that filter for this request so the rest of
            your selections still work.
          </p>
        </div>
      )}
    </section>
  );
}
