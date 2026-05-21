import { classNames, titleCase } from "@/lib/utils";
import type { Sentiment } from "@/types/news";
import { SparkleIcon } from "./icons";

interface SentimentBadgeProps {
  sentiment: Sentiment | string;
}

const styles: Record<Sentiment, { dot: string; bg: string; text: string; ring: string }> = {
  positive: {
    dot: "bg-emerald-500",
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    ring: "ring-emerald-100",
  },
  negative: {
    dot: "bg-rose-500",
    bg: "bg-rose-50",
    text: "text-rose-800",
    ring: "ring-rose-100",
  },
  neutral: {
    dot: "bg-slate-400",
    bg: "bg-slate-50",
    text: "text-slate-700",
    ring: "ring-slate-200",
  },
};

function isSentiment(value: string): value is Sentiment {
  return value === "positive" || value === "negative" || value === "neutral";
}

export function SentimentBadge({ sentiment }: SentimentBadgeProps) {
  const normalized = sentiment.toLowerCase();
  const style = isSentiment(normalized) ? styles[normalized] : null;
  if (!style) return null;

  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        style.bg,
        style.text,
        style.ring
      )}
    >
      <SparkleIcon className="h-2.5 w-2.5 opacity-70" />
      <span className={classNames("h-1.5 w-1.5 rounded-full", style.dot)} />
      {titleCase(normalized)}
    </span>
  );
}
