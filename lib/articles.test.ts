import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { articles } from "./articles.ts";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const CONTENT_DIR = path.join(ROOT, "content", "articles");
const SHELF_HTML = fs.readFileSync(path.join(PUBLIC_DIR, "articles", "index.html"), "utf8");

function parseYearMonth(label: string): number {
  const match = label.match(/(\d{4})\s*年\s*(\d{1,2})\s*月/);
  assert.ok(match, `Invalid article date format: "${label}"`);
  return Number(match[1]) * 100 + Number(match[2]);
}

function getShelfEntry(slug: string): string | null {
  const marker = `id: "${slug}"`;
  const start = SHELF_HTML.indexOf(marker);
  if (start === -1) return null;
  const end = SHELF_HTML.indexOf("},", start);
  return SHELF_HTML.slice(start, end === -1 ? SHELF_HTML.length : end);
}

test("articles are sorted in reverse chronological order", () => {
  for (let i = 1; i < articles.length; i += 1) {
    const prev = parseYearMonth(articles[i - 1].date);
    const curr = parseYearMonth(articles[i].date);
    assert.ok(
      prev >= curr,
      `Article "${articles[i - 1].slug}" (${articles[i - 1].date}) should not be older than "${articles[i].slug}" (${articles[i].date})`,
    );
  }
});

test("every article has markdown content, local cover, and valid local images", () => {
  for (const article of articles) {
    const markdownPath = path.join(CONTENT_DIR, `${article.slug}.md`);
    assert.ok(fs.existsSync(markdownPath), `Missing markdown file: ${markdownPath}`);

    const coverPath = path.join(PUBLIC_DIR, article.cover.replace(/^\//, ""));
    assert.ok(fs.existsSync(coverPath), `Missing cover asset for ${article.slug}: ${coverPath}`);

    const markdown = fs.readFileSync(markdownPath, "utf8");
    const imageMatches = markdown.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g);
    for (const match of imageMatches) {
      const rawUrl = match[1].split("?")[0].trim();
      if (/^https?:\/\//i.test(rawUrl)) continue;
      const normalized = rawUrl
        .replace(/^\.\.\/\.\.\/public\//, "")
        .replace(/^\//, "");
      const assetPath = path.join(PUBLIC_DIR, normalized);
      assert.ok(
        fs.existsSync(assetPath),
        `Missing local image in ${article.slug}.md: "${rawUrl}" (resolved: ${assetPath})`,
      );
    }
  }
});

test("every article is registered in the bookshelf with a matching date", () => {
  for (const article of articles) {
    const entry = getShelfEntry(article.slug);
    assert.ok(entry, `Article "${article.slug}" is missing from public/articles/index.html ALL_FILMS`);
    assert.ok(
      entry.includes(`date: "${article.date}"`),
      `Date mismatch in bookshelf for "${article.slug}": expected "${article.date}"`,
    );
  }
});

test("bookshelf keeps newest articles first in featured and all views", () => {
  assert.ok(
    SHELF_HTML.includes("ALL_FILMS.slice(0, FEATURED_LIMIT)"),
    "Expected bookshelf to slice from index 0 so newest articles remain featured",
  );
  assert.ok(
    !SHELF_HTML.includes("ALL_FILMS.slice().reverse()"),
    "Expected allFilmSource() not to reverse ALL_FILMS since ALL_FILMS is already sorted newest first",
  );
  assert.ok(
    SHELF_HTML.includes("const DEFAULT_TAPE = 0;"),
    "Expected featured shelf DEFAULT_TAPE to be 0 (leftmost / newest book)",
  );
});

test("every article has SEO/GEO metadata and is listed in llms.txt", () => {
  const llmsPath = path.join(PUBLIC_DIR, "llms.txt");
  assert.ok(fs.existsSync(llmsPath), "Missing public/llms.txt");
  const llms = fs.readFileSync(llmsPath, "utf8");

  for (const article of articles) {
    assert.match(
      article.publishedAt,
      /^\d{4}-\d{2}-\d{2}$/,
      `Article "${article.slug}" must have ISO publishedAt (YYYY-MM-DD)`,
    );
    assert.ok(
      article.description.length >= 16 && article.description.length <= 160,
      `Article "${article.slug}" description should be 16-160 chars for SEO snippets (got ${article.description.length})`,
    );
    assert.ok(
      article.keywords.length > 0,
      `Article "${article.slug}" should define at least one keyword`,
    );
    assert.ok(
      llms.includes(`/articles/${article.slug}/`),
      `Article "${article.slug}" is missing from public/llms.txt`,
    );
    assert.ok(
      SHELF_HTML.includes(`href="./${article.slug}/"`),
      `Article "${article.slug}" should have a crawlable static HTML <a href="./${article.slug}/"> link in public/articles/index.html`,
    );
  }
});
