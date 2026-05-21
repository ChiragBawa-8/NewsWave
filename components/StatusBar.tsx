"use client";

import { useEffect, useState } from "react";
import { classNames, formatRelativeTime } from "@/lib/utils";
import { RefreshIcon } from "./icons";

interface StatusBarProps {
  totalResults: number;
  lastUpdated: number | null;
  refreshing: boolean;
}

export function StatusBar({ totalResults, lastUpdated, refreshing }: StatusBarProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => setTick((value) => value + 1), 15_000);
    return () => window.clearInterval(interval);
  }, []);

  const updatedLabel = lastUpdated
    ? formatRelativeTime(new Date(lastUpdated).toISOString())
    : null;

  return (
    <div className="flex flex-col gap-1 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span className="relative inline-flex h-2 w-2">
          <span
            className={classNames(
              "absolute inline-flex h-full w-full rounded-full opacity-75",
              refreshing ? "animate-ping bg-brand-500" : "bg-brand-400"
            )}
          />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
        </span>
        <span>
          {totalResults > 0
            ? `${totalResults.toLocaleString()} stories matched`
            : "No stories yet"}
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-ink-400" data-tick={tick}>
        <RefreshIcon className={classNames("h-3.5 w-3.5", refreshing && "animate-spin")} />
        <span>
          {refreshing
            ? "Refreshing..."
            : updatedLabel
            ? `Updated ${updatedLabel} · auto-refreshes every minute`
            : "Auto-refreshes every minute"}
        </span>
      </div>
    </div>
  );
}
