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
import { AUTHOR_GITHUB, AUTHOR_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

type ArticleHeading = {
  level: 2 | 3;
  text: string;
  id: string;
};

function cleanHeadingText(text: string) {
  return text.replace(/[*_`]/g, "").replace(/\s+#+$/, "").trim();
}

function isGithubUrl(href: string) {
  return /^https?:\/\/(www\.)?github\.com(?:\/|$)/i.test(href);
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

function getArticleFaqs(markdown: string): Array<{ question: string; answer: string }> {
  const lines = markdown.split(/\r?\n/);
  const faqs: Array<{ question: string; answer: string }> = [];
  let inFaqSection = false;
  let currentQuestion = "";
  let answerLines: string[] = [];

  const flush = () => {
    const answer = answerLines
      .join(" ")
      .replace(/[*_`>#]/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    if (currentQuestion && answer) {
      faqs.push({ question: currentQuestion, answer });
    }
    currentQuestion = "";
    answerLines = [];
  };

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      flush();
      inFaqSection = /常见问题|FAQ/i.test(h2[1]);
      continue;
    }
    if (!inFaqSection) continue;
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flush();
      currentQuestion = cleanHeadingText(h3[1]);
      continue;
    }
    if (currentQuestion && line.trim() && !/^---+$/.test(line.trim())) {
      answerLines.push(line.trim());
    }
  }
  flush();
  return faqs;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: `文章 — ${SITE_NAME}` };

  const canonicalUrl = `${SITE_URL}/articles/${article.slug}/`;
  const coverUrl = `${SITE_URL}${article.cover}`;

  return {
    title: `${article.title} — ${SITE_NAME}`,
    description: article.description,
    keywords: article.keywords,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_GITHUB }],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "zh-CN": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "zh_CN",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      section: article.meta,
      tags: article.keywords,
      authors: [AUTHOR_NAME],
      images: [{ url: coverUrl, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [coverUrl],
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
      const isGithub = typeof href === "string" && isGithubUrl(href);
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {isGithub && (
            <svg
              className="article-github-icon"
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
              />
            </svg>
          )}
          {children}
        </a>
      );
    },
    img: ({ src, alt }) => {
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
      const isVideoThumbnail = typeof src === "string" && src.startsWith("https://i.ytimg.com/vi/");
      return <img src={src} alt={alt} loading={isVideoThumbnail ? "lazy" : undefined} />;
    },
  };

  const canonicalUrl = `${SITE_URL}/articles/${article.slug}/`;
  const coverUrl = `${SITE_URL}${article.cover}`;
  const approxWordCount =
    (raw.match(/[\u4e00-\u9fff]/g)?.length ?? 0) + (raw.match(/[A-Za-z0-9_]+/g)?.length ?? 0);
  const faqs = getArticleFaqs(content);
  const relatedArticles = articles.filter((item) => item.slug !== article.slug).slice(0, 4);

  const graphNodes: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      headline: article.title,
      alternativeHeadline: article.subtitle,
      description: article.description,
      articleSection: article.meta,
      keywords: article.keywords.join(", "),
      wordCount: approxWordCount,
      inLanguage: "zh-CN",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt ?? article.publishedAt,
      image: coverUrl,
      url: canonicalUrl,
      mainEntityOfPage: canonicalUrl,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        url: `${SITE_URL}/`,
        sameAs: [AUTHOR_GITHUB],
      },
      publisher: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        url: `${SITE_URL}/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "文章", item: `${SITE_URL}/articles/` },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
  ];

  if (faqs.length > 0) {
    graphNodes.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  return (
    <div className="article-page">
      <ArticleNav />
      <PointerTrail />
      <main className="article-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <article>
          <header className="article-header">
            <p className="article-eyebrow">
              <span>{article.meta}</span>
              {" · "}
              <time dateTime={article.publishedAt}>{article.date}</time>
              {" · "}
              <a href={AUTHOR_GITHUB} target="_blank" rel="author noopener noreferrer">
                {AUTHOR_NAME}
              </a>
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

          <footer className="article-byline-card">
            <div>
              <strong>{AUTHOR_NAME}</strong>
              <span> · AI 产品与全栈开发者 · </span>
              <a href={AUTHOR_GITHUB} target="_blank" rel="author me noopener noreferrer">
                GitHub
              </a>
            </div>
            <div>
              <span>发布于 </span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span> · 原文永久链接：</span>
              <a href={canonicalUrl}>{canonicalUrl}</a>
            </div>
          </footer>
        </article>

        {relatedArticles.length > 0 && (
          <section className="article-related" aria-label="更多文章">
            <h2 className="article-related-heading">更多文章</h2>
            <div className="article-related-grid">
              {relatedArticles.map((item) => (
                <a
                  key={item.slug}
                  className="article-pager-link"
                  href={`${basePath}/articles/${item.slug}/`}
                >
                  <span className="article-pager-label">
                    {item.meta} · {item.date}
                  </span>
                  <span className="article-pager-title">{item.title}</span>
                </a>
              ))}
            </div>
          </section>
        )}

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
