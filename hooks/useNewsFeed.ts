"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  NewsArticle,
  NewsFilters,
  PaidFeatureWarning,
} from "@/types/news";

const AUTO_REFRESH_MS = 60_000;

interface FetchState {
  articles: NewsArticle[];
  nextPage: string | null;
  totalResults: number;
  paidFeatureWarnings: PaidFeatureWarning[];
}

interface UseNewsFeedReturn {
  articles: NewsArticle[];
  nextPage: string | null;
  totalResults: number;
  isLoading: boolean;
  isRefreshing: boolean;
  isLoadingMore: boolean;
  error: string | null;
  paidFeatureWarnings: PaidFeatureWarning[];
  lastUpdated: number | null;
  refresh: () => void;
  loadMore: () => void;
}

function serializeFilters(filters: NewsFilters): string {
  const params = new URLSearchParams();
  if (filters.countries.length) params.set("countries", filters.countries.join(","));
  if (filters.categories.length) params.set("categories", filters.categories.join(","));
  if (filters.languages.length) params.set("languages", filters.languages.join(","));
  if (filters.sentiments.length) params.set("sentiments", filters.sentiments.join(","));
  if (filters.query.trim()) params.set("q", filters.query.trim());
  return params.toString();
}

export function useNewsFeed(filters: NewsFilters): UseNewsFeedReturn {
  const [state, setState] = useState<FetchState>({
    articles: [],
    nextPage: null,
    totalResults: 0,
    paidFeatureWarnings: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  const filtersKey = useMemo(() => serializeFilters(filters), [filters]);
  const abortRef = useRef<AbortController | null>(null);

  const fetchPage = useCallback(
    async (
      mode: "initial" | "refresh" | "load-more",
      pageToken?: string | null
    ) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      if (mode === "initial") setIsLoading(true);
      if (mode === "refresh") setIsRefreshing(true);
      if (mode === "load-more") setIsLoadingMore(true);

      try {
        const params = new URLSearchParams(filtersKey);
        if (pageToken) params.set("page", pageToken);
        const res = await fetch(`/api/news?${params.toString()}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const payload = await res.json();

        if (!res.ok) {
          throw new Error(payload.error || "Failed to load news.");
        }

        setState((prev) => {
          if (mode === "load-more") {
            const seen = new Set(prev.articles.map((a) => a.article_id));
            const merged = [
              ...prev.articles,
              ...(payload.articles as NewsArticle[]).filter(
                (article) => !seen.has(article.article_id)
              ),
            ];
            return {
              articles: merged,
              nextPage: payload.nextPage ?? null,
              totalResults: payload.totalResults ?? merged.length,
              paidFeatureWarnings: payload.paidFeatureWarnings ?? [],
            };
          }
          return {
            articles: payload.articles as NewsArticle[],
            nextPage: payload.nextPage ?? null,
            totalResults: payload.totalResults ?? payload.articles.length,
            paidFeatureWarnings: payload.paidFeatureWarnings ?? [],
          };
        });
        setError(null);
        setLastUpdated(Date.now());
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        const message =
          err instanceof Error ? err.message : "Something went wrong.";
        if (mode === "initial") {
          setState({
            articles: [],
            nextPage: null,
            totalResults: 0,
            paidFeatureWarnings: [],
          });
        }
        setError(message);
      } finally {
        if (mode === "initial") setIsLoading(false);
        if (mode === "refresh") setIsRefreshing(false);
        if (mode === "load-more") setIsLoadingMore(false);
      }
    },
    [filtersKey]
  );

  // Fetch fresh feed whenever filters change.
  useEffect(() => {
    fetchPage("initial");
    return () => {
      abortRef.current?.abort();
    };
  }, [fetchPage]);

  // Auto-refresh every minute. Pauses when the tab is hidden.
  useEffect(() => {
    let timer: number | undefined;

    const tick = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        fetchPage("refresh");
      }
    };

    timer = window.setInterval(tick, AUTO_REFRESH_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible" && lastUpdated) {
        const elapsed = Date.now() - lastUpdated;
        if (elapsed > AUTO_REFRESH_MS) fetchPage("refresh");
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [fetchPage, lastUpdated]);

  const refresh = useCallback(() => {
    fetchPage("refresh");
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (!state.nextPage) return;
    fetchPage("load-more", state.nextPage);
  }, [fetchPage, state.nextPage]);

  return {
    articles: state.articles,
    nextPage: state.nextPage,
    totalResults: state.totalResults,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    paidFeatureWarnings: state.paidFeatureWarnings,
    lastUpdated,
    refresh,
    loadMore,
  };
}
