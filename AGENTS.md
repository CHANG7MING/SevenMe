# AGENTS.md

- 所有进入详情的转场统一使用圆形裁切展开动画：以被点击元素中心为圆心，`clip-path: circle(0 at x y)` → `circle(150vmax at x y)`，时长 480ms，缓动 `cubic-bezier(.22, .8, .2, 1)`；关闭时反向。文章书架里的书点击进入文章详情也必须走同一个遮罩转场，不要直接跳页，也不要在封面上叠播放三角。
- 文章书架打开文章遮罩时，地址栏同步为对应文章路由 `/articles/<slug>/`；关闭遮罩（X、Esc 或浏览器后退）回到 `/articles/`。遮罩内分页、文内目录锚点和站内文章链接也不能把父页面路由带偏。
- 详情头部统一使用 `CHANG7AN / <SECTION>` 形式的 detail-nav；文章为 `CHANG7AN / WRITING`，保留 Skills / 摄影 / 文章、主题切换和关闭 X。
- 主题与背景沿用站点规则：浅色白底灰点、深色黑底亮点；浅色强调蓝、深色强调紫。
- 移动端（≤600px）的 detail-nav 隐藏 `CHANG7AN / SECTION` 标签，只保留栏目 tabs、主题切换和关闭 X；文章书架不例外。
- 详情/书架头部的栏目行为：Skills、摄影进入各自详情，文章进入书架；书架条目数量不设 12 本上限，新增文章时按书籍数据数组扩容。
- Skills、摄影、文章已拆为独立路由（`/skills/`、`/photography/`、`/articles/`）；顶部栏目跨路由跳转，不要再通过 `?detail=` 打开遮罩。三个路由页背景都使用站点同款点阵。
- Skills、摄影、文章三处的 section 简介使用同一套排版和上下留白：eyebrow 使用主题 accent 色、标题字号/字重、二行 copy 的最小高度与内容起点保持一致，不要单独放大 hero 或缩小 intro。
