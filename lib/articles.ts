export type Article = {
  slug: string;
  meta: string;
  title: string;
  subtitle: string;
  date: string;
  publishedAt: string;
  updatedAt?: string;
  keywords: string[];
  description: string;
  cover: string;
};

export const articles: Article[] = [
  {
    "slug": "ai-predictions-work-and-income",
    "meta": "AI FUTURES",
    "title": "看完十二位科技人物的 AI 预测，我更关心工作、收入与选择权",
    "subtitle": "从十二个人的访谈、演讲和文章，看 AI 如何改变工作、收入与选择权，以及哪些判断还只是时间问题。",
    "date": "2026 年 12 月",
    "publishedAt": "2026-12-30",
    "updatedAt": "2026-12-31",
    "keywords": [
      "AI 预测",
      "未来工作",
      "AI Agent",
      "Claude Code",
      "收入分配",
      "ILO",
      "Anthropic Economic Index",
      "选择权",
      "教育",
      "AI 税"
    ],
    "description": "按人物梳理黄仁勋、盖茨、奥特曼等十二位科技人物关于 AI、工作、收入与选择权的判断，并提供出处、前提与个人展望。",
    "cover": "/articles/ai-predictions-work-and-income/book-cover.svg"
  },
  {
    slug: "hand-claude-code-bigger-work",
    meta: "CLAUDE CODE",
    title: "如何把更大的任务交给 Claude Code：12 条指南、阅读笔记与普通团队落地",
    subtitle: "Addy Osmani 的 12 条实战建议：先能验证，再敢交付，最后把控制写成系统；以及普通团队按预算落地的现实版本",
    date: "2026 年 12 月",
    publishedAt: "2026-12-29",
    keywords: ["Addy Osmani", "Claude Code", "Claude Code 指南", "Claude Code 笔记", "普通团队", "Agentic Coding", "AI 编程", "验证", "Stop Hook", "Agent Skills", "TLA+", "多智能体", "云端会话"],
    description: "Anthropic 工程师 Addy Osmani 的 12 条 Claude Code 指南与阅读笔记：从验证、任务定义到系统化控制，以及普通团队的低成本落地。",
    cover: "/articles/hand-claude-code-bigger-work/book-cover.svg",
  },
  {
    slug: "all-code-is-slop",
    meta: "POTETO",
    title: "土豆姐的 3000 个 PR：All Code Is Slop，和一套让 AI 代码值得合并的方法",
    subtitle: "从 Grok Bot 的 3000 个 PR 出发，拆解信任倒金字塔、代码库、验证和提示词——一份给普通人与程序员的行动清单",
    date: "2026 年 12 月",
    publishedAt: "2026-12-28",
    keywords: ["土豆姐", "Lauren Tan", "Grok Bot", "AI 编程", "信任倒金字塔", "验证", "Review Proof, Not Code", "提示词", "代码审查"],
    description: "从 Grok Bot 的 3000 个 PR 说起，拆解土豆姐的信任倒金字塔、代码库约束、验证体系与提示词，最后给普通人和程序员各一份可执行的清单。",
    cover: "/articles/all-code-is-slop/book-cover.svg",
  },
  {
    slug: "orca-multi-agent-orchestration",
    meta: "ORCA",
    title: "Orca CEO 梁津晶：硅谷 AI 高手如何调度数百个 AI 为自己工作（万字深度整理）",
    subtitle: "Orca（Agent IDE / ADE）三场分享完整拆解：从 400 到 100 个 Agent 的收敛、Bot + Work Tree 架构、LLM Council 到“人只看首尾”的工作流",
    date: "2026 年 12 月",
    publishedAt: "2026-12-27",
    keywords: [
      "Orca",
      "Orca 梁津晶",
      "梁津晶",
      "Orca CEO",
      "Orca AI",
      "Orca ADE",
      "Agent IDE",
      "多智能体编排",
      "Work Tree",
      "LLM Council",
    ],
    description: "Orca 是什么？Orca CEO 梁津晶（Jinjing）三场直播与访谈万字整理：完整拆解 Orca ADE 架构、Work Tree、LLM Council、长期驻留 Bot、Activity Center 与多智能体编排实践。",
    cover: "/articles/orca-multi-agent-orchestration/book-cover.svg",
  },
  {
    slug: "rethinking-claude-code-best-practices",
    meta: "CLAUDE CODE",
    title: "重新思考 Claude Code 最佳实践：从微操提示词转向环境与护栏",
    subtitle: "Anthropic 新版实践指南解读：精简 CLAUDE.md、Auto Mode、Deny Rules、Stop Hooks 与异步长会话",
    date: "2026 年 12 月",
    publishedAt: "2026-12-26",
    keywords: ["Claude Code", "最佳实践", "CLAUDE.md", "Auto Mode", "Deny Rules", "Stop Hooks", "Sandbox"],
    description: "解读 Anthropic 官方博客《Rethinking Claude Code best practices》：把人工微操换成可运行的环境设置、硬性护栏与自动化检查。",
    cover: "/articles/rethinking-claude-code-best-practices/book-cover.svg",
  },
  {
    slug: "seo-geo-after-cnblogs",
    meta: "SEO / GEO",
    title: "从博客园事件说起：SEO、GEO 与值得被引用的内容",
    subtitle: "从搜索基础到 AI 答案：一次事件、三个 SEO 分支，以及一套能验证的内容建设方法",
    date: "2026 年 12 月",
    publishedAt: "2026-12-22",
    keywords: ["SEO", "GEO", "生成式引擎优化", "Technical SEO", "结构化数据", "llms.txt", "内容建设"],
    description: "从博客园 GEO 事件出发，结合真实项目记录，讲清 SEO 三个分支、GEO 实施步骤与效果验证方法。",
    cover: "/articles/seo-geo-after-cnblogs/book-cover.svg",
  },
  {
    slug: "apple-memoji-3d-avatar",
    meta: "3D AVATAR",
    title: "Apple Memoji 不开放，于是我们自己做了一套 3D 头像",
    subtitle: "从一张正面照到会说话的角色：我们做了什么、怎么做的、为什么这么做",
    date: "2026 年 12 月",
    publishedAt: "2026-12-21",
    keywords: ["3D Avatar", "Memoji", "Seven3DAvatar", "角色绑定", "表情驱动", "AI 3D"],
    description: "从一张正面照到可驱动 3D 角色的完整记录。",
    cover: "/articles/apple-memoji-3d-avatar/book-cover.svg",
  },
  {
    slug: "claude-code-review",
    meta: "CLAUDE CODE",
    title: "当 AI 写了 90% 的代码：Claude Code 团队怎么做 Code Review",
    subtitle: "从 Addy Osmani 的分享说起：七层验证、风险分级、对抗性审查与 REVIEW.md",
    date: "2026 年 11 月",
    publishedAt: "2026-11-15",
    keywords: ["Claude Code", "Code Review", "REVIEW.md", "风险分级", "对抗性审查", "AI 工程化"],
    description: "从 Addy Osmani 分享的 Anthropic 工程博客出发，拆解 Claude Code 团队的多层 Code Review 体系，并对照日常 Claude Code 工作流的落地做法。",
    cover: "/articles/claude-code-review/book-cover.svg",
  },
  {
    slug: "ai-native-implementation",
    meta: "AI Native",
    title: "AI Native 工作流落地：从 AGENTS.md、Skills 到需求目录、设计预览与独立审核",
    subtitle: "一份可以直接照做的实现说明：文件结构、阶段门槛、测试标准、审核契约与多 Agent 边界",
    date: "2026 年 11 月",
    publishedAt: "2026-11-01",
    keywords: ["AI Native", "AGENTS.md", "Skills", "需求目录", "设计预览", "AI 审核", "多 Agent"],
    description: "从规则入口、Skills 到需求目录、设计预览和独立审核：一套可以照着落地并检查的 AI Native 工作流。",
    cover: "/articles/ai-native-implementation/book-cover.svg",
  },
  {
    slug: "interactive-bookshelf",
    meta: "BOOKSHELF",
    title: "把文章做成一本书：这个交互书架是怎么做的",
    subtitle: "从 CSS 3D 书脊、平滑切换到圆形展开：一个可以浏览、阅读和返回的文章书架",
    date: "2026 年 9 月",
    publishedAt: "2026-09-01",
    keywords: ["交互书架", "CSS 3D", "个人博客", "clip-path", "History API", "Next.js", "前端交互"],
    description: "拆解本站文章书架的实际实现：CSS 3D 封面与书脊、逐帧平滑切换、精选与全部视图、圆形阅读转场，以及文章路由与浏览状态同步。",
    cover: "/articles/interactive-bookshelf/book-cover.svg",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
