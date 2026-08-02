/**
 * Fix spelling, grammar, excerpts, and HTML in existing articles.
 *
 * Programmatic pass (fast, all articles):
 *   node scripts/fix-articles.mjs
 *
 * AI proofread pass (uses Groq from .env.local):
 *   node scripts/fix-articles.mjs --ai --limit=50 --start=0
 *   node scripts/fix-articles.mjs --ai --all
 */
import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const DATA_PATH = path.join(root, "data/articles.json");
const SRC_DATA_PATH = path.join(root, "src/data/articles.json");
const RATE_LIMIT_MS = 20000;
const SAVE_EVERY = 10;
const MAX_RETRIES = 8;

const SPELLING_FIXES = [
  [/\bteh\b/gi, "the"],
  [/\brecieve\b/gi, "receive"],
  [/\boccured\b/gi, "occurred"],
  [/\boccuring\b/gi, "occurring"],
  [/\bseperate\b/gi, "separate"],
  [/\bdefinately\b/gi, "definitely"],
  [/\bgoverment\b/gi, "government"],
  [/\buntill\b/gi, "until"],
  [/\bwich\b/gi, "which"],
  [/\bthier\b/gi, "their"],
  [/\bacheive\b/gi, "achieve"],
  [/\bneccessary\b/gi, "necessary"],
  [/\bindependant\b/gi, "independent"],
  [/\bpublically\b/gi, "publicly"],
  [/\bFebuary\b/gi, "February"],
  [/\bcommittment\b/gi, "commitment"],
  [/\bmillenium\b/gi, "millennium"],
  [/\bpriviledge\b/gi, "privilege"],
  [/\bsucess\b/gi, "success"],
  [/\bsucessful\b/gi, "successful"],
  [/\boccassion\b/gi, "occasion"],
  [/\brecomend\b/gi, "recommend"],
  [/\brefered\b/gi, "referred"],
  [/\bbegining\b/gi, "beginning"],
  [/\bbeleive\b/gi, "believe"],
  [/\bcalender\b/gi, "calendar"],
  [/\bdevelopement\b/gi, "development"],
  [/\benviroment\b/gi, "environment"],
  [/\bexcercise\b/gi, "exercise"],
  [/\bgrammer\b/gi, "grammar"],
  [/\bimmediatly\b/gi, "immediately"],
  [/\bknowlege\b/gi, "knowledge"],
  [/\blibary\b/gi, "library"],
  [/\bmaintainance\b/gi, "maintenance"],
  [/\bpercieve\b/gi, "perceive"],
  [/\bposession\b/gi, "possession"],
  [/\bprefered\b/gi, "preferred"],
  [/\breciept\b/gi, "receipt"],
  [/\bTommorrow\b/gi, "Tomorrow"],
  [/\btruely\b/gi, "truly"],
  [/\bwierd\b/gi, "weird"],
  [/\bwritting\b/gi, "writing"],
  [/\barguement\b/gi, "argument"],
  [/\baccross\b/gi, "across"],
  [/\badress\b/gi, "address"],
  [/\balot\b/gi, "a lot"],
  [/\bamature\b/gi, "amateur"],
  [/\bapparant\b/gi, "apparent"],
  [/\bapparantly\b/gi, "apparently"],
  [/\bathiest\b/gi, "atheist"],
  [/\bbecuase\b/gi, "because"],
  [/\bcomming\b/gi, "coming"],
  [/\bconcious\b/gi, "conscious"],
  [/\bcritisism\b/gi, "criticism"],
  [/\bdesparate\b/gi, "desperate"],
  [/\bdissapear\b/gi, "disappear"],
  [/\bembarass\b/gi, "embarrass"],
  [/\bexistance\b/gi, "existence"],
  [/\bexperiance\b/gi, "experience"],
  [/\bfamilar\b/gi, "familiar"],
  [/\bfinaly\b/gi, "finally"],
  [/\bflourescent\b/gi, "fluorescent"],
  [/\bforiegn\b/gi, "foreign"],
  [/\bfourty\b/gi, "forty"],
  [/\bfreind\b/gi, "friend"],
  [/\bgarantee\b/gi, "guarantee"],
  [/\bgoverment\b/gi, "government"],
  [/\bharrass\b/gi, "harass"],
  [/\bhieght\b/gi, "height"],
  [/\bhumourous\b/gi, "humorous"],
  [/\bimmediatley\b/gi, "immediately"],
  [/\bincidently\b/gi, "incidentally"],
  [/\binfluencial\b/gi, "influential"],
  [/\binnoculate\b/gi, "inoculate"],
  [/\binteligent\b/gi, "intelligent"],
  [/\bintresting\b/gi, "interesting"],
  [/\bjist\b/gi, "gist"],
  [/\bliason\b/gi, "liaison"],
  [/\blollypop\b/gi, "lollipop"],
  [/\bmischievious\b/gi, "mischievous"],
  [/\bneccessarily\b/gi, "necessarily"],
  [/\bneice\b/gi, "niece"],
  [/\bnoticable\b/gi, "noticeable"],
  [/\boccured\b/gi, "occurred"],
  [/\bparalell\b/gi, "parallel"],
  [/\bpeice\b/gi, "piece"],
  [/\bpersistant\b/gi, "persistent"],
  [/\bplaywrite\b/gi, "playwright"],
  [/\bposess\b/gi, "possess"],
  [/\bprivelege\b/gi, "privilege"],
  [/\bprobaly\b/gi, "probably"],
  [/\bproffesional\b/gi, "professional"],
  [/\bpromiss\b/gi, "promise"],
  [/\bpronounciation\b/gi, "pronunciation"],
  [/\bpublically\b/gi, "publicly"],
  [/\bquestionaire\b/gi, "questionnaire"],
  [/\breccomend\b/gi, "recommend"],
  [/\brelevent\b/gi, "relevant"],
  [/\brythm\b/gi, "rhythm"],
  [/\bseige\b/gi, "siege"],
  [/\bseperately\b/gi, "separately"],
  [/\bserius\b/gi, "serious"],
  [/\bsieze\b/gi, "seize"],
  [/\bsimiliar\b/gi, "similar"],
  [/\bsincerly\b/gi, "sincerely"],
  [/\bstrenght\b/gi, "strength"],
  [/\bsuccesful\b/gi, "successful"],
  [/\bsupercede\b/gi, "supersede"],
  [/\bthreshhold\b/gi, "threshold"],
  [/\btommorow\b/gi, "tomorrow"],
  [/\btounge\b/gi, "tongue"],
  [/\btransfered\b/gi, "transferred"],
  [/\btruely\b/gi, "truly"],
  [/\bunneccessary\b/gi, "unnecessary"],
  [/\busefull\b/gi, "useful"],
  [/\bvaccuum\b/gi, "vacuum"],
  [/\bvegitable\b/gi, "vegetable"],
  [/\bvisable\b/gi, "visible"],
  [/\bwether\b/gi, "whether"],
  [/\bwhereever\b/gi, "wherever"],
  [/\bwich\b/gi, "which"],
  [/\bwithdrawl\b/gi, "withdrawal"],
];

const HEADING_PATTERNS = [
  /^What's Next$/i,
  /^The .+ Effect$/i,
  /^A .+ (Legacy|Future|Crisis|Turning Point)$/i,
  /^Looking Ahead$/i,
  /^In Conclusion$/i,
  /^Key Takeaways$/i,
];

function loadEnvLocal() {
  const envPath = path.join(root, ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const sep = trimmed.indexOf("=");
    if (sep === -1) continue;
    let value = trimmed.slice(sep + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[trimmed.slice(0, sep).trim()] = value;
  }
}

function parseArgs() {
  const args = { ai: false, all: false, limit: 50, start: 0 };
  for (const arg of process.argv.slice(2)) {
    if (arg === "--ai") args.ai = true;
    if (arg === "--all") args.all = true;
    if (arg.startsWith("--limit=")) args.limit = Number(arg.split("=")[1]);
    if (arg.startsWith("--start=")) args.start = Number(arg.split("=")[1]);
  }
  return args;
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function buildExcerpt(htmlContent, maxLength = 160) {
  const plain = stripHtml(htmlContent);
  if (plain.length <= maxLength) return plain;
  const slice = plain.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = (lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trim();
  return `${trimmed}...`;
}

function applySpellingFixes(text) {
  let result = text;
  for (const [pattern, replacement] of SPELLING_FIXES) {
    result = result.replace(pattern, replacement);
  }
  return result;
}

function normalizeHtml(html) {
  let result = html
    .replace(/\\n/g, " ")
    .replace(/\\"/g, '"')
    .replace(/&amp;amp;/g, "&amp;")
    .replace(/\s+/g, " ")
    .replace(/>\s+</g, "><")
    .replace(/<p>\s+/gi, "<p>")
    .replace(/\s+<\/p>/gi, "</p>")
    .replace(/<h2>\s+/gi, "<h2>")
    .replace(/\s+<\/h2>/gi, "</h2>")
    .replace(/<blockquote>\s+/gi, "<blockquote>")
    .replace(/\s+<\/blockquote>/gi, "</blockquote>")
    .trim();

  result = result.replace(
    /<p>([^<]{4,70})<\/p>/gi,
    (match, inner) => {
      const text = inner.trim();
      if (HEADING_PATTERNS.some((p) => p.test(text))) {
        return `<h2>${text}</h2>`;
      }
      if (
        text.length < 55 &&
        !text.includes(".") &&
        !text.includes(",") &&
        text.split(" ").length <= 7 &&
        /^[A-Z]/.test(text)
      ) {
        return `<h2>${text}</h2>`;
      }
      return match;
    }
  );

  return result;
}

function fixTitle(title) {
  let result = applySpellingFixes(title.trim());
  result = result.replace(/\s+/g, " ");
  if (result.endsWith(".") && !result.match(/\b(?:Mr|Mrs|Ms|Dr|Inc|Ltd|U\.S|U\.K)\./)) {
    result = result.replace(/\.$/, "");
  }
  return result;
}

function fixArticleProgrammatic(article) {
  const title = fixTitle(article.title);
  const content = normalizeHtml(applySpellingFixes(article.content));
  const excerpt = buildExcerpt(content);
  return { ...article, title, content, excerpt };
}

function parseAiJson(text) {
  let cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "");

  const blockMatch = cleaned.match(/\{[\s\S]*\}/);
  if (blockMatch) cleaned = blockMatch[0];

  try {
    const parsed = JSON.parse(cleaned);
    if (!parsed.title || !parsed.content) {
      throw new Error("AI response missing title or content");
    }
    return parsed;
  } catch (firstError) {
    const fixed = cleaned.replace(/"((?:[^"\\]|\\.)*)"/g, (match, inner) => {
      if (!/[\r\n\t]/.test(inner)) return match;
      const escaped = inner
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\r\n/g, "\\n")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\n")
        .replace(/\t/g, "\\t");
      return `"${escaped}"`;
    });

    try {
      const parsed = JSON.parse(fixed);
      if (!parsed.title || !parsed.content) {
        throw new Error("AI response missing title or content");
      }
      return parsed;
    } catch {
      const titleMatch = cleaned.match(/"title"\s*:\s*"([\s\S]*?)"\s*,/i);
      const contentMatch = cleaned.match(/"content"\s*:\s*"([\s\S]*?)"\s*\}?$/i);

      if (titleMatch && contentMatch) {
        return {
          title: titleMatch[1].replace(/[\r\n\t]+/g, " ").replace(/\\"/g, '"').trim(),
          content: contentMatch[1]
            .replace(/\\n/g, " ")
            .replace(/\\"/g, '"')
            .replace(/[\r\n\t]+/g, " ")
            .trim(),
        };
      }

      throw new Error(`Invalid AI JSON: ${firstError.message}`);
    }
  }
}

const PROOFREAD_PROMPT = `You are a senior copy editor for Buzzstormmedia. Proofread and improve this news article.

Fix ALL of the following:
- Spelling mistakes
- Grammar and punctuation errors
- Awkward or repetitive phrasing
- Inconsistent capitalization in the title
- Broken or missing HTML structure

Rules:
- Keep the same facts, meaning, and approximate length (do not shorten significantly)
- Keep 6-8 paragraphs with 2-3 <h2> subheadings and 1 <blockquote>
- Use ONLY these HTML tags: <p>, <h2>, <blockquote>
- Do not add markdown fences
- Return ONLY valid JSON on one line for the content string

JSON shape:
{"title":"Corrected title","content":"<p>...</p><h2>...</h2><p>...</p>"}`;

async function proofreadWithGroq(apiKey, title, content) {
  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `${PROOFREAD_PROMPT}

TITLE:
${title}

CONTENT:
${content}`,
        },
      ],
      temperature: 0.3,
      max_tokens: 4096,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      timeout: 120000,
    }
  );

  const text = response.data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Empty AI response");
  return parseAiJson(text);
}

function isRateLimit(error) {
  const status = error.response?.status;
  const msg = (error.message || String(error)).toLowerCase();
  return status === 429 || msg.includes("429") || msg.includes("rate limit") || msg.includes("too many");
}

function getRetryWaitMs(error, attempt) {
  const msg = error.message || String(error);
  const retryInMatch = msg.match(/retry in (\d+(?:\.\d+)?)\s*s/i);
  if (retryInMatch) return Math.ceil(parseFloat(retryInMatch[1]) * 1000) + 5000;
  return Math.min(120000, 20000 * attempt);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function proofreadWithRetry(apiKey, title, content) {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      return await proofreadWithGroq(apiKey, title, content);
    } catch (error) {
      if (isRateLimit(error) && attempt < MAX_RETRIES) {
        const wait = getRetryWaitMs(error, attempt);
        console.log(`  Rate limited, waiting ${Math.round(wait / 1000)}s...`);
        await sleep(wait);
        continue;
      }
      throw error;
    }
  }
}

function saveArticles(articles) {
  const json = `${JSON.stringify(articles, null, 2)}\n`;
  fs.writeFileSync(DATA_PATH, json, "utf8");
  fs.writeFileSync(SRC_DATA_PATH, json, "utf8");
}

async function main() {
  const args = parseArgs();
  const articles = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));

  console.log(`Loaded ${articles.length} articles`);

  let fixed = articles.map(fixArticleProgrammatic);
  let programmaticChanges = 0;
  for (let i = 0; i < articles.length; i += 1) {
    if (
      articles[i].title !== fixed[i].title ||
      articles[i].content !== fixed[i].content ||
      articles[i].excerpt !== fixed[i].excerpt
    ) {
      programmaticChanges += 1;
    }
  }
  console.log(`Programmatic fixes applied to ${programmaticChanges} articles`);

  if (!args.ai) {
    saveArticles(fixed);
    console.log("Saved. Run with --ai --all for AI proofreading.");
    return;
  }

  loadEnvLocal();
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY missing in .env.local (required for --ai)");
  }

  const end = args.all ? fixed.length : Math.min(args.start + args.limit, fixed.length);
  let batchIndices = Array.from({ length: end - args.start }, (_, i) => args.start + i);
  if (args.all) {
    batchIndices = batchIndices.filter((i) => !fixed[i].proofreadAt);
  }
  console.log(`AI proofreading ${batchIndices.length} articles...`);

  let aiFixed = 0;
  let failed = 0;

  for (let i = 0; i < batchIndices.length; i += 1) {
    const index = batchIndices[i];
    const article = fixed[index];
    const position = i + 1;
    process.stdout.write(`[${position}/${batchIndices.length}] ${article.slug.slice(0, 50)}... `);

    try {
      const result = await proofreadWithRetry(apiKey, article.title, article.content);
      const content = normalizeHtml(result.content);
      fixed[index] = {
        ...article,
        title: fixTitle(result.title),
        content,
        excerpt: buildExcerpt(content),
        proofreadAt: new Date().toISOString(),
      };
      aiFixed += 1;
      console.log("OK");
    } catch (error) {
      failed += 1;
      console.log(`FAIL (${error.message})`);
    }

    if ((i + 1) % SAVE_EVERY === 0) {
      saveArticles(fixed);
      console.log(`  (checkpoint saved at ${position})`);
    }

    if (i < batchIndices.length - 1) await sleep(RATE_LIMIT_MS);
  }

  saveArticles(fixed);
  console.log(`\nDone. AI fixed: ${aiFixed}, failed: ${failed}, saved ${fixed.length} articles.`);
  if (!args.all && end < fixed.length) {
    console.log(`Resume with: node scripts/fix-articles.mjs --ai --limit=${args.limit} --start=${end}`);
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
