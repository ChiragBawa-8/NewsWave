"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "newswave:search-history";
const MAX_HISTORY = 8;

function readHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((value): value is string => typeof value === "string")
      .map((value) => value.trim())
      .filter(Boolean)
      .slice(0, MAX_HISTORY);
  } catch {
    return [];
  }
}

function writeHistory(history: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch {
    // Ignore quota / privacy-mode errors — history is a convenience, not critical.
  }
}

interface UseSearchHistoryReturn {
  history: string[];
  addTerm: (term: string) => void;
  removeTerm: (term: string) => void;
  clearHistory: () => void;
}

/**
 * Persists recent (non-empty) search terms to localStorage so users can
 * quickly re-run past keyword searches. Most-recent-first, de-duplicated
 * (case-insensitive), and capped at MAX_HISTORY entries.
 */
export function useSearchHistory(): UseSearchHistoryReturn {
  const [history, setHistory] = useState<string[]>([]);

  // Hydrate from storage on the client after mount to avoid SSR mismatch.
  useEffect(() => {
    setHistory(readHistory());
  }, []);

  // Keep multiple tabs / components in sync.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setHistory(readHistory());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addTerm = useCallback((term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setHistory((prev) => {
      const next = [
        trimmed,
        ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase()),
      ].slice(0, MAX_HISTORY);
      writeHistory(next);
      return next;
    });
  }, []);

  const removeTerm = useCallback((term: string) => {
    setHistory((prev) => {
      const next = prev.filter(
        (item) => item.toLowerCase() !== term.toLowerCase()
      );
      writeHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    writeHistory([]);
  }, []);

  return { history, addTerm, removeTerm, clearHistory };
}
