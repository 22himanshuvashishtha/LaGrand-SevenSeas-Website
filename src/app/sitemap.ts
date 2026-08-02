import type { MetadataRoute } from "next";
import { SITE_DOMAIN } from "@/lib/constants";

const baseUrl = `https://${SITE_DOMAIN}`;

const PAGES = [
  "/",
  "/about",
  "/destinations",
  "/membership",
  "/benefits",
  "/contact",
  "/privacy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: path === "/" ? baseUrl : `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
