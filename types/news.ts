export type Sentiment = "positive" | "negative" | "neutral";

export interface NewsArticle {
  article_id: string;
  title: string;
  link: string;
  keywords?: string[] | null;
  creator?: string[] | null;
  description?: string | null;
  content?: string | null;
  pubDate?: string | null;
  pubDateTZ?: string | null;
  image_url?: string | null;
  video_url?: string | null;
  source_id?: string | null;
  source_priority?: number | null;
  source_name?: string | null;
  source_url?: string | null;
  source_icon?: string | null;
  language?: string | null;
  country?: string[] | null;
  category?: string[] | null;
  ai_tag?: string[] | string | null;
  ai_region?: string[] | string | null;
  ai_org?: string[] | string | null;
  sentiment?: Sentiment | string | null;
  sentiment_stats?: string | null;
  duplicate?: boolean;
}

export interface NewsApiSuccess {
  status: "success";
  totalResults: number;
  results: NewsArticle[];
  nextPage: string | null;
}

export interface NewsApiError {
  status: "error";
  results: {
    message: string;
    code?: string;
  };
}

export type NewsApiResponse = NewsApiSuccess | NewsApiError;

export interface NewsFetchResult {
  articles: NewsArticle[];
  nextPage: string | null;
  totalResults: number;
  paidFeatureWarnings: PaidFeatureWarning[];
}

export interface PaidFeatureWarning {
  feature: "sentiment" | "ai_tag" | "ai_region" | "ai_org" | "unknown";
  message: string;
}

export interface NewsFilters {
  countries: string[];
  categories: string[];
  languages: string[];
  sentiments: Sentiment[];
  query: string;
}

export const MAX_FILTER_SELECTIONS = 5;
