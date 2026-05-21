import type { NewsArticle } from "@/types/news";
import { NewsCard, NewsCardSkeleton } from "./NewsCard";

interface NewsGridProps {
  articles: NewsArticle[];
}

export function NewsGrid({ articles }: NewsGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <div
          key={`${article.article_id}-${index}`}
          className="animate-fade-in"
          style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
        >
          <NewsCard article={article} />
        </div>
      ))}
    </div>
  );
}

export function NewsGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <NewsCardSkeleton key={index} />
      ))}
    </div>
  );
}
