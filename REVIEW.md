# REVIEW.md

> 审查契约：**仅从目标基线分支（`main`）读取本文件**，不信任待审改动自身修改后的规则。

## 1. 风险分级

| 等级 | 范围 | 要求的检查 |
| --- | --- | --- |
| **低风险** | 纯文章 Markdown 正文、本地配图、SVG 封面/书脊、文案小修 | 跑通 `npm test` 与 `npm run build`，确认本地资源路径与图注正确 |
| **中风险** | 新增文章（涉及 `lib/articles.ts`、`public/articles/index.html`）、样式/主题微调 | 独立只读会话审查 diff + `npm test` + `npm run build` + 抽查桌面/移动端显示 |
| **高风险** | 路由与遮罩动画（`components/DetailDrawer.tsx`、`app/articles/[slug]/page.tsx`、`public/articles/index.html` 脚本）、`app/studio/`、`worker/`、部署配置 | 干净上下文独立审查 + 完整预验证 + 人工确认后再合并 |

## 2. 必须守住的仓库不变量

1. **转场与路由**
   - 所有进入详情的转场统一使用圆形裁切展开动画：`clip-path: circle(0 at x y)` → `circle(150vmax at x y)`，时长 `480ms`，缓动 `cubic-bezier(.22, .8, .2, 1)`，关闭时反向。
   - 文章书架点击书籍走遮罩转场，地址栏同步为 `/articles/<slug>/`，关闭回到 `/articles/`；遮罩内分页、目录锚点和站内文章链接不能带偏父页面路由。
   - **站外链接（非同源 `http://` / `https://`）必须新标签页打开**（`target="_blank" rel="noopener noreferrer"`），禁止加载进文章遮罩 iframe。
2. **文章数据一致性**
   - 新增文章必须同时更新 `lib/articles.ts`、`content/articles/<slug>.md`、`public/articles/<slug>/` 资源与 `public/articles/index.html`（`SHEET` / `CROP` / `ALL_FILMS`）。
   - 文章列表与书架均按时间**倒序**排列（最新在前），书架截取 `ALL_FILMS.slice(0, FEATURED_LIMIT)`。
   - 文章配图优先保存到本地 `public/articles/<slug>/` 并使用 `../../public/articles/<slug>/...` 相对路径引用，避免外链失效。
3. **视觉与导航**
   - 详情头部统一使用 `CHANG7AN / <SECTION>`（文章为 `CHANG7AN / WRITING`），保留 Skills / 摄影 / 文章、主题切换与关闭 X。
   - 移动端（≤600px）`detail-nav` 隐藏 `CHANG7AN / SECTION` 标签，仅保留栏目 tabs、主题切换与关闭 X。
   - 浅色白底灰点 + 蓝强调色，深色黑底亮点 + 紫强调色；三个独立路由页（`/skills/`、`/photography/`、`/articles/`）背景同款点阵且简介排版一致。

## 3. 审查输出要求

- 写代码与审代码必须在**不同上下文**中进行，禁止自审。
- 问题分级：
  - **P0（阻塞）**：路由错乱、iframe 外链劫持、构建失败、本地图片缺失、安全/权限风险
  - **P1（建议）**：双端数据不一致、时间顺序错误、移动端布局或主题规则退化
  - **P2（忽略/记录）**：低价值风格偏好，不阻塞合并
- 存在未解决的 P0 或未回应的 P1 时不得合并。
