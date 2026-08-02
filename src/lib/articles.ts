import articlesData from "../../data/articles.json";
import { hasValidArticleImage } from "./article-images";
import { isLowQualityArticle, sortByQuality } from "./article-quality";
import { ARTICLES_PER_PAGE, type Article, type Category } from "./constants";

const rawArticles = articlesData as Article[];

export function isEditorsChoice(article: Article): boolean {
  return article.editorsChoice === true;
}

const articles = rawArticles.filter(
  (article) =>
    isEditorsChoice(article) ||
    (hasValidArticleImage(article.image) && !isLowQualityArticle(article))
);

export function getAllArticles(): Article[] {
  return [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getTopArticles(limit = 5): Article[] {
  const pinned = getAllArticles()
    .filter(isEditorsChoice)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (pinned.length > 0) {
    return pinned.slice(0, limit);
  }

  const recent = getAllArticles().filter((article) => {
    const daysOld =
      (Date.now() - new Date(article.date).getTime()) / (1000 * 60 * 60 * 24);
    return daysOld <= 60;
  });

  const pool = sortByQuality(recent.length >= limit ? recent : getAllArticles());
  const selected: Article[] = [];
  const usedTitleKeys = new Set<string>();
  const categoryCount = new Map<Category, number>();

  function titleKey(title: string) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .slice(0, 4)
      .join(" ");
  }

  for (const article of pool) {
    if (selected.length >= limit) break;

    const key = titleKey(article.title);
    if (usedTitleKeys.has(key)) continue;

    const count = categoryCount.get(article.category) ?? 0;
    if (count >= 2) continue;

    selected.push(article);
    usedTitleKeys.add(key);
    categoryCount.set(article.category, count + 1);
  }

  if (selected.length < limit) {
    for (const article of pool) {
      if (selected.length >= limit) break;
      if (selected.some((item) => item.slug === article.slug)) continue;
      if (usedTitleKeys.has(titleKey(article.title))) continue;
      selected.push(article);
      usedTitleKeys.add(titleKey(article.title));
    }
  }

  return selected;
}

export function getHomepageArticles(page: number) {
  const topSlugs = new Set(getTopArticles(5).map((a) => a.slug));
  const latest = getAllArticles().filter((a) => !topSlugs.has(a.slug));
  return paginateArticles(latest, page, ARTICLES_PER_PAGE);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return rawArticles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: Category): Article[] {
  return getAllArticles().filter(
    (article) => article.category === category && !isEditorsChoice(article)
  );
}

export function getLatestArticles(limit?: number): Article[] {
  const sorted = getAllArticles();
  return limit ? sorted.slice(0, limit) : sorted;
}

export function searchArticles(query: string): Article[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return getAllArticles();

  return getAllArticles().filter(
    (article) =>
      !isEditorsChoice(article) &&
      (article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized))
  );
}

export function paginateArticles<T>(items: T[], page: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;

  return {
    items: items.slice(start, end),
    currentPage,
    totalPages,
    totalItems: items.length,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1,
  };
}

export function getPaginatedArticles(page: number) {
  return paginateArticles(getAllArticles(), page, ARTICLES_PER_PAGE);
}

export function getPaginatedArticlesByCategory(category: Category, page: number) {
  return paginateArticles(getArticlesByCategory(category), page, ARTICLES_PER_PAGE);
}

export function getRelatedArticles(article: Article, limit = 4): Article[] {
  return sortByQuality(
    getArticlesByCategory(article.category).filter(
      (item) => item.slug !== article.slug
    )
  ).slice(0, limit);
}

export { formatDate, categoryToSlug, slugToCategory, getReadingTime } from "./article-utils";
