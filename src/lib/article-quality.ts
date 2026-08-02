import type { Article } from "./constants";

export function getWordCount(html: string): number {
  return html
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

export function scoreArticle(article: Article): number {
  const words = getWordCount(article.content);
  let score = 0;

  if (words >= 500) score += 30;
  else if (words >= 400) score += 22;
  else if (words >= 320) score += 14;
  else if (words >= 280) score += 6;
  else score -= 20;

  if (/<h2>/i.test(article.content)) score += 10;
  if (/<blockquote>/i.test(article.content)) score += 8;

  const titleLen = article.title.length;
  if (titleLen >= 40 && titleLen <= 90) score += 12;
  else if (titleLen >= 25 && titleLen <= 110) score += 6;
  else score -= 5;

  if (article.excerpt.length >= 100) score += 5;

  const daysOld =
    (Date.now() - new Date(article.date).getTime()) / (1000 * 60 * 60 * 24);
  if (daysOld <= 7) score += 18;
  else if (daysOld <= 30) score += 12;
  else if (daysOld <= 90) score += 6;

  return score;
}

export function isLowQualityArticle(article: Article): boolean {
  const words = getWordCount(article.content);
  if (words < 280) return true;
  if (scoreArticle(article) < 20) return true;
  return false;
}

export function sortByQuality(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    const scoreDiff = scoreArticle(b) - scoreArticle(a);
    if (scoreDiff !== 0) return scoreDiff;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}
