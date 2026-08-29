# SevenMe Studio Worker

免费 Cloudflare Worker，负责 GitHub 身份验证、摄影/文章内容和 KV 图片。

需要的绑定：`CONTENT`、`SESSIONS`、`MEDIA` 三个 KV Namespace。需要通过加密 Secret 设置 `GITHUB_CLIENT_ID`、`GITHUB_CLIENT_SECRET`；并把部署后的 Worker 地址同时配置为 `WORKER_URL` 变量和网站的 `NEXT_PUBLIC_STUDIO_API`。

GitHub OAuth App 回调地址：`https://<worker-address>/auth/callback`。OAuth App 只请求 `read:user`，只允许用户名 `CHANG7MING`。
