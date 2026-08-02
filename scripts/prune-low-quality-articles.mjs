/**
 * Remove thin, low-quality, and near-duplicate articles.
 * Run: node scripts/prune-low-quality-articles.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const paths = [
  path.join(root, "data/articles.json"),
  path.join(root, "src/data/articles.json"),
];

function wordCount(html) {
  return html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

function normalizeTitle(title) {
  return title.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}

function score(article) {
  const words = wordCount(article.content);
  let s = 0;
  if (words >= 500) s += 30;
  else if (words >= 400) s += 22;
  else if (words >= 320) s += 14;
  else if (words >= 280) s += 6;
  else s -= 20;
  if (/<h2>/i.test(article.content)) s += 10;
  if (/<blockquote>/i.test(article.content)) s += 8;
  const tl = article.title.length;
  if (tl >= 40 && tl <= 90) s += 12;
  else if (tl >= 25 && tl <= 110) s += 6;
  else s -= 5;
  const days = (Date.now() - new Date(article.date).getTime()) / 86400000;
  if (days <= 30) s += 12;
  return s;
}

function isLowQuality(article) {
  return wordCount(article.content) < 280 || score(article) < 20;
}

function pickBestFromCluster(cluster) {
  return cluster.sort((a, b) => score(b) - score(a))[0];
}

const articles = JSON.parse(fs.readFileSync(paths[0], "utf8"));
const kept = [];
const removed = [];

const clusterMap = new Map();
for (const article of articles) {
  const key = normalizeTitle(article.title).split(" ").slice(0, 5).join(" ");
  if (!clusterMap.has(key)) clusterMap.set(key, []);
  clusterMap.get(key).push(article);
}

const clusterWinners = new Set();
for (const cluster of clusterMap.values()) {
  if (cluster.length >= 3) {
    clusterWinners.add(pickBestFromCluster(cluster).slug);
  }
}

for (const article of articles) {
  const key = normalizeTitle(article.title).split(" ").slice(0, 5).join(" ");
  const cluster = clusterMap.get(key) || [];

  if (isLowQuality(article)) {
    removed.push({ slug: article.slug, reason: "low quality" });
    continue;
  }

  if (cluster.length >= 3 && !clusterWinners.has(article.slug)) {
    removed.push({ slug: article.slug, reason: "near-duplicate" });
    continue;
  }

  kept.push(article);
}

const json = `${JSON.stringify(kept, null, 2)}\n`;
for (const p of paths) fs.writeFileSync(p, json, "utf8");

console.log(`Started with ${articles.length} articles`);
console.log(`Kept ${kept.length}`);
console.log(`Removed ${removed.length}`);
if (removed.length) {
  removed.slice(0, 20).forEach((r) => console.log(`  - [${r.reason}] ${r.slug}`));
}
