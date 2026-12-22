import { articles } from "@/lib/articles";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type ChapterKey = "skills" | "photography" | "articles";

export type Chapter = {
  key: ChapterKey;
  label: string;
  eyebrow: string;
  detailEyebrow: string;
  heading: string;
  description: string;
  note: string;
  items: string[];
  detailIntro: string;
  details: Array<[string, string, string, string?, string?]>;
};

export const chapters: Chapter[] = [
  {
    key: "skills",
    label: "Skills",
    eyebrow: "SELECTED SKILLS",
    detailEyebrow: "SELECTED SKILLS",
    heading: "把方法变成可复用工具。",
    description: "每个 Skill 都是一件作品，也是我对设计、工程与协作的回答。",
    note: "从意图到执行，把经验整理成可以继续生长的能力。",
    items: ["Write · SevenWriter", "Design · SevenDesign", "Visualize · SevenVisual", "Process · SevenCompress", "Avatar · Seven3DAvatar"],
    detailIntro: "把设计、媒体处理、视觉表达、中文写作与 3D 头像的方法整理成公开、可安装、可持续迭代的 Agent Skills。",
    details: [
      ["WRITE", "SevenWriter", "从内容契约、场景写作到独立复审，完成中文写作、改写、诊断与质量控制。", "https://github.com/CHANG7MING/SevenWriter", "/SevenMe/skill-art/seven-writer.png"],
      ["DESIGN", "SevenDesign", "覆盖设计原则、页面预设、组件选型、动效规则，以及代码与视觉复审的产品设计 Skill。", "https://github.com/CHANG7MING/SevenDesign", "/SevenMe/skill-art/seven-design.png"],
      ["VISUALIZE", "SevenVisual", "用锁定角色、漫画墨线与空间规则生成风格一致、关系正确的解释性视觉。", "https://github.com/CHANG7MING/SevenVisual", "/SevenMe/skill-art/seven-visual.png"],
      ["PROCESS", "SevenCompress", "检查媒体参数并在质量、格式和目标体积之间取舍，压缩后继续验证实际结果。", "https://github.com/CHANG7MING/SevenCompress", "/SevenMe/skill-art/seven-compress.png"],
      ["AVATAR", "Seven3DAvatar", "把一张正面参考图变成可旋转、能眨眼、能张嘴的 3D 悬浮头像，含绑定、表情与六角度验收。", "https://github.com/CHANG7MING/Seven3DAvatar", "/SevenMe/skill-art/seven-3d-avatar.png?v=3"],
    ],
  },
  {
    key: "photography",
    label: "摄影",
    eyebrow: "PHOTOGRAPHY",
    detailEyebrow: "PHOTOGRAPHY ARCHIVE",
    heading: "技术之外，仍然看见。",
    description: "城市、自然与旅途中那些没有被算法安排的瞬间。",
    note: "一面可以持续替换成你的真实照片的私人图墙。",
    items: ["城市中的静默结构", "旅途中未命名的光"],
    detailIntro: "这里会是一面可替换成你真实照片的自适应图墙，按地点、时间和系列组织。",
    details: [
      ["SHANGHAI", "城市中的静默结构", "玻璃、混凝土、雾和人群之间短暂形成的秩序。"],
      ["ON THE ROAD", "旅途中未命名的光", "不是地标，而是路上真正停下来的理由。"],
      ["NATURE", "风经过之后", "山、树、水面和天气留下的细小变化。"],
      ["ARCHIVE", "全部摄影系列", "按时间、地点、镜头和主题浏览个人影像档案。"],
    ],
  },
  {
    key: "articles",
    label: "文章",
    eyebrow: "ARTICLES & ABOUT",
    detailEyebrow: "ARTICLES & ABOUT",
    heading: "公开我的判断与过程。",
    description: "关于 AI 应用、Agent、全栈工程、产品设计，以及尚未得到答案的问题。",
    note: "文章是思考留下的痕迹，也是和别人建立连接的方式。",
    items: [articles[0].title, articles[1].title, "Agent 产品真正的边界", "把 Skills 当成软件来设计", "关于 CHANG7AN"],
    detailIntro: "文章覆盖 AI 应用、Agent、全栈工程和产品设计，并保留一个完整的个人介绍页面。",
    details: [
      [articles[0].meta, articles[0].title, articles[0].description, `${basePath}/articles/${articles[0].slug}/`],
      [articles[1].meta, articles[1].title, articles[1].description, `${basePath}/articles/${articles[1].slug}/`],
      ["AI NATIVE", "Agent 产品真正的边界", "从聊天框走向可执行、可验证、可恢复的工作系统。"],
      ["ENGINEERING", "把 Skills 当成软件来设计", "版本、接口、测试和文档为何同样适用于个人方法。"],
      ["PRODUCT", "技术选择背后的产品判断", "什么时候追求能力上限，什么时候优先可靠与清晰。"],
      ["ABOUT", "关于 CHANG7AN", "经历、关注的问题、现在正在做什么，以及联系入口。"],
    ],
  },
];
