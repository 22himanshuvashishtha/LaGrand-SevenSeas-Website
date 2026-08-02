const INVALID_IMAGE_PATTERNS = [
  /app-icon/i,
  /favicon/i,
  /\.ico(\?|$)/i,
  /icon-192/i,
  /logo.*192x/i,
  /placeholder/i,
];

export const ARTICLE_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&h=675&fit=crop";

export function hasValidArticleImage(image: string | undefined): boolean {
  if (!image?.trim()) return false;

  try {
    const url = new URL(image.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    if (INVALID_IMAGE_PATTERNS.some((pattern) => pattern.test(image))) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function getArticleImageSrc(image: string | undefined): string {
  return hasValidArticleImage(image) ? image!.trim() : ARTICLE_FALLBACK_IMAGE;
}
