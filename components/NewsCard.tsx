"use client";

import { useState } from "react";
import type { NewsArticle } from "@/types/news";
import { classNames, formatRelativeTime, getHost } from "@/lib/utils";
import { ExternalLinkIcon, GlobeIcon } from "./icons";
import { SentimentBadge } from "./SentimentBadge";

interface NewsCardProps {
  article: NewsArticle;
}

function normalizeCreator(creator?: string[] | null): string | null {
  if (!creator || creator.length === 0) return null;
  return creator.slice(0, 2).join(", ");
}

export function NewsCard({ article }: NewsCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(article.image_url) && !imageFailed;
  const host = article.source_url ? getHost(article.source_url) : "";
  const sourceLabel = article.source_name || article.source_id || host || "Source";
  const creator = normalizeCreator(article.creator);
  const relative = formatRelativeTime(article.pubDate);
  const sentimentValue =
    typeof article.sentiment === "string" ? article.sentiment : undefined;

  return (
    <a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames(
        "group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card transition",
        "hover:-translate-y-0.5 hover:border-ink-300 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
      )}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink-100">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.image_url!}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-100 to-ink-200">
            <GlobeIcon className="h-10 w-10 text-ink-300" />
          </div>
        )}

        {article.category && article.category.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {article.category.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-ink-900/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white backdrop-blur"
              >
                {cat}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-xs text-ink-500">
          {article.source_icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={article.source_icon}
              alt=""
              className="h-4 w-4 rounded-sm object-cover"
              onError={(event) => {
                (event.target as HTMLImageElement).style.display = "none";
              }}
            />
          ) : (
            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-ink-100 text-[8px] font-semibold uppercase text-ink-500">
              {sourceLabel.charAt(0)}
            </span>
          )}
          <span className="truncate font-medium text-ink-700">{sourceLabel}</span>
          {relative && (
            <>
              <span className="text-ink-300">·</span>
              <span className="truncate">{relative}</span>
            </>
          )}
        </div>

        <h3 className="line-clamp-3 text-base font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
          {article.title}
        </h3>

        {article.description && (
          <p className="line-clamp-3 text-sm leading-relaxed text-ink-600">
            {article.description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          {sentimentValue && <SentimentBadge sentiment={sentimentValue} />}

          {article.country && article.country.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-ink-600">
              {article.country.slice(0, 2).join(" · ")}
            </span>
          )}

          {creator && (
            <span className="truncate text-[11px] text-ink-500">By {creator}</span>
          )}

          <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-brand-600 opacity-0 transition group-hover:opacity-100">
            Read
            <ExternalLinkIcon className="h-3 w-3" />
          </span>
        </div>
      </div>
    </a>
  );
}

export function NewsCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card">
      <div className="skeleton aspect-[16/9] w-full" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-1/3" />
        <div className="skeleton h-4 w-11/12" />
        <div className="skeleton h-4 w-8/12" />
        <div className="space-y-1.5 pt-1">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-5/6" />
        </div>
      </div>
    </div>
  );
}
