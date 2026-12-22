export type Article = {
  slug: string;
  meta: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  cover: string;
};

export const articles: Article[] = [
  {
    slug: "apple-memoji-3d-avatar",
    meta: "3D AVATAR",
    title: "Apple Memoji 不开放，于是我们自己做了一套 3D 头像",
    subtitle: "从一张正面照到会说话的角色：我们做了什么、怎么做的、为什么这么做",
    date: "2026 年 12 月",
    description: "从一张正面照到可驱动 3D 角色的完整记录。",
    cover: "/articles/apple-memoji-3d-avatar/avatar_19_hy3d_final.png",
  },
  {
    slug: "ai-native-implementation",
    meta: "AI NATIVE",
    title: "AI Native 工作流落地：从 AGENTS.md、Skills 到需求目录、设计预览与独立审核",
    subtitle: "一份可以直接照做的实现说明：文件结构、阶段门槛、测试标准、审核契约与多 Agent 边界",
    date: "2026 年 12 月",
    description: "从规则入口、Skills 到需求目录、设计预览和独立审核：一套可以照着落地并检查的 AI Native 工作流。",
    cover: "/articles/ai-native-implementation/book-cover.png",
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
