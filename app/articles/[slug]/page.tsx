import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import ArticleNav from "@/components/ArticleNav";
import ArticleToc from "@/components/ArticleToc";
import PointerTrail from "@/components/PointerTrail";
import { articles, getArticle } from "@/lib/articles";

type ArticleHeading = {
  level: 2 | 3;
  text: string;
  id: string;
};

function cleanHeadingText(text: string) {
  return text.replace(/[*_`]/g, "").replace(/\s+#+$/, "").trim();
}

function getArticleHeadings(markdown: string): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  let inCodeFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    headings.push({
      level: match[1].length as 2 | 3,
      text: cleanHeadingText(match[2]),
      id: `article-section-${headings.length + 1}`,
    });
  }
  return headings;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "文章 — CHANG7AN" };

  return {
    title: `${article.title} — CHANG7AN`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const raw = fs.readFileSync(
    path.join(process.cwd(), "content", "articles", `${article.slug}.md`),
    "utf8",
  );
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  // Keep repository-relative images readable in Markdown previews and resolve
  // them to public assets under the deployed site's base path.
  const content = raw.replace(/\]\((?:\/articles\/|\.\.\/\.\.\/public\/articles\/)/g, `](${basePath}/articles/`);
  const articleIndex = articles.findIndex((item) => item.slug === article.slug);
  const previousArticle = articleIndex > 0 ? articles[articleIndex - 1] : undefined;
  const nextArticle = articleIndex >= 0 && articleIndex < articles.length - 1 ? articles[articleIndex + 1] : undefined;

  const headings = getArticleHeadings(content);
  let headingIndex = 0;
  const markdownComponents: Components = {
    h2: ({ children }: { children?: ReactNode }) => {
      const id = `article-section-${++headingIndex}`;
      return <h2 id={id}>{children}</h2>;
    },
    h3: ({ children }: { children?: ReactNode }) => {
      const id = `article-section-${++headingIndex}`;
      return <h3 id={id}>{children}</h3>;
    },
    a: ({ href, children }: { href?: string; children?: ReactNode }) => {
      const isExternal = typeof href === "string" && /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
    img: ({ src, alt }: { src?: string; alt?: string }) => {
      if (typeof src === "string" && /\.mp4(?:[?#].*)?$/i.test(src)) {
        const poster = src.replace(/\.mp4([?#].*)?$/i, ".png$1");
        return (
          <video
            src={src}
            poster={poster}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={alt}
            className="article-video"
          />
        );
      }
      return <img src={src} alt={alt} />;
    },
  };

  return (
    <div className="article-page">
      <ArticleNav />
      <PointerTrail />
      <main className="article-main">
        <header className="article-header">
          <p className="article-eyebrow">
            {article.meta} · {article.date}
          </p>
          <h1 id="article-title">{article.title}</h1>
          <p className="article-subtitle">{article.subtitle}</p>
        </header>

        <div className="article-content-grid">
          <div className="article-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {content}
            </ReactMarkdown>
          </div>

          {headings.length > 0 && <ArticleToc headings={headings} />}
        </div>

        <nav className="article-pager" aria-label="文章导航">
          {previousArticle ? (
            <a
              className="article-pager-link previous"
              href={`${basePath}/articles/${previousArticle.slug}/`}
            >
              <span className="article-pager-label">← 上一篇</span>
              <span className="article-pager-title">{previousArticle.title}</span>
            </a>
          ) : (
            <span className="article-pager-link previous is-disabled" aria-disabled="true">
              <span className="article-pager-label">← 上一篇</span>
              <span className="article-pager-title">已经是第一篇</span>
            </span>
          )}
          {nextArticle ? (
            <a
              className="article-pager-link next"
              href={`${basePath}/articles/${nextArticle.slug}/`}
            >
              <span className="article-pager-label">下一篇 →</span>
              <span className="article-pager-title">{nextArticle.title}</span>
            </a>
          ) : (
            <span className="article-pager-link next is-disabled" aria-disabled="true">
              <span className="article-pager-label">下一篇 →</span>
              <span className="article-pager-title">已经是最后一篇</span>
            </span>
          )}
        </nav>

        <footer className="article-footer">
          <a href={`${basePath}/articles/`}>← 返回书架</a>
          <span>CHANG7AN</span>
        </footer>
      </main>
    </div>
  );
}
