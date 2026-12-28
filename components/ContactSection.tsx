"use client";

import { useEffect, useRef, useState } from "react";
import {
  AUTHOR_EMAIL,
  AUTHOR_GITHUB,
  AUTHOR_GITHUB_NAME,
  AUTHOR_WECHAT,
  AUTHOR_X,
  AUTHOR_X_HANDLE,
} from "@/lib/site";

type CopyState = "idle" | "copied" | "failed";

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the legacy copy path below.
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const [visible, setVisible] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const handleCopyWechat = async () => {
    const copied = await copyText(AUTHOR_WECHAT);
    setCopyState(copied ? "copied" : "failed");
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2600);
  };

  const wechatAction = copyState === "copied" ? "已复制" : copyState === "failed" ? "重试" : "复制";
  const wechatStatus =
    copyState === "copied"
      ? `已复制公众号名称 ${AUTHOR_WECHAT}，去微信搜索关注`
      : copyState === "failed"
        ? "复制失败，请手动搜索公众号"
        : "";

  return (
    <div className={`contact ${visible ? "is-visible" : ""}`} ref={sectionRef}>
      <div className="contact-grid">
        <a
          className="contact-card"
          href={AUTHOR_GITHUB}
          target="_blank"
          rel="me author noopener noreferrer"
        >
          <span className="contact-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.1 4.8 18 5.1 18 5.1c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z" />
            </svg>
          </span>
          <span className="contact-card-copy">
            <span className="contact-card-label">GitHub</span>
            <span className="contact-card-value">{AUTHOR_GITHUB_NAME}</span>
          </span>
          <span className="contact-card-action" aria-hidden="true">
            ↗
          </span>
        </a>
        <a
          className="contact-card"
          href={AUTHOR_X}
          target="_blank"
          rel="me noopener noreferrer"
        >
          <span className="contact-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.5 11.24h-6.657l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
            </svg>
          </span>
          <span className="contact-card-copy">
            <span className="contact-card-label">X</span>
            <span className="contact-card-value">{AUTHOR_X_HANDLE}</span>
          </span>
          <span className="contact-card-action" aria-hidden="true">
            ↗
          </span>
        </a>
        <a className="contact-card" href={`mailto:${AUTHOR_EMAIL}`}>
          <span className="contact-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </span>
          <span className="contact-card-copy">
            <span className="contact-card-label">Email</span>
            <span className="contact-card-value">{AUTHOR_EMAIL}</span>
          </span>
          <span className="contact-card-action" aria-hidden="true">
            ↗
          </span>
        </a>
        <button
          className="contact-card"
          type="button"
          onClick={handleCopyWechat}
          data-copied={copyState === "copied" ? "true" : undefined}
          aria-label={
            copyState === "copied"
              ? `公众号 ${AUTHOR_WECHAT} 已复制`
              : `复制公众号名称 ${AUTHOR_WECHAT}`
          }
        >
          <span className="contact-card-icon contact-card-icon-wechat" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.33.33 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" />
            </svg>
          </span>
          <span className="contact-card-copy">
            <span className="contact-card-label">公众号</span>
            <span className="contact-card-value contact-card-value-text">{AUTHOR_WECHAT}</span>
          </span>
          <span className="contact-card-action" aria-hidden="true">
            {wechatAction}
          </span>
        </button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {wechatStatus}
      </span>
    </div>
  );
}
