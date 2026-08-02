/**
 * Removes articles whose image URL is missing or does not load.
 * Run: node scripts/prune-articles-without-images.mjs
 */
import fs from "fs";
import https from "https";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dataPath = path.join(root, "data/articles.json");
const srcDataPath = path.join(root, "src/data/articles.json");

const INVALID = /app-icon|favicon|\.ico(\?|$)|icon-192|logo.*192/i;
const CONCURRENCY = 20;

function hasValidUrl(image) {
  if (!image?.trim() || !/^https?:\/\//i.test(image.trim())) return false;
  if (INVALID.test(image)) return false;
  return true;
}

function checkUrl(url) {
  return new Promise((resolve) => {
    try {
      const u = new URL(url.trim());
      const lib = u.protocol === "https:" ? https : http;
      const req = lib.request(
        u,
        {
          method: "GET",
          timeout: 10000,
          headers: { "User-Agent": "Mozilla/5.0 (compatible; Buzzstormmedia/1.0)" },
        },
        (res) => {
          const type = res.headers["content-type"] || "";
          const ok =
            res.statusCode >= 200 &&
            res.statusCode < 400 &&
            (type.startsWith("image/") || type === "");
          res.resume();
          resolve(ok);
        }
      );
      req.on("error", () => resolve(false));
      req.on("timeout", () => {
        req.destroy();
        resolve(false);
      });
      req.end();
    } catch {
      resolve(false);
    }
  });
}

async function mapPool(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function main() {
  const articles = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  console.log(`Checking ${articles.length} articles...`);

  const checks = await mapPool(articles, CONCURRENCY, async (article) => {
    if (!hasValidUrl(article.image)) return { article, ok: false };
    const ok = await checkUrl(article.image);
    return { article, ok };
  });

  const kept = checks.filter((c) => c.ok).map((c) => c.article);
  const removed = checks.filter((c) => !c.ok);

  fs.writeFileSync(dataPath, JSON.stringify(kept, null, 2));
  fs.writeFileSync(srcDataPath, JSON.stringify(kept, null, 2));

  console.log(`Kept: ${kept.length}`);
  console.log(`Removed: ${removed.length}`);
  if (removed.length > 0 && removed.length <= 30) {
    removed.forEach(({ article }) => console.log(`  - ${article.slug}`));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
