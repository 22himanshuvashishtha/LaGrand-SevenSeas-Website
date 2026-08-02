import { CATEGORIES, type Category } from "./constants";

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function categoryToSlug(category: Category): string {
  return category.toLowerCase();
}

export function slugToCategory(slug: string): Category | undefined {
  const normalized = slug.toLowerCase();
  return CATEGORIES.find((category) => category.toLowerCase() === normalized);
}

export function getReadingTime(htmlContent: string): number {
  const words = htmlContent
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
