"use client";

import { useEffect, useRef, useState } from "react";

type TocHeading = {
  level: 2 | 3;
  text: string;
  id: string;
};

export default function ArticleToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const tocRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (elements.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = 140;
      let current: string | null = null;
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= threshold) current = element.id;
        else break;
      }
      if (!current) current = elements[0].id;
      setActiveId((previous) => (previous === current ? previous : current));
    };
    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headings]);

  useEffect(() => {
    if (!activeId || !tocRef.current) return;
    const container = tocRef.current;
    const link = container.querySelector<HTMLElement>(`a[href="#${activeId}"]`);
    if (!link) return;
    const linkRect = link.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const padding = 24;
    if (linkRect.top < containerRect.top + padding) {
      container.scrollTop -= containerRect.top + padding - linkRect.top;
    } else if (linkRect.bottom > containerRect.bottom - padding) {
      container.scrollTop += linkRect.bottom - containerRect.bottom + padding;
    }
  }, [activeId]);

  return (
    <nav className="article-toc" aria-label="文章目录" ref={tocRef}>
      <p className="article-toc-title">目录</p>
      <ol>
        {headings.map((heading) => {
          const active = activeId === heading.id;
          return (
            <li className={`article-toc-item article-toc-h${heading.level}`} key={heading.id}>
              <a
                className={active ? "is-active" : undefined}
                href={`#${heading.id}`}
                aria-current={active ? "location" : undefined}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
