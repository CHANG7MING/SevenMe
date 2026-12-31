如果一个编程工具能读代码、修改文件、跑测试，中途停了还能接着做，那么被它省下来的，究竟是写代码的时间，还是团队里的一个岗位？

这个问题比“AI 会不会取代程序员”更具体。岗位里有很多事。有人要跟用户确认问题，有人要找出系统为什么出错，有人要决定改动能不能上线。就算其中几步交给 AI，剩下的工作怎样分配、公司还招不招新人、节省下来的钱归谁，依然得一个问题一个问题地看。

杨竹筠在 2026 年底整理的一组科技人物预测，给了我追查这些问题的线索。我顺着访谈、演讲和作者原文整理了十个人的观点，又加入 Anthropic 的 Dario Amodei 和英伟达的黄仁勋。想查某个人的发言，可以直接看文末的十二人对照表。

![杨竹筠节目封面，主题为十位科技人物对 AI 未来的预测](../../public/articles/ai-predictions-work-and-income/video-cover.jpg)

*前 4 分 30 秒结合本地片段整理，后半段根据公开时间轴梳理主题。人物发言的出处和核对范围见文末。*

## Claude Code 已经把一部分工作接过去了

黄仁勋在 2024 年的世界政府峰会上谈过一种变化。以前得先学习编程语言，才能让计算机按自己的想法做事。以后用自然语言说清需求，就有机会做出原型或小工具。比尔·盖茨在 2023 年写过类似的设想。他关注的是用户怎样通过 Agent 跨应用办事，例如让它根据个人情况安排学习。一个讲制作软件的门槛，一个讲使用软件的入口。这两件事已经在编程工具上碰到了一起。[世界政府峰会现场报道](https://www.worldgovernmentssummit.org/media-hub/news/detail/omar-al-olama-interviews-founder-of-nvidia--who-will-shape-the-future-of-ai)、[盖茨的个人 Agent 文章](https://www.gatesnotes.com/AI-agents)

2025 年 5 月，Anthropic 在发布 Claude 4 时宣布 Claude Code 正式可用。2026 年 12 月的官方更新又加入了恢复中断工作流的能力。一个拆给多个 Agent 的任务失败或被叫停后，可以从已有进度继续。对开发者来说，这省去的是重新交代上下文、重复检查和重跑部分工作的时间。[Claude 4 发布公告](https://www.anthropic.com/news/claude-4)、[Claude Code 2026 年 12 月更新](https://claude.com/changelog/also-shipped-december-7-2026)

拿修一个导出失败的问题来说，我会把错误日志、最小复现步骤和预期结果交给工具，让它找相关代码、加一个能重现故障的测试，再提出改动。接下来要看测试覆盖了什么。如果普通文件能导出，之前生成的旧文件能不能打开？修改会不会影响共用的下载入口？这些都可以继续交给它查，最终仍要有人判断证据够不够，出了问题能不能恢复。这个例子是我会采用的分工方式。

Anthropic 自己也调查过工程师和研究人员的使用情况。受访者估计，约 27% 的 Claude 辅助工作在没有它的情况下原本不会做，比如开发用来排查问题的内部仪表盘，或试一下此前嫌成本太高的方案。这个比例来自一家 AI 公司的内部调查。它给了我另一个观察角度：团队用上工具之后，除了看原来的任务快了多少，也可以看看以前一直排不上日程的工作有没有被做出来。[Anthropic 内部工作研究](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)

## 一项任务省掉之后，公司怎么分工？

Dario Amodei 在 2025 年接受 Axios 采访时警告，AI 可能在未来一到五年内冲击多达一半的初级白领岗位。这个时间从采访发生时起算。他说的是一个就业风险。ILO 与 NASK 同年估计，全球约四分之一的劳动者处在某种程度会受生成式 AI 影响的职业里。后一个数字衡量的是职业任务的暴露程度。到了 2026 年，Amodei 又用 Claude Code 说明，从生成代码到交付软件还得经过编译、测试和交接，企业使用这些工具的速度也受权限和原有流程影响。观察岗位变化时，这些部署环节比只看模型能不能写出代码更接近公司的实际决策。[Axios 第一手采访](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic)、[ILO／NASK 职业任务研究](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure)、[Amodei 接受 Dwarkesh Patel 采访](https://www.dwarkesh.com/p/dario-amodei-2)

李开复给出了另一种观察角度。他设想企业中人类员工与 AI 工作者的比例会从 9:1 变为 1:9，也提出团队需要有人对结果直接负责。这个比例说明他预想的组织变化，人类员工的总数还要看公司把新增能力用在哪里。比如，客户需求超过团队的交付能力时，更快的制作速度可能让公司接下更多订单。如果真正卡住业务的是客户获取或信任，同样的效率提升就可能只体现为成本下降。[李开复访谈，约 1:37 起](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s)

![节目中的组织示意：AI 和工作人员共同完成任务](../../public/articles/ai-predictions-work-and-income/organization-example.jpg)

*节目用动画演示人和 AI 的任务分工。*

我尤其关心新人怎么积累判断力。以前，新人会靠读日志、追调用和修小问题慢慢熟悉系统。如果这些活开始由工具先做，团队可以把学习放在验证环节。让新人先写下自己的排查假设，再看工具找到了什么，最后解释为什么改这一处、怎么知道其他地方没受影响。复盘时把做任务、审查和返工的时间放一起比较，才能看清总工时省在了哪儿。

## 生产变便宜之后，收入从哪里来？

马斯克谈过工作可能成为个人选择。孙正义估计，到 2040 年，超级智能和机器人可能承担相当于全球 GDP 约 20% 的经济活动。两人的设想都依赖技术的进展和采用规模，但市场总量只能说明可能做成多少事。要知道个人收入如何变化，还得追问谁拥有工具和渠道、谁承担成本、谁能分享剩下的收益。[美沙投资论坛现场录像](https://www.youtube.com/watch?v=E2bU6n7F9hM)、[孙正义原始访谈](https://www.nbim.no/en/news-and-insights/podcast/2026/masayoshi-son-superintelligence-open-source-risks-and-lessons-from-the-dot-com-era/)

几个提议的出发点不同。辛顿担心财富集中，提出全民基本收入来缓和失业和不平等。奥特曼讨论过分给每个人一份算力，可以自己用，也可以转售或捐赠。一个涉及怎么分配收入，另一个涉及谁能使用生产工具。即使每个人都能用同样的模型，能不能找到客户、交付结果、从中取得收入，也会受各自条件影响。[BBC 对辛顿的访谈](https://www.youtube.com/watch?v=em5sglAMpeo)、[奥特曼接受《All-In》访谈](https://www.youtube.com/watch?v=nSM0xd8xHUM&t=3125s)

IMF 的分析把生产率上升与不平等扩大的可能性放在一起看。Anthropic 在 2026 年 12 月的经济指数报告中，也观察到美国 AI 暴露程度较高的行业生产率增长更快，但其他因素同样可能参与其中。在该报告分析的总体工资和失业率指标上，AI 暴露程度较高与较低的行业还没有显示出清楚的差别。某个团队已经改变招聘和分工，与总体统计尚未出现同样清晰的变化，可以同时发生。[IMF 全球经济分析](https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity.)、[Anthropic 2026 年 12 月经济指数](https://www.anthropic.com/research/economic-index-december-2026-report)

## 后半段谈到教育、寿命，以及谁来做决定

4 分 30 秒之后，话题从工作可选转到孩子为什么学习。约 6 分钟，节目谈到能解题和会选题的区别，随后讨论 AI 自主决策。约 7 分半转向寿命，约 8 分钟用情境演绎想象调节情绪的设备。接近结尾时，节目把莫斯塔克的建议落到两个动作上。每天拿出一小时用 AI 做出一件东西，每周再找人一起做。李开复关于责任的讨论接得上这两条。做出东西后，团队得有人跟进被误解的需求、没覆盖到的情况，以及交付后出现的问题。这一段的主题依据公开时间轴梳理，莫斯塔克的具体建议也可在原访谈中听到。[莫斯塔克接受《Beyond Tomorrow》访谈](https://podcasts.apple.com/gb/podcast/emad-mostaque-ai-is-coming-your-job-has-500-days-left/id1795041554?i=1000806827646)

科斯拉设想，今天五岁的孩子到了二十五岁，可能无需走传统的求职路径也能维持较高的生活水平。这个设想取决于技术能否降低基本服务的成本，以及人们能否普遍用得上。就算这个方向成立，孩子仍需要学会选择值得做的事，以及发现工具什么时候理解错了。[科斯拉接受《Giant Ideas》访谈](https://podcasts.apple.com/au/podcast/silicon-valley-legend-vinod-khosla-whats-left-after/id1725729277?i=1000805498513)

赫拉利把自主决策的问题放到了贷款和招聘上。如果系统的判断关系到一个人能不能得到机会，当事人怎样查证依据、纠正资料、提出异议？辛顿从另一个角度讨论了人怎样保有选择权。他拿母婴关系作比喻，思考能力更强的系统能否被设计成主动照顾能力较弱的人。这是一个设计设想，落到具体产品里，仍需要解释谁能授权、谁能纠错。[赫拉利访谈逐字稿](https://lexfridman.com/yuval-noah-harari-transcript)、[辛顿接受钛媒体访谈](https://en.tmtpost.com/post/7825531)

寿命预测也需要先问清衡量什么。哈萨比斯在公开访谈中谈过 AI 加快药物研发。研发提速确实可以成为一个观察点，但从发现有潜力的药物到临床验证、再到改善长期健康，中间还有多道关。节目中归给哈萨比斯的“150 岁”仍待核对。莫斯塔克确实在访谈中提到 2035 至 2045 年，但他把这个区间放在技术进展顺利的前提下。两人谈到的指标也不同，药物研发速度可以用研发周期和试验结果衡量，长寿逃逸速度则要求剩余预期寿命持续提升。情绪调节的场景则让我想到另外几个问题：由谁设置目标，谁能看到相关数据，使用者能不能随时停下。[哈萨比斯接受 Rowan Cheung 采访](https://www.youtube.com/watch?v=4tVCHeAv0D4)

## 我会怎么用这十二个人的预测？

如果把这些材料做成 Skill，我会给每条判断存下原始出处、起算时间、适用范围和什么情况会让我修改判断。比如，追踪“初级岗位会减少”，就定期看同类公司的初级岗位数量、岗位要求和晋升路径。追踪“一个人能做更多”，则记录一个人可以交付的范围，以及为审查、维护和沟通花了多少时间。回头更新时，既能看到预测说中了哪一部分，也能找出自己的证据还缺在哪儿。

对我来说，最实际的起点还是手上的工作。下次有一个范围明确的需求，我会留下一份任务记录，看工具接走了哪一步，我在哪一步重新接手，最后交付有没有更稳。等这样的记录多几份，再来判断自己的时间是否应该更多放在理解用户、设计系统，还是审查和维护上。

## 十二位人物的预测、时间与出处

表中日期对应原始演讲、文章或节目的公开记录。节目中的资料画面有时来自更早的活动。找到同一人物谈过相关主题、但无法确认转述里某个数字时，表中会保留能核对的原文，并标明具体说法的状态。

| 人物 | 说了什么 | 发言或发布时间 | 原始出处与核对情况 |
| --- | --- | --- | --- |
| 埃隆·马斯克（Elon Musk） | 他设想工作在约 10 到 20 年后可能成为个人选择。他在另一场访谈里还设想，传统手机上的应用和操作系统会让位给 AI，联网的屏幕和音频设备仍有用途。 | 2025-11-19（工作）；2025-10-31（手机） | [CNBC 美沙投资论坛现场录像](https://www.youtube.com/watch?v=E2bU6n7F9hM)、[Joe Rogan 原始访谈，约 1:06:32 起](https://www.youtube.com/watch?v=O4wBUysNe2k&t=3992s)。 |
| 比尔·盖茨（Bill Gates） | 他预计人们在未来五年内能用自然语言让个人 Agent 跨应用办事。后来谈就业时，他担心白领约两年内就会受显著影响，蓝领约四年。他也讨论了各再晚两年的情景。 | 2023-11-09（Agent）；2026-08-27、2026-12-10（就业） | [Gates Notes 作者原文](https://www.gatesnotes.com/AI-agents)、[《大西洋月刊》访谈](https://www.youtube.com/watch?v=U4zGLSlLo5A&t=696s)、[《经济学人》访谈](https://www.youtube.com/watch?v=AMhMZsPBm-g&t=965s)。 |
| 萨姆·奥特曼（Sam Altman） | 他设想为每个人分配可自用、转售或捐出的 AI 算力，也预计软件工程 Agent 能承担部分初级工程任务。 | 2024 年 5 月（算力）；2025-02-09（工程 Agent） | [《All-In》原始访谈，约 52:05 起](https://www.youtube.com/watch?v=nSM0xd8xHUM&t=3125s)、[《Three Observations》作者原文](https://blog.samaltman.com/three-observations)。 |
| 孙正义（Masayoshi Son） | 他估计，到 2040 年，超级智能和机器人可能承担相当于全球 GDP 约 20% 的经济活动，规模约为每年 46 万亿美元。 | 2026-12-23，音频发布 | [挪威央行投资管理部门原始访谈录像，约 10:24 起](https://www.youtube.com/watch?v=cfiaTM2QP78&t=624s)、[节目官网](https://www.nbim.no/en/news-and-insights/podcast/2026/masayoshi-son-superintelligence-open-source-risks-and-lessons-from-the-dot-com-era/)、[36 氪访谈整理](https://eu.36kr.com/en/p/4125637709632002)。这个数字是他对 2040 年市场的估算。 |
| 李开复（Kai-Fu Lee） | 他预计，未来 3 到 5 年，企业里人类员工与 AI 工作者的比例可能从 9:1 变成 1:9。他也强调，要有人对 AI 参与的工作结果负责。 | 2026-12-07，节目发布 | [《Hello Monday》原始访谈，约 1:37 起](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s)。比例以人类员工在前、AI 工作者在后。 |
| 杰弗里·辛顿（Geoffrey Hinton） | 他主张用全民基本收入缓解岗位被替代带来的不平等，后来也讨论过用企业税，或对企业支付给 AI Agent 的报酬征税，以补充可能流失的工资税税基。 | 2024 年 5 月（基本收入）；2026-03-12（税收） | [BBC Newsnight 原始访谈](https://www.youtube.com/watch?v=em5sglAMpeo)、[Graham Lecture 现场录像，约 38:36 起](https://www.youtube.com/watch?v=jIlRVUabsT8&t=2316s)。 |
| 德米斯·哈萨比斯（Demis Hassabis） | 他预计 AI 会加快科学发现，尤其是药物研发，并讨论了通用人工智能可能带来的变化。 | 2026 年 5 月 | [Rowan Cheung 原始访谈](https://www.youtube.com/watch?v=4tVCHeAv0D4)。节目提到的“活到 150 岁”仍待核对。 |
| 尤瓦尔·赫拉利（Yuval Noah Harari） | 他预计，AI 会参与越来越多影响人的决定，例如贷款和招聘，也会生产影响人们判断的信息。 | 2023-07-17 | [Lex Fridman 访谈官方逐字稿，约 2:02:24](https://lexfridman.com/yuval-noah-harari-transcript)。 |
| 维诺德·科斯拉（Vinod Khosla） | 他预计技术可以降低专业服务的成本，并设想现在五岁的孩子到了二十五岁，可能无需走传统求职路径也能维持较高的生活水平。 | 2024 年 4 月（专业服务）；2026-12-03（五岁孩子，节目发布） | [TED2024 演讲逐字稿](https://www.ted.com/talks/vinod_khosla_12_predictions_for_the_future_of_technology?view=transcript)、[《Giant Ideas》原始访谈，约 22:31 起](https://podcasts.apple.com/au/podcast/silicon-valley-legend-vinod-khosla-whats-left-after/id1725729277?i=1000805498513)。 |
| 埃马德·莫斯塔克（Emad Mostaque） | 他预计部分认知劳动的价格可能趋近于零。他还设想，如果技术进展顺利，2035 至 2045 年可能接近所谓的长寿逃逸速度，即每过一年，剩余预期寿命增加超过一年。 | 2026-04-21（认知劳动）；2026-09-14（长寿），节目发布 | [《Doom Debates》原始访谈，约 15:56 起](https://www.youtube.com/watch?v=Y4JW5eWEFHk&t=956s)、[《The Jordan Harbinger Show》原始访谈逐字稿](https://www.jordanharbinger.com/emad-mostaque-surviving-the-coming-ai-jobs-apocalypse/)。 |
| 达里奥·阿莫代伊（Dario Amodei） | 他警告，未来 1 到 5 年内，AI 可能让多达一半的初级白领岗位消失。后来谈 Claude Code 时，他也指出，代码生成速度和企业采用速度不同，软件还需要编译、测试与交付。 | 2025-05-28（岗位）；2026-02-13（Claude Code） | [Axios 第一手采访](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic)、[Dwarkesh 原始访谈](https://www.dwarkesh.com/p/dario-amodei-2)。 |
| 黄仁勋（Jensen Huang） | 他认为，人们会越来越多地用自然语言让计算机完成任务，编程的门槛会随之降低。 | 2024-02-12 | [世界政府峰会主办方的现场报道](https://www.worldgovernmentssummit.org/media-hub/news/detail/omar-al-olama-interviews-founder-of-nvidia--who-will-shape-the-future-of-ai)。 |


## 十二位人物的演讲与访谈画面

点图可打开相应的演讲或访谈。

- [![埃隆·马斯克的The Joe Rogan Experience画面](https://i.ytimg.com/vi/O4wBUysNe2k/hqdefault.jpg)](https://www.youtube.com/watch?v=O4wBUysNe2k&t=3992s) **埃隆·马斯克** · The Joe Rogan Experience
- [![比尔·盖茨的《大西洋月刊》访谈画面](https://i.ytimg.com/vi/U4zGLSlLo5A/hqdefault.jpg)](https://www.youtube.com/watch?v=U4zGLSlLo5A&t=696s) **比尔·盖茨** · 《大西洋月刊》访谈
- [![萨姆·奥特曼的《All-In》访谈画面](https://i.ytimg.com/vi/nSM0xd8xHUM/hqdefault.jpg)](https://www.youtube.com/watch?v=nSM0xd8xHUM&t=3125s) **萨姆·奥特曼** · 《All-In》访谈
- [![孙正义的《In Good Company》访谈画面](https://i.ytimg.com/vi/cfiaTM2QP78/hqdefault.jpg)](https://www.youtube.com/watch?v=cfiaTM2QP78&t=624s) **孙正义** · 《In Good Company》访谈
- [![李开复的《Hello Monday》访谈画面](https://i.ytimg.com/vi/5Eg_znWK36Q/hqdefault.jpg)](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s) **李开复** · 《Hello Monday》访谈
- [![杰弗里·辛顿的BBC Newsnight 访谈画面](https://i.ytimg.com/vi/em5sglAMpeo/hqdefault.jpg)](https://www.youtube.com/watch?v=em5sglAMpeo) **杰弗里·辛顿** · BBC Newsnight 访谈
- [![德米斯·哈萨比斯接受 Rowan Cheung 采访的画面](https://i.ytimg.com/vi/4tVCHeAv0D4/hqdefault.jpg)](https://www.youtube.com/watch?v=4tVCHeAv0D4) **德米斯·哈萨比斯** · Rowan Cheung 访谈
- [![尤瓦尔·赫拉利的Lex Fridman Podcast画面](https://i.ytimg.com/vi/Mde2q7GFCrw/hqdefault.jpg)](https://www.youtube.com/watch?v=Mde2q7GFCrw&t=7344s) **尤瓦尔·赫拉利** · Lex Fridman Podcast
- [![维诺德·科斯拉的TED2024 演讲画面](https://i.ytimg.com/vi/Pj9QnO9rZkE/hqdefault.jpg)](https://www.youtube.com/watch?v=Pj9QnO9rZkE) **维诺德·科斯拉** · TED2024 演讲
- [![埃马德·莫斯塔克的《Doom Debates》访谈画面](https://i.ytimg.com/vi/Y4JW5eWEFHk/hqdefault.jpg)](https://www.youtube.com/watch?v=Y4JW5eWEFHk&t=956s) **埃马德·莫斯塔克** · 《Doom Debates》访谈
- [![达里奥·阿莫代伊接受 Dwarkesh Patel 采访的画面](https://i.ytimg.com/vi/n1E9IZfvGMA/hqdefault.jpg)](https://www.youtube.com/watch?v=n1E9IZfvGMA&t=756s) **达里奥·阿莫代伊** · Dwarkesh Podcast
- [![黄仁勋的世界政府峰会访谈画面](https://i.ytimg.com/vi/W-LDGCVEppc/hqdefault.jpg)](https://www.youtube.com/watch?v=W-LDGCVEppc) **黄仁勋** · 世界政府峰会访谈

## 资料整理

- 后半段的段落时间由 LinkDigest 公开时间轴辅助定位。
- [ILO／NASK：Generative AI and Jobs](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure)，2025-05-20。
- [IMF：AI Will Transform the Global Economy](https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity.)，2024-01-14。
- [Anthropic Economic Index：Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report)，2026-12-15。
