import type { Metadata } from "next";
import {
  AUTHOR_EMAIL,
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  AUTHOR_X,
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_GITHUB }],
  creator: AUTHOR_NAME,
  keywords: ["CHANG7AN", "SevenMe", "AI 产品", "Agent 工作流", "Skills", "Claude Code", "Orca", "SEO", "GEO", "摄影"],
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "zh-CN": `${SITE_URL}/`,
      "x-default": `${SITE_URL}/`,
    },
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      inLanguage: "zh-CN",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      jobTitle: "AI 产品与全栈开发者",
      url: `${SITE_URL}/`,
      sameAs: [AUTHOR_GITHUB, AUTHOR_X],
      email: AUTHOR_EMAIL,
      image: DEFAULT_OG_IMAGE,
      description: SITE_DESCRIPTION,
      knowsAbout: [
        "Claude Code",
        "Orca ADE",
        "Multi-Agent Orchestration",
        "AI Native Workflow",
        "Agent Skills",
        "SEO",
        "GEO",
        "Full-Stack Engineering",
      ],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/SevenMe/character-head-transparent.png" type="image/png" />
        <link rel="apple-touch-icon" href="/SevenMe/character-head-transparent.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var saved = localStorage.getItem("chang7an-theme");
                var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                document.documentElement.dataset.theme = saved === "dark" || saved === "light"
                  ? saved
                  : systemDark ? "dark" : "light";
              } catch (error) {
                document.documentElement.dataset.theme = "light";
              }
              try {
                if (window.parent !== window) document.documentElement.dataset.embedded = "true";
              } catch (error) {}
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
