import type {
  NewsApiResponse,
  NewsFetchResult,
  PaidFeatureWarning,
} from "@/types/news";
import { MAX_FILTER_SELECTIONS } from "@/types/news";

const DEFAULT_BASE_URL = "https://newsdata.io/api/1";

export interface NewsQueryParams {
  countries?: string[];
  categories?: string[];
  languages?: string[];
  sentiments?: string[];
  query?: string;
  page?: string;
}

const PAID_FEATURE_KEYWORDS: Array<{
  keyword: string;
  feature: PaidFeatureWarning["feature"];
}> = [
  { keyword: "sentiment", feature: "sentiment" },
  { keyword: "ai_tag", feature: "ai_tag" },
  { keyword: "ai_region", feature: "ai_region" },
  { keyword: "ai_org", feature: "ai_org" },
];

function detectPaidFeature(message: string): PaidFeatureWarning["feature"] {
  const lower = message.toLowerCase();
  for (const { keyword, feature } of PAID_FEATURE_KEYWORDS) {
    if (lower.includes(keyword)) return feature;
  }
  return "unknown";
}

function buildSearchParams(apiKey: string, params: NewsQueryParams) {
  const sp = new URLSearchParams();
  sp.set("apikey", apiKey);

  const append = (key: string, values?: string[]) => {
    if (!values || values.length === 0) return;
    sp.set(key, values.slice(0, MAX_FILTER_SELECTIONS).join(","));
  };

  append("country", params.countries);
  append("category", params.categories);
  append("language", params.languages);
  append("sentiment", params.sentiments);

  if (params.query && params.query.trim()) {
    sp.set("q", params.query.trim());
  }
  if (params.page) {
    sp.set("page", params.page);
  }

  return sp;
}

/**
 * Calls NewsData.io's /latest endpoint, gracefully retrying without paid-only
 * fields (sentiment) if the API rejects them on a free plan.
 */
export async function fetchLatestNews(
  params: NewsQueryParams
): Promise<NewsFetchResult> {
  const apiKey = process.env.NEWSDATA_API_KEY;
  if (!apiKey) {
    throw new Error(
      "NEWSDATA_API_KEY is not set. Copy .env.example to .env.local and add your key."
    );
  }
  const baseUrl = process.env.NEWSDATA_BASE_URL || DEFAULT_BASE_URL;

  const paidFeatureWarnings: PaidFeatureWarning[] = [];
  let attemptParams: NewsQueryParams = { ...params };

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const sp = buildSearchParams(apiKey, attemptParams);
    const url = `${baseUrl}/latest?${sp.toString()}`;

    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    const data = (await res.json()) as NewsApiResponse;

    if (data.status === "success") {
      return {
        articles: data.results,
        nextPage: data.nextPage ?? null,
        totalResults: data.totalResults ?? data.results.length,
        paidFeatureWarnings,
      };
    }

    const message = data.results?.message ?? "Unknown error from NewsData.io";
    const feature = detectPaidFeature(message);

    // If sentiment was the culprit and we sent one, retry once without it
    // so the rest of the user's filters still work on a free plan.
    if (
      feature === "sentiment" &&
      attemptParams.sentiments &&
      attemptParams.sentiments.length > 0
    ) {
      paidFeatureWarnings.push({ feature: "sentiment", message });
      attemptParams = { ...attemptParams, sentiments: [] };
      continue;
    }

    throw new NewsApiCallError(message, res.status, feature);
  }

  throw new NewsApiCallError(
    "Could not retrieve articles after retrying.",
    500,
    "unknown"
  );
}

export class NewsApiCallError extends Error {
  status: number;
  feature: PaidFeatureWarning["feature"];

  constructor(
    message: string,
    status: number,
    feature: PaidFeatureWarning["feature"]
  ) {
    super(message);
    this.name = "NewsApiCallError";
    this.status = status;
    this.feature = feature;
  }
}
