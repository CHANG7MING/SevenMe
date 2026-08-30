const emptyContent = { photos: [], articles: [] };

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", ...headers },
});

function cors(env) {
  return {
    "access-control-allow-origin": env.SITE_ORIGIN,
    "access-control-allow-headers": "authorization, content-type",
    "access-control-allow-methods": "GET, POST, PATCH, DELETE, OPTIONS",
    vary: "Origin",
  };
}

async function content(env) {
  return (await env.CONTENT.get("content", "json")) ?? structuredClone(emptyContent);
}

async function saveContent(env, value) {
  await env.CONTENT.put("content", JSON.stringify(value));
}

function bearer(request) {
  const value = request.headers.get("authorization") ?? "";
  return value.startsWith("Bearer ") ? value.slice(7) : "";
}

async function session(request, env) {
  const token = bearer(request);
  return token ? env.SESSIONS.get(`session:${token}`, "json") : null;
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

async function githubStart(env) {
  const state = randomToken();
  await env.SESSIONS.put(`oauth:${state}`, "1", { expirationTtl: 600 });
  const params = new URLSearchParams({ client_id: env.GITHUB_CLIENT_ID, redirect_uri: `${env.WORKER_URL}/auth/callback`, state, scope: "read:user" });
  return Response.redirect(`https://github.com/login/oauth/authorize?${params}`, 302);
}

async function githubCallback(url, env) {
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state || !(await env.SESSIONS.get(`oauth:${state}`))) return new Response("OAuth state 无效", { status: 400 });
  await env.SESSIONS.delete(`oauth:${state}`);
  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json", "user-agent": "SevenMe Studio" },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: `${env.WORKER_URL}/auth/callback` }),
  });
  const oauth = await tokenResponse.json();
  if (!oauth.access_token) return new Response("GitHub 登录失败", { status: 401 });
  const userResponse = await fetch("https://api.github.com/user", { headers: { authorization: `Bearer ${oauth.access_token}`, accept: "application/vnd.github+json", "user-agent": "SevenMe Studio" } });
  const user = await userResponse.json();
  if (String(user.login).toLowerCase() !== env.ALLOWED_LOGIN.toLowerCase()) return new Response("此 GitHub 用户没有管理权限", { status: 403 });
  const token = randomToken();
  await env.SESSIONS.put(`session:${token}`, JSON.stringify({ login: user.login, avatarUrl: user.avatar_url }), { expirationTtl: 60 * 60 * 24 * 30 });
  return Response.redirect(`${env.STUDIO_URL}#session=${encodeURIComponent(token)}`, 302);
}

async function uploadPhoto(request, env) {
  const form = await request.formData();
  const file = form.get("photo");
  if (!(file instanceof File) || !file.type.startsWith("image/")) return json({ error: "缺少图片" }, 400);
  if (file.size > 8 * 1024 * 1024) return json({ error: "压缩后的图片不能超过 8 MB" }, 413);
  const id = crypto.randomUUID();
  const key = `photos/${new Date().toISOString().slice(0, 7)}/${id}.webp`;
  await env.MEDIA.put(key, await file.arrayBuffer(), { metadata: { contentType: "image/webp" } });
  const value = await content(env);
  const photo = {
    id,
    title: String(form.get("title") ?? "未命名"),
    description: String(form.get("description") ?? ""),
    date: String(form.get("date") ?? ""),
    location: String(form.get("location") ?? ""),
    latitude: form.get("latitude") ? Number(form.get("latitude")) : null,
    longitude: form.get("longitude") ? Number(form.get("longitude")) : null,
    imageUrl: `${env.WORKER_URL}/media/${key}`,
    visible: true,
    createdAt: new Date().toISOString(),
  };
  value.photos.unshift(photo); await saveContent(env, value); return json(photo, 201);
}

async function createArticle(request, env) {
  const input = await request.json(); const now = new Date().toISOString();
  const article = { id: crypto.randomUUID(), title: String(input.title ?? "未命名"), summary: String(input.summary ?? ""), body: String(input.body ?? ""), date: String(input.date ?? ""), visible: true, createdAt: now, updatedAt: now };
  const value = await content(env); value.articles.unshift(article); await saveContent(env, value); return json(article, 201);
}

async function updateItem(request, env, kind, id) {
  const input = await request.json(); const value = await content(env); const item = value[kind].find((entry) => entry.id === id);
  if (!item) return json({ error: "内容不存在" }, 404);
  const editableFields = kind === "photos"
    ? ["title", "description", "date", "location", "visible"]
    : ["title", "summary", "body", "date", "visible"];
  for (const field of editableFields) {
    if (!(field in input)) continue;
    item[field] = field === "visible" ? Boolean(input[field]) : String(input[field] ?? "");
  }
  item.updatedAt = new Date().toISOString(); await saveContent(env, value); return json(item);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url); const headers = cors(env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    try {
      let response;
      if (url.pathname === "/auth/github") response = await githubStart(env);
      else if (url.pathname === "/auth/callback") response = await githubCallback(url, env);
      else if (url.pathname === "/api/session") { const current = await session(request, env); response = json(current ? { authenticated: true, ...current } : { authenticated: false }); }
      else if (url.pathname === "/api/content") { const value = await content(env); response = json({ photos: value.photos.filter((item) => item.visible), articles: value.articles.filter((item) => item.visible) }); }
      else if (url.pathname.startsWith("/media/") && request.method === "GET") { const object = await env.MEDIA.getWithMetadata(url.pathname.slice(7), { type: "arrayBuffer" }); if (!object.value) response = new Response("Not found", { status: 404 }); else response = new Response(object.value, { headers: { "content-type": object.metadata?.contentType ?? "image/webp", "cache-control": "public, max-age=31536000, immutable" } }); }
      else {
        const current = await session(request, env); if (!current) response = json({ error: "请先登录" }, 401);
        else if (url.pathname === "/api/manage/content") response = json(await content(env));
        else if (url.pathname === "/api/photos" && request.method === "POST") response = await uploadPhoto(request, env);
        else if (url.pathname === "/api/articles" && request.method === "POST") response = await createArticle(request, env);
        else { const match = url.pathname.match(/^\/api\/(photos|articles)\/([^/]+)$/); response = match && request.method === "PATCH" ? await updateItem(request, env, match[1], match[2]) : json({ error: "Not found" }, 404); }
      }
      const next = new Headers(response.headers); Object.entries(headers).forEach(([key, value]) => next.set(key, value)); return new Response(response.body, { status: response.status, headers: next });
    } catch (error) { return json({ error: error instanceof Error ? error.message : "服务器错误" }, 500, headers); }
  },
};
