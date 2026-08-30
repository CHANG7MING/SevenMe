"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { StudioArticle, StudioContent, StudioPhoto } from "@/lib/studioTypes";
import { useTheme } from "@/hooks/useTheme";
import { readPhotoMetadata } from "@/lib/photoMetadata";
import ArticleEditor from "@/components/ArticleEditor";

const apiBase = process.env.NEXT_PUBLIC_STUDIO_API ?? "https://sevenme-studio.chang7an.workers.dev";

type Session = { authenticated: boolean; login?: string };
type Tab = "photos" | "articles";
type PhotoDraft = { id: string; file: File; preview: string; title: string; description: string; date: string; location: string };
type PhotoEditDraft = Pick<StudioPhoto, "id" | "title" | "description" | "date" | "location">;
type ArticleEditDraft = { id: string; date: string; content: string };
type PublishProgress = { index: number; total: number; percent: number; stage: "preparing" | "uploading" };

let geocodeQueue: Promise<void> = Promise.resolve();
let lastGeocodeAt = 0;
let compressionQueue: Promise<void> = Promise.resolve();

function articleEditorDocument(title = "", body = "") {
  const safeTitle = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  return `<h1>${safeTitle}</h1>${body || "<p></p>"}`;
}

const chinaRegions: Record<string, string> = {
  AH: "安徽省", BJ: "北京市", CQ: "重庆市", FJ: "福建省", GS: "甘肃省", GD: "广东省", GX: "广西壮族自治区",
  GZ: "贵州省", HA: "河南省", HB: "湖北省", HE: "河北省", HI: "海南省", HK: "香港特别行政区", HL: "黑龙江省",
  HN: "湖南省", JL: "吉林省", JS: "江苏省", JX: "江西省", LN: "辽宁省", MO: "澳门特别行政区", NM: "内蒙古自治区",
  NX: "宁夏回族自治区", QH: "青海省", SC: "四川省", SD: "山东省", SH: "上海市", SN: "陕西省", SX: "山西省",
  TJ: "天津市", TW: "台湾省", XJ: "新疆维吾尔自治区", XZ: "西藏自治区", YN: "云南省", ZJ: "浙江省",
};

function chinaRegionFromIso(address: Record<string, string>) {
  const iso = address["ISO3166-2-lvl4"] || address["ISO3166-2-lvl3"] || "";
  return chinaRegions[iso.replace(/^CN-/, "")] || "";
}

function formatAddress(address: Record<string, string>) {
  const isChina = address.country_code?.toLowerCase() === "cn" || address.country === "中国";
  const region = address.state || address.province || address.region || (isChina ? chinaRegionFromIso(address) : "");
  const isMunicipality = ["北京市", "上海市", "天津市", "重庆市"].includes(region);
  const city = isMunicipality
    ? ""
    : address.city || address.municipality || address.prefecture || address.state_district || address.town;
  const district = address.city_district || address.district || address.borough || address.county || address.suburb;
  const parts = [
    address.country,
    region,
    city,
    district,
    address.village,
    address.neighbourhood,
    address.road || address.pedestrian || address.residential,
    address.house_number,
  ].filter((value, index, values): value is string => Boolean(value) && values.indexOf(value) === index);
  return parts.join(" · ");
}

function reverseGeocode(coordinates: string) {
  const [latitude, longitude] = coordinates.split(",").map((value) => value.trim());
  if (!latitude || !longitude) return Promise.resolve("");
  let result = coordinates;
  const lookup = geocodeQueue.then(async () => {
    const delay = Math.max(0, 1100 - (Date.now() - lastGeocodeAt));
    if (delay) await new Promise((resolve) => window.setTimeout(resolve, delay));
    lastGeocodeAt = Date.now();
    const params = new URLSearchParams({ lat: latitude, lon: longitude, format: "jsonv2", zoom: "18", addressdetails: "1", "accept-language": "zh-CN" });
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`);
    if (!response.ok) return;
    const value = await response.json() as { address?: Record<string, string> };
    const formatted = value.address ? formatAddress(value.address) : "";
    if (formatted) result = formatted;
  });
  geocodeQueue = lookup.catch(() => undefined);
  return lookup.then(() => result).catch(() => coordinates);
}

function StudioThemeToggle({ theme, onClick }: { theme: "light" | "dark"; onClick: () => void }) {
  return (
    <button
      className="theme-toggle studio-theme-toggle"
      type="button"
      aria-pressed={theme === "dark"}
      aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
      title={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
      onClick={onClick}
    >
      <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4.2" fill="currentColor" />
        <path d="M12 2.2v2.1M12 19.7v2.1M4.2 4.2l1.5 1.5M18.3 18.3l1.5 1.5M2.2 12h2.1M19.7 12h2.1M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      </svg>
      <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M19.2 15.8A7.8 7.8 0 0 1 8.2 4.8 8.4 8.4 0 1 0 19.2 15.8Z" fill="currentColor" />
        <circle cx="17.2" cy="6.2" r="1" fill="currentColor" opacity=".72" />
      </svg>
    </button>
  );
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const token = typeof window === "undefined" ? "" : localStorage.getItem("sevenme-studio-session") ?? "";
  const headers = new Headers(init?.headers);
  if (token) headers.set("authorization", `Bearer ${token}`);
  const response = await fetch(`${apiBase}${path}`, { ...init, headers });
  if (!response.ok) throw new Error((await response.text()) || `请求失败 (${response.status})`);
  return response.json() as Promise<T>;
}

function uploadPhoto(body: FormData, onProgress: (percent: number) => void): Promise<StudioPhoto> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", `${apiBase}/api/photos`);
    const token = localStorage.getItem("sevenme-studio-session") ?? "";
    if (token) request.setRequestHeader("authorization", `Bearer ${token}`);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onerror = () => reject(new Error("网络连接中断，请重试"));
    request.onload = () => {
      if (request.status >= 200 && request.status < 300) {
        resolve(JSON.parse(request.responseText) as StudioPhoto);
        return;
      }
      try {
        const value = JSON.parse(request.responseText) as { error?: string };
        reject(new Error(value.error || `上传失败 (${request.status})`));
      } catch {
        reject(new Error(request.responseText || `上传失败 (${request.status})`));
      }
    };
    request.send(body);
  });
}

async function compressImage(file: File): Promise<Blob> {
  let source: CanvasImageSource;
  let width: number;
  let height: number;
  let cleanup: () => void = () => {};
  try {
    const bitmap = await createImageBitmap(file);
    source = bitmap;
    width = bitmap.width;
    height = bitmap.height;
    cleanup = () => bitmap.close();
  } catch {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.src = objectUrl;
    await image.decode();
    source = image;
    width = image.naturalWidth;
    height = image.naturalHeight;
    cleanup = () => URL.revokeObjectURL(objectUrl);
  }
  const scale = Math.min(1, 1920 / Math.max(width, height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width * scale));
  canvas.height = Math.max(1, Math.round(height * scale));
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  cleanup();
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("图片压缩失败"))), "image/webp", 0.76),
  );
}

export default function Studio() {
  const { theme, toggleTheme } = useTheme();
  const [session, setSession] = useState<Session | null>(null);
  const [content, setContent] = useState<StudioContent>({ photos: [], articles: [] });
  const [tab, setTab] = useState<Tab>("photos");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [drafts, setDrafts] = useState<PhotoDraft[]>([]);
  const [preparedIds, setPreparedIds] = useState<Set<string>>(() => new Set());
  const [publishProgress, setPublishProgress] = useState<PublishProgress | null>(null);
  const [photoEdit, setPhotoEdit] = useState<PhotoEditDraft | null>(null);
  const [articleEdit, setArticleEdit] = useState<ArticleEditDraft | null>(null);
  const [articleEditorKey, setArticleEditorKey] = useState(0);
  const compressionJobs = useRef(new Map<string, Promise<Blob>>());
  const articleDraftRef = useRef({ title: "", body: "", plainText: "" });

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
    if (!drafts.length) return;
    setPublishProgress({ index: 1, total: drafts.length, percent: 0, stage: "preparing" });
    setBusy(true); setMessage(`正在处理 ${drafts.length} 张照片…`);
    try {
      for (let index = 0; index < drafts.length; index += 1) {
        const draft = drafts[index];
        setPublishProgress({ index: index + 1, total: drafts.length, percent: 0, stage: "preparing" });
        const compressed = await (compressionJobs.current.get(draft.id) ?? compressImage(draft.file));
        const body = new FormData();
        body.append("photo", compressed, `${crypto.randomUUID()}.webp`);
        body.append("title", draft.title || draft.file.name.replace(/\.[^.]+$/, ""));
        body.append("description", draft.description);
        body.append("date", draft.date);
        body.append("location", draft.location);
        setPublishProgress({ index: index + 1, total: drafts.length, percent: 0, stage: "uploading" });
        await uploadPhoto(body, (percent) => setPublishProgress({ index: index + 1, total: drafts.length, percent, stage: "uploading" }));
        compressionJobs.current.delete(draft.id);
        setPublishProgress({ index: index + 1, total: drafts.length, percent: 100, stage: "uploading" });
        setMessage(`已上传 ${index + 1} / ${drafts.length}`);
      }
      drafts.forEach((draft) => URL.revokeObjectURL(draft.preview));
      setDrafts([]); setPreparedIds(new Set()); form.reset(); await refresh(); setMessage("照片已发布。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "上传失败"); }
    finally { setBusy(false); setPublishProgress(null); }
  };

  const selectPhotos = async (files: FileList | null) => {
    if (!files?.length) return;
    const nextDrafts = Array.from(files).map((file) => ({
        id: crypto.randomUUID(), file, preview: URL.createObjectURL(file),
        title: file.name.replace(/\.[^.]+$/, ""), description: "", date: "", location: "",
      }));
    setDrafts((current) => [...current, ...nextDrafts]);
    for (const draft of nextDrafts) {
      const job = compressionQueue.then(() => compressImage(draft.file));
      compressionQueue = job.then(() => undefined, () => undefined);
      compressionJobs.current.set(draft.id, job);
      void job.then(() => setPreparedIds((current) => new Set(current).add(draft.id))).catch(() => undefined);
    }
    await Promise.all(nextDrafts.map(async (draft) => {
      const metadata = await readPhotoMetadata(draft.file);
      const location = metadata.location ? await reverseGeocode(metadata.location) : "";
      setDrafts((current) => current.map((item) => item.id === draft.id ? { ...item, date: metadata.date, location } : item));
    }));
  };

  const updateDraft = (id: string, field: keyof Pick<PhotoDraft, "title" | "description" | "date" | "location">, value: string) => {
    setDrafts((current) => current.map((draft) => draft.id === id ? { ...draft, [field]: value } : draft));
  };

  const updateDraftDate = (id: string, value: string) => {
    setDrafts((current) => current.map((draft) => {
      if (draft.id !== id) return draft;
      const currentTime = draft.date.split("T")[1] ?? "";
      return { ...draft, date: value ? `${value}${currentTime ? `T${currentTime}` : ""}` : "" };
    }));
  };

  const updateDraftTime = (id: string, value: string) => {
    setDrafts((current) => current.map((draft) => {
      if (draft.id !== id) return draft;
      const currentDate = draft.date.split("T")[0] ?? "";
      return { ...draft, date: currentDate ? `${currentDate}${value ? `T${value}` : ""}` : "" };
    }));
  };

  const removeDraft = (id: string) => {
    compressionJobs.current.delete(id);
    setPreparedIds((prepared) => {
      const next = new Set(prepared);
      next.delete(id);
      return next;
    });
    setDrafts((current) => {
      const removed = current.find((draft) => draft.id === id);
      if (removed) URL.revokeObjectURL(removed.preview);
      return current.filter((draft) => draft.id !== id);
    });
  };

  const saveArticle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true);
    try {
      const article = articleDraftRef.current;
      if (!article.title.trim() || !article.plainText.trim()) throw new Error("请填写标题和正文");
      const date = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai" }).format(new Date());
      await api<StudioArticle>("/api/articles", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: article.title.trim(), body: article.body, summary: article.plainText.trim().slice(0, 120), date }) });
      articleDraftRef.current = { title: "", body: "", plainText: "" }; setArticleEditorKey((value) => value + 1); await refresh(); setMessage("文章已发布。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "保存失败"); }
    finally { setBusy(false); }
  };

  const toggle = async (kind: "photos" | "articles", id: string, visible: boolean) => {
    await api(`/api/${kind}/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ visible }) });
    await refresh();
  };

  const savePhotoEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!photoEdit) return;
    setBusy(true);
    try {
      await api(`/api/photos/${photoEdit.id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(photoEdit) });
      setPhotoEdit(null); await refresh(); setMessage("照片信息已更新。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "保存失败"); }
    finally { setBusy(false); }
  };

  const saveArticleEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!articleEdit) return;
    setBusy(true);
    try {
      const article = articleDraftRef.current;
      if (!article.title.trim() || !article.plainText.trim()) throw new Error("请填写标题和正文");
      await api(`/api/articles/${articleEdit.id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: article.title.trim(), body: article.body, summary: article.plainText.trim().slice(0, 120), date: articleEdit.date }) });
      setArticleEdit(null); await refresh(); setMessage("文章已更新。");
    } catch (error) { setMessage(error instanceof Error ? error.message : "保存失败"); }
    finally { setBusy(false); }
  };

  if (!apiBase) return <main className="studio-login"><h1>Studio 尚未连接</h1><p>配置 NEXT_PUBLIC_STUDIO_API 后即可启用 GitHub 登录与发布。</p></main>;
  if (!session) return <main className="studio-login"><p>正在连接 Studio…</p></main>;
  if (!session.authenticated) return <main className="studio-login"><StudioThemeToggle theme={theme} onClick={toggleTheme} /><span>CHANG7AN / STUDIO</span><h1>管理摄影与文章</h1><p>只有 GitHub 用户 CHANG7MING 可以进入。</p><a href={`${apiBase}/auth/github`}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.02c-3.24.7-3.92-1.38-3.92-1.38-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.2 1.8 1.2 1.04 1.8 2.74 1.28 3.4.98.1-.76.4-1.28.74-1.57-2.59-.3-5.31-1.3-5.31-5.68 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.49.12-3.06 0 0 .98-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.64 1.57.24 2.76.12 3.06.75.81 1.2 1.84 1.2 3.1 0 4.39-2.73 5.37-5.33 5.66.42.36.8 1.08.8 2.18v3.23c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .7Z"/></svg>使用 GitHub 登录</a>{message && <small>{message}</small>}</main>;

  return (
    <main className={`studio ${tab === "articles" ? "studio-articles-mode" : ""}`}>
      <header><div><small>CHANG7AN / STUDIO</small><h1 style={{ fontSize: 36 }}>内容工作台</h1></div><div className="studio-header-actions"><span className="studio-user">@{session.login}</span><StudioThemeToggle theme={theme} onClick={toggleTheme} /></div></header>
      <nav><button className={tab === "photos" ? "active" : ""} onClick={() => setTab("photos")}>摄影 {content.photos.length}</button><button className={tab === "articles" ? "active" : ""} onClick={() => setTab("articles")}>文章 {content.articles.length}</button></nav>
      {message && <p className="studio-message">{message}</p>}
      {tab === "photos" ? <section className="studio-section"><form onSubmit={uploadPhotos} className="studio-form studio-photo-form"><h2>上传摄影作品</h2><label className="studio-file-picker">选择照片（可多选）<input name="photos" type="file" accept="image/*" multiple onChange={(event) => { void selectPhotos(event.target.files); event.target.value = ""; }} /></label>{drafts.length > 0 && <><h3 className="studio-preview-title">发布前预览 · {drafts.length} 张</h3><div className="studio-drafts">{drafts.map((draft, index) => <article key={draft.id}><div className="studio-draft-preview"><img src={draft.preview} alt={`待发布照片 ${index + 1}`} /><button type="button" onClick={() => removeDraft(draft.id)}>移除</button></div><div className="studio-draft-fields"><label className="studio-title-field">标题<input value={draft.title} placeholder="请输入照片标题" onChange={(event) => updateDraft(draft.id, "title", event.target.value)} /></label><label>拍摄日期<input type="date" value={draft.date.split("T")[0] ?? ""} onChange={(event) => updateDraftDate(draft.id, event.target.value)} /></label><label>具体时间<span className="studio-time-input"><input type="time" step="60" value={draft.date.split("T")[1] ?? ""} onChange={(event) => updateDraftTime(draft.id, event.target.value)} /><button type="button" disabled={!draft.date.includes("T")} onClick={() => updateDraftTime(draft.id, "")}>清除</button></span></label><label>内容<textarea rows={3} value={draft.description} onChange={(event) => updateDraft(draft.id, "description", event.target.value)} /></label><label>地点（© OpenStreetMap）<input value={draft.location} placeholder="照片有定位信息时自动回填" onChange={(event) => updateDraft(draft.id, "location", event.target.value)} /></label></div></article>)}</div></>}<div className="studio-publish-controls"><button type="submit" disabled={busy || drafts.length === 0}>{busy ? "正在压缩并发布…" : drafts.length ? `压缩并发布 ${drafts.length} 张` : "请先选择照片"}</button>{drafts.length > 0 && <div className="studio-publish-progress" aria-live="polite"><div><span>{publishProgress ? publishProgress.stage === "preparing" ? `正在准备第 ${publishProgress.index} / ${publishProgress.total} 张` : `正在上传第 ${publishProgress.index} / ${publishProgress.total} 张` : `已准备 ${drafts.filter((draft) => preparedIds.has(draft.id)).length} / ${drafts.length} 张`}</span><strong>{publishProgress?.stage === "uploading" ? `${publishProgress.percent}%` : ""}</strong></div><progress max="100" value={publishProgress?.stage === "uploading" ? publishProgress.percent : drafts.length ? drafts.filter((draft) => preparedIds.has(draft.id)).length / drafts.length * 100 : 0} /></div>}</div></form><div className="studio-list">{content.photos.map((photo) => photoEdit?.id === photo.id ? <form className="studio-form studio-edit-form" key={photo.id} onSubmit={savePhotoEdit}><h2>编辑照片</h2><label>标题<input required value={photoEdit.title} onChange={(event) => setPhotoEdit({ ...photoEdit, title: event.target.value })} /></label><label>显示时间<input type="datetime-local" value={photoEdit.date} onChange={(event) => setPhotoEdit({ ...photoEdit, date: event.target.value })} /></label><label>内容<textarea rows={4} value={photoEdit.description} onChange={(event) => setPhotoEdit({ ...photoEdit, description: event.target.value })} /></label><label>完整地点<input value={photoEdit.location} onChange={(event) => setPhotoEdit({ ...photoEdit, location: event.target.value })} /></label><div className="studio-edit-actions"><button type="submit" disabled={busy}>保存</button><button type="button" onClick={() => setPhotoEdit(null)}>取消</button></div></form> : <article key={photo.id}><img src={photo.imageUrl} alt="" /><div><small>{photo.date.replace("T", " ")} · {photo.location}</small><h3>{photo.title}</h3><p>{photo.description}</p></div><div className="studio-list-actions"><button onClick={() => setPhotoEdit({ id: photo.id, title: photo.title, description: photo.description, date: photo.date, location: photo.location })}>编辑</button><button onClick={() => toggle("photos", photo.id, !photo.visible)}>{photo.visible ? "隐藏" : "显示"}</button></div></article>)}</div></section>
      : <section className="studio-article-workspace"><aside className="studio-document-list"><header><strong>文档</strong><button type="button" onClick={() => { articleDraftRef.current = { title: "", body: "", plainText: "" }; setArticleEdit(null); setArticleEditorKey((value) => value + 1); }}>＋ 新建</button></header>{content.articles.length ? content.articles.map((article) => <article className={articleEdit?.id === article.id ? "is-active" : ""} key={article.id}><button type="button" onClick={() => { articleDraftRef.current = { title: article.title, body: article.body, plainText: article.summary }; setArticleEdit({ id: article.id, date: article.date, content: articleEditorDocument(article.title, article.body) }); }}><small>{article.date || "未设置日期"}</small><strong>{article.title}</strong><span>{article.summary || "暂无摘要"}</span></button><button type="button" onClick={() => toggle("articles", article.id, !article.visible)}>{article.visible ? "隐藏" : "显示"}</button></article>) : <p>暂无文档</p>}</aside><form onSubmit={articleEdit ? saveArticleEdit : saveArticle} className="studio-document-main"><header><div><small>{articleEdit ? "编辑文章" : "新建文章"}</small><strong>{articleEdit ? "修改后重新发布" : "内容会在发布后展示"}</strong></div><div>{articleEdit && <button type="button" onClick={() => { articleDraftRef.current = { title: "", body: "", plainText: "" }; setArticleEdit(null); setArticleEditorKey((value) => value + 1); }}>取消编辑</button>}<button type="submit" disabled={busy}>{busy ? "正在保存…" : articleEdit ? "更新" : "发布"}</button></div></header><ArticleEditor key={articleEdit?.id ?? articleEditorKey} content={articleEdit?.content ?? articleEditorDocument()} onContentChange={(title, body, plainText) => { articleDraftRef.current = { title, body, plainText }; }} /></form></section>}
    </main>
  );
}
