"use client";

import { useMemo, useState } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/lib/constants";

interface ArticleGridProps {
  articles: Article[];
  title?: string;
}

export default function ArticleGrid({ articles, title }: ArticleGridProps) {
  const [failedSlugs, setFailedSlugs] = useState<Set<string>>(() => new Set());

  const visibleArticles = useMemo(
    () => articles.filter((article) => !failedSlugs.has(article.slug)),
    [articles, failedSlugs]
  );

  const handleImageFailed = (slug: string) => {
    setFailedSlugs((prev) => {
      if (prev.has(slug)) return prev;
      const next = new Set(prev);
      next.add(slug);
      return next;
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {title && (
        <h2 className="mb-8 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
      )}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleArticles.map((article) => (
          <ArticleCard
            key={article.slug}
            article={article}
            onImageFailed={() => handleImageFailed(article.slug)}
          />
        ))}
      </div>
      {visibleArticles.length === 0 && (
        <p className="py-12 text-center text-muted">No articles found.</p>
      )}
    </section>
  );
}
