"use client";

import { useTheme } from "@/hooks/useTheme";

export default function ArticleNav() {
  const { theme, toggleTheme } = useTheme();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <nav className="nav glass article-nav">
      <a className="brand" href={`${basePath}/`}>CHANG7AN</a>
      <div className="nav-links">
        <a href={`${basePath}/#skills`}>Skills</a>
        <a href={`${basePath}/#photography`}>摄影</a>
        <a className="article-nav-link is-active" href={`${basePath}/articles/`} aria-current="page">
          文章
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-pressed={theme === "dark"}
          aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
          title={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
          onClick={toggleTheme}
        >
          <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <circle cx="12" cy="12" r="4.2" fill="currentColor" />
            <path
              d="M12 2.2v2.1M12 19.7v2.1M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.2 12h2.1M19.7 12h2.1M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.7"
            />
          </svg>
          <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19.2 15.8A7.8 7.8 0 0 1 8.2 4.8 8.4 8.4 0 1 0 19.2 15.8Z" fill="currentColor" />
            <circle cx="17.2" cy="6.2" r="1" fill="currentColor" opacity=".72" />
          </svg>
        </button>
        <a
          className="close-detail article-close"
          href={`${basePath}/articles/`}
          aria-label="关闭文章并返回书架"
          title="关闭文章"
        >
          ×
        </a>
      </div>
    </nav>
  );
}
