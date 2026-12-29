2026 年 12 月 27 日，Anthropic 工程师 Addy Osmani 在 Elevate 发表了 [How to hand Claude Code bigger work: 12 tips for handing over whole problems and staying in control](https://addyo.substack.com/p/how-to-hand-claude-code-bigger-work)，对应的 X 长帖在 [这里](https://x.com/addyosmani/status/2136723307953262903)。他此前写过如何使用 Claude Code，也写过 [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)；这篇是后续，主题从“怎样让 Agent 改好一个 bug”推进到了“怎样让它接住一整类问题，同时人还留在驾驶位”。

> 资料说明：本文分为**指南**、**阅读笔记**和**落地笔记**三部分。指南按 Addy 原文的 12 条顺序整理，并放入原文的 12 张配图（图片版权归 Addy Osmani）；中文说明、补充图示和笔记是本文的整理与判断，不是逐字翻译。命令和功能名称可能随 Claude Code 版本变化，具体以官方文档为准。

![把更大的任务交给 Claude Code：先能验证、敢交大任务、写进系统](../../public/articles/hand-claude-code-bigger-work/00-overview.svg)

## 指南：12 条可以照着做的建议

下面的顺序与 Addy 原文一致。每条先给出原文配图，再给中文要点和今天就能开始的动作。

### 1. 教会 Claude 运行并测试你的应用

![Addy Osmani 原文信息图：教会 Claude 运行并测试你的应用](../../public/articles/hand-claude-code-bigger-work/01-run-and-test.png)

*图：Teach Claude how to run and test your app（来源：Addy Osmani 原文）。*

测试通过不等于应用能启动。给 Claude 一次性的学习会话，让它摸清启动命令、token、数据库、依赖和最小检查，再把过程写成 Skill。Addy 的 demo 里，Claude 很快发现了一个没人提过的问题：请求未知端口会让整个 server 挂掉。

落地动作：

- 用 `/run-skill-generator` 生成运行与测试 Skill，读完再提交到仓库。
- 用 `/verify` 验证改动不仅能通过测试，也能在运行中的应用里工作。
- 桌面端可以让 Claude 在 Browser 面板中实际点一遍；把 e2e、property tests、TLA+、多智能体反证留作更重的验证层。

### 2. 给 Claude 整个、带点野心的任务

![Addy Osmani 原文信息图：给 Claude 完整的问题，而不是只修一个 crash](../../public/articles/hand-claude-code-bigger-work/02-whole-problem.png)

*图：Give Claude the whole ambitious version of your problem（来源：Addy Osmani 原文）。*

如果只说“修这个 crash”，通常只会得到一个 crash 被修好；真正想要的是“没有 crash 的应用”。但前提是 Claude 能看到你看到的东西：崩溃报告、对应 commit/版本、复现步骤。

Addy 的示例里，12 份崩溃报告有 11 份被追到两个根因，修复并补了测试；最后一份它看不懂，于是列出缺少的访问权限。那句“你还缺什么权限”就是下一步该接入的数据。

可复用的提示词：

```text
查看 crash-reports/ 里的崩溃报告，找出大多数崩溃背后的根因。
复现每一个问题，修复它，并证明它不再发生。
然后告诉我，如果你要每周自动做这件事，还缺什么访问权限。
```

不知道该从哪里抬高？把上一次的小请求往上抬一层：从“修这个测试”到“修掉所有 flaky tests 并保持稳定”，从“修这个 bug”到“过一遍反馈队列，逐个修复和验证”。

### 3. 描述结果，把步骤留给 Claude

![Addy Osmani 原文信息图：描述结果，而不是规定步骤](../../public/articles/hand-claude-code-bigger-work/03-outcome.png)

*图：Describe the outcome and leave the steps to Claude（来源：Addy Osmani 原文）。*

人容易把流程写死：先做这个，保存到那个文件，再启动另一个 Agent。问题是，Claude 通常会忠实执行你写的流程，即使有更短的路径。

对更大的任务，给出期望结果、约束和成功标准，让实现路径保持开放。Addy 的 CSV 导出从约 3.2 秒降到约 40 毫秒，靠的是一个可测量的目标：“20,000 条数据、100ms 以内、输出一致、测试通过”。

```text
src/export.js 的 CSV 导出太慢。
请把 20,000 条数据的导出做到 100ms 以内，输出与今天一致，所有现有测试仍通过。
怎么做由你决定；给我前后耗时。
```

没有可测量的数字时，就找其他可比较的证据：失败的测试、截图、上一版输出。约束也要显式写出来，比如“不要改这些文件”。只有当步骤本身很重要时——比如发布流程——才把步骤写死。长任务可以用 `/goal`，让另一个模型检查目标是否达成。

### 4. 大任务开始前，让 Claude 先采访你

![Addy Osmani 原文信息图：让 Claude 在开工前采访你](../../public/articles/hand-claude-code-bigger-work/04-interview.png)

*图：Have Claude interview you before a big job（来源：Addy Osmani 原文）。*

大任务里有很多你忘了说的决定。让它开工前反过来问，可以避免在最后一小时才发现第一步假设错了。

Addy 的提示词要求它一次只问一个问题、先问会改变设计的问题、每个问题附上最佳猜测，最后停止并总结决定。示例中，Claude 的第一个问题就是：这个功能只负责生成 CSV，还是还要处理客户身份和下载入口？

```text
我想让客户从这个项目下载潮汐历史 CSV。
先不要做计划或写代码。先读代码，再就还不清楚的地方采访我。
一次只问一个问题；先问那些答案会改变设计的问题，每个问题都附上你的最佳猜测。
过多问题不再影响决定时停止，并总结我们决定了什么。
```

执行过程中还会出现新问题。可以要求它维护一个 `implementation-notes.md`：如果必须偏离约定，选择更安全的方案，写下做了什么、为什么，然后继续；下次回来先读这个文件。代码对你也是新的时，可以先让它做一遍“blind spot pass”：告诉你，你不知道自己不知道什么。

### 5. 让一个全新的子智能体来推翻结论

![Addy Osmani 原文信息图：让第二个子智能体尝试证伪](../../public/articles/hand-claude-code-bigger-work/05-second-subagent.png)

*图：Challenge the conclusion with a second Claude（来源：Addy Osmani 原文）。*

让同一个 Claude 验证自己的分析，本质上是在验证自己的假设。Addy 把结论交给一个全新的、隔离的子智能体，让它试着证伪。

在示例 server 上，第二个子智能体启动了应用，发送了一系列坏请求，最终找到两个能让 server 崩溃的方法，也修正了前面的一些断言。

```text
先让一个子智能体列出 server.js 的所有问题。
再让另一个全新的子智能体运行代码，逐条尝试证明这些发现是错的。
只给我经过反驳后仍然成立的结论，以及你实际运行了什么。
```

两个子智能体更贵，适合关键代码和难以回滚的改动。它也可以用于写作：让第二个子智能体专门找没有依据的主张。对于竞态条件，可以让 Claude 用 TLA+ 模拟、找出触发顺序，再回真实代码里复现。

### 6. 在 Claude 结束前，用 Stop Hook 强制跑测试

![Addy Osmani 原文信息图：用 Stop Hook 在结束时触发测试](../../public/articles/hand-claude-code-bigger-work/06-stop-hook.png)

*图：Use a Stop hook to trigger tests（来源：Addy Osmani 原文）。*

如果 Claude 准备说“完成了”，但测试还没跑，Stop Hook 可以让它在结束前自动运行测试。失败就继续修，这样你不会回来看到“完成”消息和一个坏掉的构建。

两个前提：测试本身可靠，且 Stop Hook 不和提示词冲突。Addy 的例子里，他让 Claude 只改一个文件，但修复实际需要改第二个文件，结果 Claude 和 Stop Hook 互相拦截。连续 8 次阻断后，Claude Code 会覆盖下一次并结束当前回合；计数器会在每次使用工具后重置。

把 Stop Hook 写进 `.claude/settings.json` 并提交，桌面端和同一仓库的云端会话都能用；Projects 里的线程是例外，要依靠 CI。测试很慢时，只把快的一组放进去。

### 7. 同一个问题纠正两次，就把它写成规则

![Addy Osmani 原文信息图：纠正两次后写进 CLAUDE.md](../../public/articles/hand-claude-code-bigger-work/07-rule.png)

*图：If you have to correct Claude twice, make it a rule（来源：Addy Osmani 原文）。*

今天在聊天里纠正一次没问题，但下周的新会话可能又来一次。如果同一个问题已经纠正过两次，就把它变成规则。

```text
你又用了旧的日期 helper。
往 CLAUDE.md 加一条短规则，避免下次再发生；写清新 helper 的位置。
保存前，把那行给我看。
```

如果问题不在规则，而在信息缺口，可以问：“第一次做对这件事，你需要看到什么？”可能是一个日志、一个工单、一个设计文档。接进去一次，后续任务都能受益。

Addy 的建议：`CLAUDE.md` 尽量控制在约 200 行以内；完整流程写成 Skill，不要全塞进记忆文件；切换模型版本时，用 `/doctor prompt-audit` 检查哪些规则会被删改。

### 8. 用 Auto mode 的软硬规则告诉它能做什么

![Addy Osmani 原文信息图：用 Auto mode 的软硬规则约束行为](../../public/articles/hand-claude-code-bigger-work/08-auto-mode.png)

*图：In plain language, instruct auto mode on what it can and can't do（来源：Addy Osmani 原文）。*

如果你使用 Auto mode，就要像对新同事一样，用自然语言说明哪些事可以做、哪些事不要做、哪些事需要先问。

Addy 提到三组配置：`soft_deny` 和 `allow` 描述通常允许、但应避免的动作；`hard_deny` 描述不可覆盖的硬禁令。软规则可以在单次请求中被覆盖，硬规则不行。列表里要包含 `$defaults`，保住默认行为。配置放在用户级的 `~/.claude/settings.json`；云端读不到本机配置，所以相关规则要写进仓库根的 `CLAUDE.md`。

更关键的是别只靠一层：如果某个目录永远不能被编辑，除了软规则，还要加权限 deny 规则，例如 `Edit(data/tide-archive/**)`，并在项目的 `.claude/settings.json` 提交，让云端会话也生效。同时保留软规则，因为 shell 命令（比如 `rm`）可能绕过文件编辑权限。

### 9. 长任务放云端，允许自己合上笔记本

![Addy Osmani 原文信息图：把长任务移到云端](../../public/articles/hand-claude-code-bigger-work/09-cloud.png)

*图：Move long jobs to the cloud and close your laptop（来源：Addy Osmani 原文）。*

会跑几个小时的任务不必占着笔记本。把会话放到云端，合上电脑，任务在后台继续，之后在 `claude.ai` 或手机上查看。已经在本地开始的会话，也可以从标题旁的 `⋯` 菜单选“Continue in cloud”。

每个云端会话有自己的仓库副本，可以并行很多个；不想管理八个会话时，可以用 Projects 描述结果，让它负责启动、管理和汇报。Addy 说，他们团队很多人已经把 90% 以上的工作放在这种方式里。

任务必须在本机跑、但人不需要守着时，可以在会话里输入 `/rc`，用 Remote Control 在手机上监控；条件是笔记本保持运行、会话活跃、用 Claude 账号登录，Team/Enterprise 还需要管理员开启。终端里可以用 `claude --cloud "..."` 启动云端任务，用 `/desktop` 移到桌面端，用 `claude --teleport` 把云端会话迁回终端。

### 10. 把重复的杂活交给定时任务

![Addy Osmani 原文信息图：自动执行每周重复的杂活](../../public/articles/hand-claude-code-bigger-work/10-scheduled.png)

*图：Automate recurring chores（来源：Addy Osmani 原文）。*

有些活永远做不完：测试会坏，文档会过期，死代码会累积。如果同一个杂活已经让 Claude 做过两次，可以把它设成每周任务，不必开着电脑等它。

Addy 建议从无聊、容易 review、永远不会真正结束的任务开始。比如：

```text
查看最近的 CI 运行，找还没有对应 PR 的最 flaky 的测试。
修复它的根因，然后开一个 draft PR，展示修复前失败、现在连续通过 20 次。
如果找不到或无法复现，跳过 PR，并告诉我你检查了什么。
```

定时任务的产出不一定要全部合并。Boris Cherny 的日常杂活在几周里创建了 388 个 PR，其中 180 个被合并，而且有人类在 review。它需要 Claude 订阅和 GitHub 仓库，也会消耗用量；Claude 在 GitHub 上的动作会记在你的名字下。所有连接器默认都会带上，最好删掉与任务无关的。

### 11. 用 `/ship` 接住交付前的体力活

![Addy Osmani 原文中的 /ship 交互示意图](../../public/articles/hand-claude-code-bigger-work/11-ship.png)

*图：原文中 `/ship` 的交互示意（来源：Addy Osmani 原文）。*

真正慢的往往是最后一段：开 PR、等测试、改 typo、等测试、回复 review 评论。`/ship` 把这段流程接过去，最后合并仍由人决定。

先运行 `git status`，因为 `/ship` 可能把未提交的临时文件也提交；而且它只检查文件名是否有 secret 字样，不检查文件内容。桌面端可能先弹卡片，只有点 Allow 才会提交或推送。可以先关闭 auto-merge，避免检查通过后自动合并；重要仓库应该配置 branch protection。

云端目前没有 `/ship`，需要从会话里建 PR，然后在 Changes 卡片的菜单里开启 Auto-fix；这需要 GitHub App。公共仓库上 `/ship` 不会 commit，需要自己建分支和提交；GitLab、Bitbucket、Azure DevOps 的支持还需要较新版本。

### 12. 在代码完成前，决定你要审查什么

![Addy Osmani 原文信息图：在完成前决定要审查什么](../../public/articles/hand-claude-code-bigger-work/12-review.png)

*图：Determine what you will review before it's completed（来源：Addy Osmani 原文）。*

长任务可能产生大量改动，你未必有时间逐行看。Addy 的做法是在读代码前，先让 Claude 交出四类信息：

```text
在我读代码之前：
1. 这些改动里，哪些如果错了最难撤销？
2. 对每项改动，告诉我你运行了什么检查。
3. 列出你没有检查的内容。
4. 列出你做的、我应该知道的决定。
```

在示例里，Claude 说明 CSV 导出只在一组数据上做了新旧版本对比；它还发现原代码有一个奇怪行为：两个同名站点会把同一分钟的数据合并。因为要求输出保持一致，它保留了这个行为。两件事都值得在合并前知道——也要记住，这只是 Claude 自己的说明，最好自己重复其中至少一项检查。

与其读每一行，不如优先读难以回滚的改动：认证、计费、数据删除、迁移。其他改动可以更多依靠前面的验证。实现过程中想插话，可以开 side chat（`Cmd+;` / `Ctrl+;`）或输入 `/btw`；终端里 `/diff` 可以在侧栏打开改动。

## 阅读笔记

### 1. 验证不是最后一步，而是任务定义的一部分

![验证闭环：运行、测试、反证、停机检查](../../public/articles/hand-claude-code-bigger-work/13-verification-loop.svg)

Addy 把第 1 条放在最前面，并在文中多次回到它：测试通过、应用启动、行为符合目标、输出一致，这些检查必须由人替 Agent 写出来。写出来之后，它们还可以变成 Skill、Stop Hook、独立的子智能体反证，以及 e2e、property tests、TLA+ 等更重的验证层。

这里有个容易忽略的点：**验证本身也是可以被 Agent 维护的资产。** 启动命令、环境变量和最小测试写成 Skill 后，新会话不需要重新摸索；写进 Stop Hook 后，检查从“建议”变成“结束条件”；写成独立子智能体的任务后，检查从“自我确认”变成“尝试证伪”。

### 2. 把任务交大，是把上下文和验收定义清楚

![把任务交大：完整问题、约束与成功标准、开工前访谈](../../public/articles/hand-claude-code-bigger-work/14-task-contract.svg)

第 2、3、4 条放在一起，讲的不是“把任务说长”，而是三个输入：完整的问题、可测量的成功标准、开工前对齐的约束。

Addy 的例子有一个共同结构：让 Agent 看见它需要知道的证据（崩溃报告、commit、复现步骤），定义一个它能判断是否达成的目标（没有 crash、100ms 以内、输出一致），再让它就有分歧的地方先提问。

这和单纯的“写一个更聪明的提示词”不同。提示词是输入的一部分；任务契约还包括上下文、约束、验收方式和未知项。缺一项，Agent 就可能在一个正确的局部里做出错误的整体决定。

### 3. 控制要分层，提示词只是一层

![控制分层：规则、自动门、权限、异步与证据](../../public/articles/hand-claude-code-bigger-work/15-control-layers.svg)

第 5 到 12 条表面上是八个不同的功能，其实是在给 Agent 增加不同层次的控制：

- **独立反证**：打破同一个上下文的自我确认。
- **Stop Hook**：把检查变成结束条件。
- **规则与 Skill**：把重复纠正变成持久知识。
- **权限与 Auto mode**：把能做与不能做写成系统边界。
- **云端与定时任务**：把执行从“坐在电脑前”里解放出来。
- **/ship 与风险审查**：把交付和证据检查接成流程。

这也解释了为什么 Addy 反复强调“不要只靠一层”：`CLAUDE.md` 可以告诉模型不要做什么，但编辑权限、shell 权限、Stop Hook 和人工 review 仍然分别负责不同的失败模式。只写提示词，等于把安全边界交给模型当场的理解；多层控制则让边界不依赖单次推理。

### 4. 人的责任会向上移动

![读代码前先问四个问题：最难撤销、跑过什么、没检查什么、有什么决定](../../public/articles/hand-claude-code-bigger-work/16-review-questions.svg)

从“自己写代码”到“给 Agent 定义任务、检查证据”，人的工作内容变了，但不是消失。Addy 在第 12 条里建议先看最难回滚的改动，再读证据，而不是在最后从第一行开始扫；这不是降低标准，而是把注意力放到风险和未验证的地方。

我在使用这类工作流时也有一个感受：**人最容易被省略的工作，恰恰是定义“什么算完成”和检查“还有什么是没验证的”。** 把这两件事说清楚，往往比再改一版提示词更有效。

### 5. 哪些地方值得保留怀疑

这篇文章是实践者的经验，不是受控实验。12 份崩溃报告、CSV 从 3.2 秒到 40 毫秒、几周里 388 个定时 PR 中 180 个被合并，都是原文中的案例和数据点，不能直接外推到你的项目。

还有几个实际限制：

- 这些命令和功能属于 Claude Code；部分仍是 beta 或 research preview，不同版本、套餐和云端配置的行为可能不同。
- Stop Hook 可能和提示词冲突，测试本身也可能只覆盖你想到的情况；先保证基线测试可靠。
- 多开子智能体、云端会话和定时任务都会增加成本；越自动，越需要关注错误成本和审查容量。
- “另一个子智能体”仍然是另一个模型调用，不等于完全独立的事实核查；关键结论仍要回到原始材料。

## 落地笔记：普通团队怎么开始

读完这 12 条，最容易被忽略的是它们背后的默认条件：Addy 在 Anthropic 的 Claude Code 团队工作，示例多是干净的 demo；很多能力（云端会话、Projects、Auto mode、定时任务、`/ship`）还依赖套餐、客户端版本、GitHub 配置，甚至团队内部的基础设施。研究环境可以为了验证一个假设让很多 Agent 跑一整晚；普通团队可能只有一个订阅、一个负责 review 的人，以及“数据不能出内网”的硬约束。

研究环境可以给实验更宽松的 token 预算，但这不等于普通团队也该按同样的方式运行；如果把研究环境当成默认配置，我们很容易把账单、审查负担和权限风险留给未来的自己。对普通用户来说，真正的问题不是“这 12 条能不能全做”，而是：**我现在最需要先搭哪一段反馈闭环？**

![普通团队落地：先把反馈做扎实，再谈自动化](../../public/articles/hand-claude-code-bigger-work/17-adoption-path.svg)

*图：普通团队的三阶段落地路径（本文整理）。*

### 三个门槛，而不是 12 条全开

1. **反馈门槛**：如果 Agent 连你的应用都跑不起来，测试也不可信，先别谈自主 Agent 或 12 个并发会话。给它一个启动/冒烟 Skill，比多开一个会话更值钱。
2. **任务门槛**：如果成功标准说不清，更多 token 只会让错误更精致。先用结果式任务、约束和一次访谈把“完成”定义出来。
3. **系统门槛**：只有当同类任务已经稳定重复，而且 review 容量接得住，才值得上 Stop Hook、云端、定时任务和 `/ship`。

### 一个真实项目的推进方式

假设你是一个 4 人团队，接手了一个有 6 万行代码、测试偶尔绿的 SaaS 后台，客户催一个“把导出做快”的需求。团队没有内部的 Claude Code 云，只有两个订阅，周五要演示。

- **第一周，不碰“导出重构”的大目标。** 选导出这个入口，写启动命令和冒烟测试 Skill；把现有导出的正确输出存成基准。先让验证成立。
- **第二周，给 Agent 一个结果式任务。** 20,000 行导出在 5 秒内完成，输出与基线一致，现有测试通过，不能改计费逻辑。先让它访谈：数据量上限是多少？哪些客户会下载？失败时容忍整批重试还是部分成功？把答案写进 `implementation-notes.md`。
- **第三周，只对高风险改动用第二个子智能体。** 权限、计费、删除这类改动才需要反证；其他改动用 `/verify` 和人工抽样。直到这笔导出连续三次稳定通过，才考虑把它挂成定时任务。

这个顺序听起来慢，但它把预算花在最有复利的环节：验证、上下文和风险证据。反过来，如果第一天就开 8 个会话、上云端、开定时任务，团队很可能在周五演示前收获一堆互相冲突的 PR，而不是一个能交付的导出功能。

真实项目里的 bigger work 往往不是“再加一个大功能”，而是一组小约束的交叉验证：内容、数据、资源、构建、发布，任何一处没对齐都不能算完成。Agent 只交出一份看起来不错的文本，用户得到的可能是一个“写完但用不了”的结果。把验收条件写进任务，比多开两个 Agent 更有用。

对普通用户来说，最值得学的不是“开更多 Agent”，而是**用更小的成本换取更可靠的反馈**：先写短测试、先跑一个子智能体、先手动成功三次、先想好失败时怎么回滚。研究环境可以承担更多的试错；普通团队则要把试错变成一次只问一个问题的实验。

### 把成本记在账上

普通用户真正需要记录的不只是 token：

| 成本 | 会被什么放大 | 普通团队的做法 |
| --- | --- | --- |
| 模型调用 | 子智能体、并发会话、Stop Hook 反复触发 | 只对高风险开启多智能体；给任务设置次数/时间预算 |
| 人工审查 | 更多 PR、更多文件、更多异步会话 | 先定义两三个硬指标；优先审查难以回滚的改动 |
| 失败成本 | 自动合并、数据迁移、权限变更 | 关闭自动合并、保护分支、限制数据出网 |
| 维护成本 | 过长的 `CLAUDE.md`、失效的定时任务 | 规则保持短小，定期审校；定时任务从可回滚的开始 |
| 机会成本 | 把简单任务也做成系统 | 一次只改一个瓶颈；先手动做三次 |

如果一个任务花的 token、审查时间和出错代价，加起来超过它省下的时间，那么它还不适合自动化。这个账不需要精确到每一分钱，但至少要有一个上限：每个任务跑几次、花多少时间、由谁检查、失败时怎么回滚。

### 什么时候不要用

- 目标还在探索，成功标准说不清：先让 Agent 帮你缩小问题，不要急着让它交付。
- 数据高度敏感、不能出内网：云端、定时任务和第三方连接器都不应默认开启。
- 团队没有 review 容量：自动化只会制造更多等待审查的 PR。
- 任务只做一次，配置成本比执行成本还高：直接用普通对话，别搭系统。
- 测试本身就不可信：先修验证，再谈更大的任务。

如果你不是工程师，这个框架依然成立：把运行/测试换成可重复的检查清单，把 Stop Hook 换成发布前必须通过的检查，把“第二个子智能体”换成一次真正独立的复核。Agent 可以写很多字、开很多 PR，但不能替你定义“什么叫好”，也不能替你承担发布后的责任。

## 如果只做三件事

1. **先做验证 Skill。** 让 Agent 能运行应用、执行测试、检查自己；然后再用它做更大的事。
2. **用结果而不是步骤定义任务。** 写清楚目标、成功标准、约束和可复现的证据；大任务先让它访谈你。
3. **把第二次纠正变成系统。** 同一个问题出现两次，就写进规则、Skill 或 Stop Hook；关键代码让一个新的子智能体尝试证伪。

Addy 在结尾说，不要因为觉得 Claude 会失败就默认把任务切小；把要求全部提出来，一起找边界。和我读这篇文章时的感觉一样：这 12 条不是让 Agent 替代判断，而是让判断有更多可靠的证据可用。

## 常见问题

### 这些方法只适用于 Claude Code 吗？

具体命令、Auto mode、Stop Hook 和 `/ship` 属于 Claude Code；但验证闭环、结果导向、独立上下文反证、把重复纠正写成规则，这些原则适用于任何编程或写作 Agent。

### 需要把 12 条全部做到吗？

不需要。Addy 自己也建议先试第一条。更现实的顺序是：先写“运行和测试”Skill，再试结果导向的提示词和任务前访谈；重复出一个错误时，再把它沉淀成规则或 Stop Hook。

### Stop Hook 一直循环怎么办？

先保证基线测试是绿的，再让 Stop Hook 跑一组可控的测试。提示词和钩子要一致；如果提示词只允许改一个文件，而修复需要改两个，钩子会不断拦截。Claude Code 在连续 8 次阻断后会覆盖下一次并结束回合；测试慢时只挂快的那部分。

### 这些经验有量化证据吗？

这篇是实践者的经验文章，不是受控实验。原文的案例和数据点不能直接外推到你的项目；建议自己衡量任务成功率、返工、审查时间和验证覆盖率。

## 资料与延伸阅读

- Addy Osmani, [How to hand Claude Code bigger work: 12 tips for handing over whole problems and staying in control](https://addyo.substack.com/p/how-to-hand-claude-code-bigger-work), Elevate, 2026-12-27。
- Addy Osmani 的 X 长帖：[https://x.com/addyosmani/status/2136723307953262903](https://x.com/addyosmani/status/2136723307953262903)。
- Addy Osmani, [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)。
- Claude Code 文档：[Best practices](https://code.claude.com/docs/en/best-practices)、[Running and verifying your app](https://code.claude.com/docs/en/skills#run-and-verify-your-app)、[Stop hooks](https://code.claude.com/docs/en/hooks#stop)、[Auto mode](https://code.claude.com/docs/en/auto-mode-config)、[Cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web)、[Scheduled tasks](https://code.claude.com/docs/en/routines)、[`/ship`](https://code.claude.com/docs/en/ship-command)。
