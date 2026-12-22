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
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
