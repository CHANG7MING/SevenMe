"use client";

import { useTheme } from "@/hooks/useTheme";
import type { ChapterKey } from "@/data/content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const sections: Array<{ key: ChapterKey; label: string; title: string }> = [
  { key: "skills", label: "Skills", title: "SKILLS" },
  { key: "photography", label: "摄影", title: "PHOTOGRAPHY" },
  { key: "articles", label: "文章", title: "WRITING" },
];

export default function SectionNav({
  section,
  closeHref,
}: {
  section: ChapterKey;
  closeHref: string;
}) {
  const { theme, toggleTheme } = useTheme();
  const current = sections.find((item) => item.key === section) ?? sections[0];

  return (
    <nav className="detail-nav section-nav" aria-label="站点导航">
      <a className="detail-title" href={`${basePath}/`}>CHANG7AN / {current.title}</a>
      <div className="detail-actions">
        <div className="detail-tabs" aria-label="站点栏目">
          {sections.map((item) => (
            <a
              className={item.key === section ? "is-active" : ""}
              href={`${basePath}/${item.key}/`}
              key={item.key}
              aria-current={item.key === section ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          className="theme-toggle detail-theme-toggle"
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
          className="close-detail"
          href={closeHref}
          aria-label="关闭并返回"
          title="关闭并返回"
        >
          ×
        </a>
      </div>
    </nav>
  );
}
