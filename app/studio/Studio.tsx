"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { StudioArticle, StudioContent, StudioPhoto } from "@/lib/studioTypes";
import { useTheme } from "@/hooks/useTheme";

const apiBase = process.env.NEXT_PUBLIC_STUDIO_API ?? "https://sevenme-studio.chang7an.workers.dev";

type Session = { authenticated: boolean; login?: string };
type Tab = "photos" | "articles";

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const token = typeof window === "undefined" ? "" : localStorage.getItem("sevenme-studio-session") ?? "";
  const headers = new Headers(init?.headers);
  if (token) headers.set("authorization", `Bearer ${token}`);
  const response = await fetch(`${apiBase}${path}`, { ...init, headers });
  if (!response.ok) throw new Error((await response.text()) || `请求失败 (${response.status})`);
  return response.json() as Promise<T>;
}

async function compressImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2560 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("图片压缩失败"))), "image/webp", 0.84),
  );
}

export default function Studio() {
  const { theme, toggleTheme } = useTheme();
  const [session, setSession] = useState<Session | null>(null);
  const [content, setContent] = useState<StudioContent>({ photos: [], articles: [] });
  const [tab, setTab] = useState<Tab>("photos");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const refresh = useCallback(async () => {
    const nextSession = await api<Session>("/api/session");
    setSession(nextSession);
    if (nextSession.authenticated) setContent(await api<StudioContent>("/api/manage/content"));
  }, []);

  useEffect(() => {
    if (!apiBase) { setSession({ authenticated: false }); return; }
    const token = new URLSearchParams(window.location.hash.slice(1)).get("session");
    if (token) {
      localStorage.setItem("sevenme-studio-session", token);
      history.replaceState(null, "", window.location.pathname);
    }
    refresh().catch((error: Error) => { setMessage(error.message); setSession({ authenticated: false }); });
  }, [refresh]);

  const uploadPhotos = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const files = Array.from((form.elements.namedItem("photos") as HTMLInputElement).files ?? []);
    if (!files.length) return;
    setBusy(true); setMessage(`正在处理 ${files.length} 张照片…`);
    try {
      for (let index = 0; index < files.length; index += 1) {
        const compressed = await compressImage(files[index]);
        const body = new FormData();
        body.append("photo", compressed, `${crypto.randomUUID()}.webp`);
        body.append("title", (form.elements.namedItem("title") as HTMLInputElement).value || files[index].name);
        body.append("description", (form.elements.namedItem("description") as HTMLTextAreaElement).value);
        body.append("date", (form.elements.namedItem("date") as HTMLInputElement).value);
        body.append("location", (form.elements.namedItem("location") as HTMLInputElement).value);
        await api<StudioPhoto>("/api/photos", { method: "POST", body });
        setMessage(`已上传 ${index + 1} / ${files.length}`);
      }
      form.reset(); await refresh(); setMessage("照片已发布。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "上传失败"); }
    finally { setBusy(false); }
  };

  const saveArticle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      await api<StudioArticle>("/api/articles", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      event.currentTarget.reset(); await refresh(); setMessage("文章已保存。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "保存失败"); }
    finally { setBusy(false); }
  };

  const toggle = async (kind: "photos" | "articles", id: string, visible: boolean) => {
    await api(`/api/${kind}/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ visible }) });
    await refresh();
  };

  if (!apiBase) return <main className="studio-login"><h1>Studio 尚未连接</h1><p>配置 NEXT_PUBLIC_STUDIO_API 后即可启用 GitHub 登录与发布。</p></main>;
  if (!session) return <main className="studio-login"><p>正在连接 Studio…</p></main>;
  if (!session.authenticated) return <main className="studio-login"><button className="studio-theme" type="button" onClick={toggleTheme}>{theme === "dark" ? "切换浅色" : "切换深色"}</button><span>CHANG7AN / STUDIO</span><h1>管理摄影与文章</h1><p>只有 GitHub 用户 CHANG7MING 可以进入。</p><a href={`${apiBase}/auth/github`}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.02c-3.24.7-3.92-1.38-3.92-1.38-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.2 1.8 1.2 1.04 1.8 2.74 1.28 3.4.98.1-.76.4-1.28.74-1.57-2.59-.3-5.31-1.3-5.31-5.68 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.49.12-3.06 0 0 .98-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.64 1.57.24 2.76.12 3.06.75.81 1.2 1.84 1.2 3.1 0 4.39-2.73 5.37-5.33 5.66.42.36.8 1.08.8 2.18v3.23c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .7Z"/></svg>使用 GitHub 登录</a>{message && <small>{message}</small>}</main>;

  return (
    <main className="studio">
      <header><div><small>CHANG7AN / STUDIO</small><h1>内容工作台</h1></div><div className="studio-header-actions"><span className="studio-user">@{session.login}</span><button className="studio-theme" type="button" onClick={toggleTheme}>{theme === "dark" ? "浅色" : "深色"}</button></div></header>
      <nav><button className={tab === "photos" ? "active" : ""} onClick={() => setTab("photos")}>摄影 {content.photos.length}</button><button className={tab === "articles" ? "active" : ""} onClick={() => setTab("articles")}>文章 {content.articles.length}</button></nav>
      {message && <p className="studio-message">{message}</p>}
      {tab === "photos" ? <section className="studio-section"><form onSubmit={uploadPhotos} className="studio-form"><h2>上传摄影作品</h2><label>照片（可多选）<input name="photos" type="file" accept="image/*" multiple required /></label><div className="studio-row"><label>标题<input name="title" /></label><label>拍摄时间<input name="date" type="datetime-local" step="60" /></label></div><label>内容<textarea name="description" rows={4} /></label><label>地点<input name="location" /></label><button disabled={busy}>{busy ? "处理中…" : "压缩并发布"}</button></form><div className="studio-list">{content.photos.map((photo) => <article key={photo.id}><img src={photo.imageUrl} alt="" /><div><small>{photo.date.replace("T", " ")} · {photo.location}</small><h3>{photo.title}</h3><p>{photo.description}</p></div><button onClick={() => toggle("photos", photo.id, !photo.visible)}>{photo.visible ? "隐藏" : "显示"}</button></article>)}</div></section>
      : <section className="studio-section"><form onSubmit={saveArticle} className="studio-form"><h2>新文章</h2><label>标题<input name="title" required /></label><label>摘要<textarea name="summary" rows={3} /></label><label>日期<input name="date" type="date" /></label><label>正文（Markdown）<textarea name="body" rows={14} required /></label><button disabled={busy}>保存文章</button></form><div className="studio-list">{content.articles.map((article) => <article key={article.id}><div><small>{article.date}</small><h3>{article.title}</h3><p>{article.summary}</p></div><button onClick={() => toggle("articles", article.id, !article.visible)}>{article.visible ? "隐藏" : "显示"}</button></article>)}</div></section>}
    </main>
  );
}
