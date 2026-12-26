import fs from "node:fs";
import path from "node:path";
import { articles } from "@/lib/articles";
import { AUTHOR_GITHUB, AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const sections = articles.map((article) => {
    const raw = fs.readFileSync(
      path.join(process.cwd(), "content", "articles", `${article.slug}.md`),
      "utf8",
    );
    const normalized = raw.replace(
      /\]\((?:\/articles\/|\.\.\/\.\.\/public\/articles\/)/g,
      `](${SITE_URL}/articles/`,
    );
    const canonicalUrl = `${SITE_URL}/articles/${article.slug}/`;
    return [
      `## ${article.title}`,
      `- URL: ${canonicalUrl}`,
      `- Category: ${article.meta}`,
      `- Published: ${article.publishedAt}`,
      `- Keywords: ${article.keywords.join(", ")}`,
      `- Summary: ${article.description}`,
      "",
      normalized.trim(),
    ].join("\n");
  });

  const body = [
    `# ${SITE_NAME} — Full Article Corpus (llms-full.txt)`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- Author: ${AUTHOR_NAME} (${AUTHOR_GITHUB})`,
    `- Site: ${SITE_URL}/`,
    `- Index: ${SITE_URL}/llms.txt`,
    `- RSS: ${SITE_URL}/feed.xml`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
    "---",
    "",
    sections.join("\n\n---\n\n"),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
