最近看到 Addy Osmani 在 2026 年 10 月 26 日发布的 [X 帖子](https://x.com/addyosmani/status/2114604912520921136)，聊的是 Anthropic 工程博客的那篇《How the Claude Code team does code review》（作者为 Addy Osmani、Morgan Westlee Lunt 与 Qing Wang，发在 [claude.dev/blog/solving-code-review-at-anthropic](https://claude.dev/blog/solving-code-review-at-anthropic)）。

读完之后，我第一时间想到的是自己前阵子写的[《AI Native 工作流落地》](/SevenMe/articles/ai-native-implementation/)：那篇里我记录了一个小团队怎么用 `AGENTS.md`、需求目录和干净上下文的 AI 审核来接住 AI 写出来的代码；而 Claude Code 团队这篇文章，相当于把同一个问题放大到了“AI 写了大约 90% 的代码、单日变更从几千飙到几万”的量级上。

这篇是我在 **Claude Code** 分类下的一篇笔记，把两件互为上下游的事放在一起理清楚：一件是 **PR 之后的 Code Review 体系**（Addy Osmani 等人分享的多层防线、风险分级、`REVIEW.md`、对抗性审查与 Eval），另一件是 **PR 之前的日常使用方式**（Lydia Hallie 提到的《重新思考 Claude Code 最佳实践》：从微操提示词转向搭建环境、Hooks 与确定性护栏）。最后也对照一下我们自己日常用 Claude Code 写代码时，哪些做法今天就能抄作业。

> 资料说明：整理自 Addy Osmani 在 X 上的分享及 Anthropic 工程博客公开信息，并结合日常使用 Claude Code 做代码审查的实践经验；文中的分层对照与落地建议是我自己的判断。

---

## 1. 先看前提：传统 Code Review 到底哪里坏掉了？

传统 Code Review 隐含一个很老的假设：**写代码慢且贵，读代码快且便宜。** 所以我们在流程最后放一道人工闸门，指望人类一行行把 diff 看一遍，把 bug 挡在主干外面。

但当 Claude 开始写出 Claude Code 本身大约 **90%** 的代码时，这个假设就彻底失效了。文章给了一组很直观的数据：

- 主 monorepo 里的日均代码变更，从约 **2,500 次**涨到了 **30,000+ 次**；
- 同期合并的 PR 数量**翻了一倍还多**；
- 但需要回滚（revert）的代码占比，反而**下降了 40% 以上**。

关键不是“他们干脆不审了”，而是他们重新定义了 Review 要解决的问题：

> 与其问“有没有人把这行代码读过一遍？”，不如问：“这次改动可能在哪里出错，哪一层检查——自动化还是人——最适合接住它？”

在这套视角里，真正稀缺的资源不再是算力，也不是写代码的速度，而是**人类的注意力**。如果每一行 AI 生成的代码都让工程师逐行读完，要么团队彻底卡死，要么审查很快变成走过场的“LGTM”。

---

## 2. 从“最后一道闸门”变成“七层持续验证”

Claude Code 团队没有押注某一个神级审查工具，而是把 Review 做成了一条**多层防线**——更像写文档时的实时拼写检查，而不是交稿前才请编辑逐字校对。

![一次典型的 Claude Code 改动从作者机器到用户的完整生命周期：PR 前预验证、每个 PR 上的必需 CI / Claude 代码审查 / 安全审查 / 风险审批、合并队列，以及合并后的灰度与回滚](../../public/articles/claude-code-review/life-of-a-change.jpg)

*原图：一次 Claude Code 改动的完整生命周期（The life of a change）。橙色菱形表示按风险分级的人工决策，其余节点大多由自动化或恢复机制承担。*

如果用防线的视角来看，它就是经典的“多层叠加 + 底部兜底”：每一层允许有盲区，但不同层的盲区不重叠，最后再靠快速回滚接住漏网之鱼。

![多层检查而非单一闸门：verification、required CI、AI review、security review、human approval、merge queue + flags 六层叠加，底部是 fast rollback](../../public/articles/claude-code-review/layers-not-one-gate.jpg)

*原图：六层检查叠加，最底层是快速回滚（Layers, not one gate）。*

| 层级 | 主要做什么 | 接住哪类问题 |
| --- | --- | --- |
| 1. 持续预验证 | 改动提交前，Agent 在本地或测试环境自己跑验证（单测、浏览器、模拟器等） | 低级语法、构建、明显运行失败 |
| 2. 干净上下文的 AI 审查 | 用新的 AI 上下文并行审查 diff 和周边代码，先做误报过滤 | 异步状态、边界条件、逻辑回归 |
| 3. 自动化安全扫描 | 针对本次 diff 单独跑安全视角检查 | 常见漏洞、越权、敏感信息风险 |
| 4. 必需的 CI 检查 | 类型检查、构建、集成测试等硬门槛 | 确定的契约与回归 |
| 5. 基于风险的人工审批 | 风险分类器按改动内容和路径分级，决定要 0、1 还是 2 位人类审批 | 架构取舍、高敏路径、不可逆影响 |
| 6. 合并队列与灰度发布 | Merge Queue、Feature Flag、分阶段发布 | 并发冲突、线上放量风险 |
| 7. 快速发现与回滚 | 监控告警 + 极低摩擦的 revert 机制 | 前六层漏掉的未知问题 |

这里面我最喜欢两个细节：

**第一，AI 的批准永远不能算作人的批准。** 自动化层负责把大部分常规 bug 在人看到 PR 之前就挑出来并修掉，但只要某个改动被判定需要人类审批，AI 评论再漂亮也不能顶替那个名额。

**第二，他们把“可逆性”当成安全系统的一部分。** 以前我们总想靠审查做到零失误，结果审查越来越重；现在承认漏网之鱼一定会发生，所以拼命把回滚做得又快又轻。配合团队文化里的那句 *“You land it, you own it”*——谁合并谁负责，而不是把责任甩给点 Approve 的那个人。

---

## 3. 两个最值得直接抄的机制：`REVIEW.md` 和风险分级

整篇文章里，我觉得最适合个人开发者和中小团队直接搬走的是这两件事。

### 3.1 把审查规则写进 `REVIEW.md`，而且只读基线分支

我们用 Claude Code 时，通常已经习惯在仓库里放一个 `CLAUDE.md` 或 `AGENTS.md`，告诉它怎么干活。Anthropic 的做法是再明确一份审查规则（例如 `REVIEW.md`），写清楚：

- 这个仓库最在意哪些边界条件和历史踩坑；
- 哪些目录、状态机、接口契约属于高敏感区域；
- 哪些低价值风格争论不需要 AI 在 PR 里刷屏。

里面有一条特别关键的安全设计：**AI 审查器只从目标基线分支（base branch）读取 `REVIEW.md`，绝不从待审 PR 自己的分支读取。**

原因很简单：如果规则跟着 PR 走，一个被污染或者偷懒的 PR 就可以在同一个改动里把自己要遵守的审查标准一起改掉。规则必须来自主干和仓库维护者，而不是被审查的那一方。

### 3.2 按“改动内容和路径”分级，而不是一视同仁

以前很多团队的规则是“所有 PR 至少 1 个 LGTM”。但在 AI 时代，改错别字和改鉴权中间件根本不是一件事。

Claude Code 团队的做法是用风险分类器看 **diff 的内容和涉及路径**：

- 低风险改动（文档、文案、仅内部功能、Feature Flag 后的纯增量改动）自动审查和安全检查全绿后可免人工审批；
- 中等风险改动（普通产品改动，以及缓存、自动更新器、系统提示词等敏感区域）需要 1 位人类审批；
- 高风险改动及少数核心路径，始终需要 2 位人类审批。

![风险分级审批表：Low 免人工审批，Medium 需要 1 人，High 需要 2 人](../../public/articles/claude-code-review/risk-tiers.jpg)

*原图：按改动内容和敏感路径划分的三档风险与人工审批数量。*

这其实和我自己在[《AI Native 工作流落地》](/SevenMe/articles/ai-native-implementation/)里删掉多余人工确认的逻辑一模一样：

### 3.3 对抗性审查、只读核实与 CI 自动修复

除了 `REVIEW.md` 和风险分级，实际落地里还有三个很好用的细节：

- **独立只读的对抗性审查（Adversarial Review）**：让审代码的一方只读代码、专门挑毛病，而不是和写代码的一方共用同一段对话上下文，避免“顺着刚才的思路自我辩护”。
- **CI 自动修复（CI Autofix）**：确定性的 lint、类型检查、测试失败先交给自动化循环修掉，不要把人的注意力消耗在本来就能自动收敛的报错上。
- **子 Agent 过滤日志**：CI 或构建日志动辄几千行，让子 Agent 先过滤出真正相关的根因和行号，主审查会话和人类只看提炼后的证据。

说到底，当 AI 写掉了大部分代码，“谁来读代码”这个问题的答案并不是“继续靠人硬读”，而是：**先用只读审查、自动修复和日志过滤把噪音压下去，再让人类把时间花在真正需要判断的地方。**

### 3.4 用历史事故做 Eval、让审查收敛，以及团队怎么学习代码

有三个和传统 Review 很不一样的配套机制，配图非常直观：

**第一，过去的事故和回滚就是最好的 Eval 集。** 每次线上出问题或发生 revert，经专家确认后就加进回归测试集，每天跑一遍；以后改审查器的提示词、工具或模型时，分数涨了才留，没涨就丢掉。

![Our incidents are the eval 流程图：线上事故或回滚经专家确认后加入集合，每天运行评测，用来验证审查器的提示词、工具或模型改动是否有效](../../public/articles/claude-code-review/incidents-are-the-eval.jpg)

*原图：把历史事故和回滚变成每日执行的审查评测集（Our incidents are the eval）。*

**第二，审查必须能“收敛”，不能陷入无限拉锯。** 做完收敛改进后，内部 PR 在“一轮审查+修复后通过”的比例从 65% 提到 78%，需要五轮及以上的从 8.9% 降到 1.5%，平均通过轮次从 2.08 降到 1.32。

![审查收敛改进前后对比：一轮通过率 65% 升至 78%，5 轮及以上占比 8.9% 降至 1.5%，平均通过轮次 2.08 降至 1.32](../../public/articles/claude-code-review/review-that-converges.jpg)

*原图：内部 PR 在收敛优化前后的轮次对比（Review that converges）。*

**第三，如果机器读掉了大部分代码，人怎么理解代码库？** 逐行读一个改文案的 diff 几乎学不到东西；更有效的是针对你正要动的那一小块模块，直接让 Claude 生成一份实时讲解（explainer）或小的可视化 artifact，用你习惯的方式讲清楚它今天的实际结构。

![If machines do most of the reading, how does anyone learn the code：针对要改的模块切片向 Claude 提问，生成实时讲解或可视化 artifact](../../public/articles/claude-code-review/sharing-context-explainer.jpg)

*原图：通过按需生成模块讲解来在团队内共享上下文（Sharing context across the team）。*

---

## 4. 往前一步：重新思考 Claude Code 最佳实践

如果说 Code Review 解决的是“PR 提上来之后怎么守住质量”，那 Anthropic 团队 Lydia Hallie 分享的 **Rethinking Claude Code Best Practices** 解决的就是“在写代码的过程中，人别再当保姆”。

核心判断很直接：**随着模型能力和 Agent Harness 变强，过去那套靠人类微操的最佳实践已经过时了。** 重点正在从“怎么把提示词写得更凶”，转向“怎么把周边的环境和工程护栏搭好”。

| 过去（靠人微操） | 现在（靠系统与环境） |
| --- | --- |
| 在 `CLAUDE.md` 里堆砌 `IMPORTANT!`、`NEVER!` 强硬指令 | 精简冗余说明，只写**代码库里看不见**的外部约束与业务背景 |
| 坐在终端前，每条命令、每次改文件都手动点确认 | 用 **Auto Mode** 接管常规确认，红线交给 **Deny Rules** 和沙箱硬拦截 |
| 把任务切得很碎，同步盯着 AI 一步步跑 | 放到隔离沙箱或云环境里跑**异步长会话**，并行推进后再统一验收 |
| 靠人肉眼扫 diff 发现错误 | 配备**可运行的检查机制**（测试、类型、lint、**Stop Hooks**），让 AI 自检通过再结束 |

落到实际写法上，最值得立刻改掉的是一个习惯：**不要再用提示词去“祈祷” AI 遵守绝对红线。**

- 真正不能碰的目录、命令、敏感凭据，用权限边界、`Deny Rules` 和沙箱在底层拦死；
- 每次改动后必须成立的契约，写成脚本、测试和 Hooks 自动触发；
- `CLAUDE.md` / `AGENTS.md` 只留那些无法从代码本身推导出来的判断——比如部署限制、团队约定、历史踩坑。

把它和前面的 Code Review 体系拼起来，其实是一条完整的链：**前半段靠精简规则 + 硬护栏 + 自动检查让 Claude 放心长跑；后半段靠干净上下文的对抗性审查、风险分级、Eval 和快速回滚接住最终结果。**

---

## 5. 对照一下：它和我自己的工作流哪里相通？

把 Claude Code 团队这套做法和我之前总结的工作流放在一起看，核心判断几乎重合：

| 维度 | 我的 AI Native 工作流 | Claude Code 团队的做法 |
| --- | --- | --- |
| 规则放哪 | 根目录与子仓 `AGENTS.md` | `CLAUDE.md` / `REVIEW.md`（从 base branch 读取） |
| 审查上下文 | 严禁自审，另开干净上下文 | Fresh-context AI Review，并行多 Agent + 误报过滤 |
| 审查 vs CI | 分工明确，AI 审语义，CI 跑确定检查 | 预验证、AI 审查、安全扫描、必需 CI 分层串联 |
| 人工确认 | 只留澄清确认、L3 设计、高风险项 | 风险分级，按路径与内容决定 0 / 1 / 2 位人工审批 |
| 出错怎么办 | P0 连续三轮退回设计层 | 快速检测、灰度与低摩擦 revert，谁合并谁负责 |

区别主要在规模和基础设施：他们有几万次日变更的 monorepo、专门的 risk classifier、merge queue、feature flag 和商业化后的 Code Review 工具；而个人或小团队用 Claude Code，其实用不到那么重。

---

## 6. 如果明天就在自己项目里用起来

没必要一上来就搭七层流水线。按我的经验，一个使用 Claude Code 的小仓库，先做下面五步就够见效：

1. **给 `CLAUDE.md` / `AGENTS.md` 瘦身**：删掉感叹号式的重复提醒，只保留代码里看不见的边界、部署约束和历史踩坑；硬性红线改写进权限规则和 `Deny Rules`。
2. **补一份简短的 `REVIEW.md`**：不用长，写 10 条你最怕改坏的东西（比如鉴权、数据迁移、环境变量、生产路由、历史事故），并且只让审查流程读主干版本。
3. **让写代码和审代码拆成两个会话**：哪怕都是 Claude Code，也别在写完代码的同一个上下文里问“你觉得自己写得对吗？”。另开一个只读的独立会话或 subagent，只喂给它 diff、`REVIEW.md` 和目标需求。
4. **把预验证和 Hooks 自动化**：能让测试、类型检查、lint、构建和 Stop Hooks 在提交前自动跑通的，就别留给人类或 AI 审查去肉眼猜。
5. **把回滚练熟，减少无意义的审批**：文档和小改动别强行卡人；真正动到核心状态、外部接口、数据或钱的 PR，留出干净的时间让人类认真看。

写到最后，我觉得这篇文章最让人松一口气的地方，并不是“AI 已经厉害到不用人管代码了”，恰恰相反：**它承认人类的判断依然不可替代，只是终于不再把人的注意力浪费在 AI 本来就能提前扫掉的问题上。**

---

## 参考资料

- [Addy Osmani 在 X 上的分享](https://x.com/addyosmani/status/2114604912520921136)
- [Anthropic Engineering Blog：How the Claude Code team does code review](https://claude.dev/blog/solving-code-review-at-anthropic)（Addy Osmani, Morgan Westlee Lunt, Qing Wang）
- Lydia Hallie（Anthropic）：*Rethinking Claude Code Best Practices*（核心观点整理自公开演讲与实践分享）
- 本站相关：[AI Native 工作流落地：从 AGENTS.md、Skills 到需求目录、设计预览与独立审核](/SevenMe/articles/ai-native-implementation/)
