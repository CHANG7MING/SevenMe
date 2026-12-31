今天是 2026 年的最后一天。回看这一年，关于 AI 的讨论很多：模型能力在变强，产品越来越像助手。但落到普通人的生活里，问题反而更具体：它能不能替人完成工作，完成之后，岗位怎么分、收入从哪里来、人还能不能做决定。

我也是带着这三个问题，重新读了十二位科技人物的访谈、演讲和文章。他们中有人说工作会在十到二十年后成为选择，有人担心初级白领岗位最先受冲击，也有人讨论全民基本收入、AI 税和自动决策的责任。预测的时间表并不一致，但把他们在同一张桌子上对齐，能看到几个重复出现的主题：任务如何重组，收益如何分配，谁能保留选择权。

![十二位科技人物](../../public/articles/ai-predictions-work-and-income/twelve-grid-v3.svg)

这十二个人是：黄仁勋（英伟达）、比尔·盖茨（微软联合创始人）、萨姆·奥特曼（OpenAI）、达里奥·阿莫代伊（Anthropic）、李开复（创新工场、零一万物）、埃隆·马斯克（Tesla、SpaceX、xAI）、孙正义（软银）、杰弗里·辛顿（深度学习先驱）、尤瓦尔·赫拉利（历史学家）、维诺德·科斯拉（Khosla Ventures）、德米斯·哈萨比斯（Google DeepMind）和埃马德·莫斯塔克（Stability AI 创始人）。

他们的位置并不相同。黄仁勋的英伟达做 GPU 和 AI 算力；奥特曼、阿莫代伊和哈萨比斯分别在 OpenAI、Anthropic、Google DeepMind 做模型；马斯克手里的 Tesla 做电动车、自动驾驶和机器人，SpaceX 做火箭与卫星网络，xAI 做 Grok；孙正义、盖茨和科斯拉从资本、产业和公共讨论看 AI；李开复既做投资也做 AI 创业；辛顿、赫拉利和莫斯塔克则从研究、历史与生成式 AI 的实践出发提出判断。公司不同、立场不同，但他们在 2026 年都处在 AI 的第一线。

下面每一节先写他们说了什么，再写我为什么在意、哪些地方需要打问号。最后，我会把共同点、分歧和未来几年值得观察的信号收在一起。

## 十二个人，十二种判断

### 01 · 黄仁勋：编程门槛降低后，交付仍然是另一件事

[![黄仁勋在世界政府峰会上谈自然语言与编程](../../public/articles/ai-predictions-work-and-income/interviews/12-jensen-huang.jpg)](https://www.youtube.com/watch?v=W-LDGCVEppc)

*黄仁勋，2024 年世界政府峰会。*

黄仁勋在 2024 年的世界政府峰会上谈过一种变化：过去要先学习编程语言，才能让计算机按自己的想法做事；以后用自然语言说清楚需求，就有机会做出原型或小工具。他描述的不是“所有人都变成软件工程师”，而是制作软件的门槛下降。更准确地说，是把一个想法变成可运行东西的路径缩短了。[世界政府峰会现场报道](https://www.worldgovernmentssummit.org/media-hub/news/detail/omar-al-olama-interviews-founder-of-nvidia--who-will-shape-the-future-of-ai)

这让我想到，编程门槛降低以后，瓶颈并不会消失，只会换位置。能被自然语言描述的，通常是需求的外层；真正要交付一个软件，还需要知道这个需求要保护谁、哪些边界不能碰、怎样算成功、出了问题怎么恢复。以前这些判断被“会不会写代码”挡在后面；以后它们会更早暴露出来。换句话说，写代码可能不是最稀缺的部分，把问题定义清楚、把结果验证清楚，可能成为新的稀缺部分。

这不是说程序员会变得不重要。它更像是把“实现”从瓶颈里挪开，让需求、设计、验证、维护这些环节承压。一个组织如果只会生成原型，却不会维护和审查，得到的可能只是更多需要擦屁股的半成品。黄仁勋谈的是技术入口的变化；我关心的是，入口变宽之后，谁负责把入口里的东西变成可靠的交付。

### 02 · 比尔·盖茨：个人 Agent 是新的软件入口，就业时间表要分开看

[![比尔·盖茨在《大西洋月刊》访谈中](../../public/articles/ai-predictions-work-and-income/interviews/02-bill-gates.jpg)](https://www.youtube.com/watch?v=U4zGLSlLo5A&t=696s)

*比尔·盖茨（左），《大西洋月刊》访谈。*

比尔·盖茨在 2023 年写过，未来五年内，每个人都能用自然语言让个人 Agent 跨应用办事。他举的例子很日常：让 Agent 根据个人情况安排学习、整理信息、处理跨应用任务。到了 2026 年，他又用更直接的时间表谈就业：白领工作可能在大约两年内受到显著影响，蓝领工作可能在大约四年后受到影响。两个判断放在一起，一个是软件入口的变化，一个是就业节奏的变化。[盖茨的个人 Agent 文章](https://www.gatesnotes.com/AI-agents)、[《大西洋月刊》访谈](https://www.youtube.com/watch?v=U4zGLSlLo5A&t=696s)、[《经济学人》访谈](https://www.youtube.com/watch?v=AMhMZsPBm-g&t=965s)

个人 Agent 的意义在于，它可能把“使用软件”从打开一个应用，变成向一个助理描述目标。这个变化会影响软件的形态：应用不再只是等待用户点击的界面，也可能成为被 Agent 调用的能力。对普通用户来说，入口变得更简单；对企业来说，权限、审计、数据边界和错误传播变得更复杂。

就业时间表则需要分开看。一个 Agent 能完成某项任务，不等于公司会立刻重排岗位；公司还要采购工具、改流程、培训员工、承担错误成本。盖茨给出的两年、四年，更像是他观察到的压力顺序，而不是日程表。白领先受影响，是因为很多白领任务发生在屏幕和文档里；蓝领的物理环节需要机器人、现场设备和安全验证。我们可以把这两条放在一起看：屏幕里的工作先被重新组合，物理世界的变化更慢，但也更难逆转。

### 03 · 萨姆·奥特曼：如果算力成为生产资料，分配就不能只看市场

[![萨姆·奥特曼在 TED2025](../../public/articles/ai-predictions-work-and-income/interviews/03-sam-altman.jpg)](https://www.youtube.com/watch?v=5MWT_doo68k)

*萨姆·奥特曼，TED2025。*

萨姆·奥特曼提出过一个分配设想：给每个人一份 AI 算力，可以自己使用，也可以转售或捐赠。他也谈过软件工程 Agent 会承担部分初级工程任务。前者讨论的是生产资料的分配，后者讨论的是岗位内部的任务变化；两者合起来，其实在问同一个问题：AI 带来的产出，应该怎样进入普通人的生活？[《All-In》访谈](https://www.youtube.com/watch?v=nSM0xd8xHUM&t=3125s)、[《Three Observations》](https://blog.samaltman.com/three-observations)

“给每个人一份算力”听起来像技术方案，其实是一个政治经济学问题。如果模型和算力是新的生产资料，那么谁拥有、谁能使用、谁能把它变成收入，决定了AI 收益的分配。可转售、可捐赠，意味着这份算力不只是消费品，也可以是一种可交易的权益；但它不是现金，不能支付房租，也不能自动变成客户、渠道和能力。一个人能不能靠这份算力赚到钱，仍然取决于市场、技能和关系。

奥特曼的另一个判断更接近日常：软件工程 Agent 会接手一部分初级工程任务。这个方向与黄仁勋的“编程门槛下降”相似，但角度不同。黄仁勋说的是更多人能做出东西，奥特曼说的是职业内部的层次会被重排。两者都指向同一件事：入口变宽之后，中间层的训练、审查和协调会变得更重要。问题在于，初级岗位正好常被当作训练场；如果训练场被放大，学习路径就必须重新设计。

### 04 · 达里奥·阿莫代伊：最先承压的可能是初级白领岗位

[![达里奥·阿莫代伊接受 Dwarkesh Patel 采访](../../public/articles/ai-predictions-work-and-income/interviews/11-dario-amodei.jpg)](https://www.youtube.com/watch?v=n1E9IZfvGMA&t=756s)

*达里奥·阿莫代伊，Dwarkesh Patel 访谈。*

达里奥·阿莫代伊在 2025 年接受 Axios 采访时警告，AI 可能在未来一到五年内冲击多达一半的初级白领岗位。这个时间从采访发生时起算。他说的是风险，不是确定发生的结果；但“初级白领”这个限定很重要，因为那里有大量可以被拆分、被文档化、被自动化的任务。[Axios 访谈](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic)

到了 2026 年，他又用 Claude Code 说明，生成代码和交付软件之间还有很长的路：代码要编译、测试，改动要审查、交接，企业使用工具的速度还受权限和原有流程影响。这个补充让“岗位替代”变得更具体：能生成代码不等于能承担工程责任，能完成一项任务也不等于能替代一个岗位。[Dwarkesh 访谈](https://www.dwarkesh.com/p/dario-amodei-2)

我尤其关心初级岗位的“训练”功能。新人过去靠读日志、追调用、修小问题、被人 Review，慢慢形成判断力。如果这些任务先被 Agent 吃掉，公司要么设计新的训练方式，要么就会得到一支更难成长的团队。短期看，初级岗位数量可能下降；中期看，资深人员的供给也会受影响。这个矛盾，比“AI 会不会抢工作”更难解决。

### 05 · 李开复：从 9:1 到 1:9，组织不能只留下更少的人

[![李开复在《Hello Monday》访谈中](../../public/articles/ai-predictions-work-and-income/interviews/05-kai-fu-lee.jpg)](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s)

*李开复，《Hello Monday》访谈。*

李开复预计，未来三到五年，企业里人类员工与 AI 工作者的比例可能从 9:1 变成 1:9。他同时强调，团队里要有人对 AI 参与的工作结果负责。这两个判断要一起读：比例变化描述的是任务容量，责任讨论的是组织结构。[《Hello Monday》访谈](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s)

“1:9”不是一个可以直接换算成裁员比例的数字。人类员工和 AI 工作者的职责、可靠性、成本并不相同；一家公司也可能在效率提升后接下更多订单，反而增加总工作量。这个比例更像是在提示：当 AI 能承担更多执行任务，组织中人的角色会集中到定义问题、分配任务、审查结果和承担责任上。

但“有人负责”不能停留在口号。责任需要落到可以追溯的决定：谁批准了这条规则，谁看过这个样本，谁有权要求人工复核，谁在出事后修复数据。如果 AI 工作者的产出没有责任链，组织就会得到一种奇怪的分工：效率提高了，出问题时却找不到人负责。李开复的提醒，实际上是在说，组织不能只减少执行者，还要重建责任结构。

### 06 · 埃隆·马斯克：工作成为选择之前，先要回答谁拥有机器

[![埃隆·马斯克在美沙投资论坛上](../../public/articles/ai-predictions-work-and-income/interviews/01-elon-musk.jpg)](https://www.youtube.com/watch?v=E2bU6n7F9hM)

*埃隆·马斯克，2025 年美沙投资论坛。*

埃隆·马斯克在 2025 年的美沙投资论坛上设想，大约十到二十年后，工作可能成为个人选择。他在另一场访谈里还设想，传统手机上的应用和操作系统会让位给 AI，联网的屏幕和音频设备仍然有用。这两个设想看起来一个关于收入，一个关于设备，其实都指向 AI 成为通用入口后的生活形态。[美沙投资论坛现场录像](https://www.youtube.com/watch?v=E2bU6n7F9hM)、[Joe Rogan 访谈](https://www.youtube.com/watch?v=O4wBUysNe2k&t=3992s)

“工作成为选择”是一个很有吸引力的说法，但它需要一整套前提：生产足够便宜，基本生活有保障，机器和算法带来的收益能被广泛分配。如果机器人和 AI 归少数人所有，工作变成了选择，对没有资产的人可能只是“没有工作”。这也解释了为什么分配问题不能留到最后：当劳动不再是主要收入来源，社会就需要新的收入来源。

我并不把十到二十年当成承诺。技术进展、能源、机器人、政治制度都会改变时间表。但这个判断把一个问题提前了：如果工作真的不再是多数人必须做的事，身份、收入、教育和社会参与要靠什么维持？马斯克提供的是一个远景，不是一个已经设计好的制度答案。

### 07 · 孙正义：2040 年的 20% GDP，是一个总量问题

[![孙正义在 FII Institute 第 8 届会议上](../../public/articles/ai-predictions-work-and-income/interviews/04-masayoshi-son.jpg)](https://www.youtube.com/watch?v=Zx7HLytya-w)

*孙正义，FII Institute 第 8 届会议。本节数字来自他在 NBIM 播客中的访谈。*

孙正义在 2026 年 12 月的 NBIM 播客中估计，到 2040 年，超级智能和机器人可能承担相当于全球 GDP 约 20% 的经济活动，规模约为每年 46 万亿美元。他还谈到自己对超级智能增长速度的判断，以及开源模型在责任归属上的风险。这是一个非常大胆的估算，适合用来讨论量级，不适合当作精确预言。[NBIM 播客](https://www.nbim.no/en/news-and-insights/podcast/2026/masayoshi-son-superintelligence-open-source-risks-and-lessons-from-the-dot-com-era/)、[36 氪访谈整理](https://eu.36kr.com/en/p/4125637709632002)

20% 的 GDP 是生产总量，不是收入分配。即使这个估算成立，还要回答几个问题：这些产出由谁拥有，利润流向谁，税收如何收取，价格会不会下降，普通人是否能以更低成本获得医疗、教育、住房和出行。更大的蛋糕不等于每个人都会分到更大的一块；如果所有权集中，产出增加也可能伴随收入分化。

孙正义的价值在于把“AI 能做出多少事”放到了宏观经济尺度。这个尺度和普通人感受之间存在距离：一个人关心的是工资、房租和医疗账单，而不是全球 GDP 的百分比。把两者放在一起看，才能理解为什么“技术增长了”和“我过得更好”之间，需要一整套分配机制。

### 08 · 杰弗里·辛顿：全民基本收入、AI 税，以及“照顾”的比喻

[![杰弗里·辛顿在 BBC Newsnight 访谈中](../../public/articles/ai-predictions-work-and-income/interviews/06-geoffrey-hinton.jpg)](https://www.youtube.com/watch?v=em5sglAMpeo)

*杰弗里·辛顿（左），BBC Newsnight 访谈。*

杰弗里·辛顿担心 AI 带来的财富集中，提出全民基本收入来缓和失业和不平等。后来他又讨论过用企业税，或对企业支付给 AI Agent 的报酬征税，来补上可能流失的工资税税基。他还用一个母婴关系的比喻讨论人类和更强智能系统之间的关系：一个能力更强的系统，能不能被设计成主动照顾能力较弱的系统，而不是只追求自己的目标？[BBC 访谈](https://www.youtube.com/watch?v=em5sglAMpeo)、[Graham Lecture](https://www.youtube.com/watch?v=jIlRVUabsT8&t=2316s)、[钛媒体访谈](https://en.tmtpost.com/post/7825531)

这两条线放在一起很有意思。全民基本收入回答“钱从哪里来、发给谁”，AI 税回答“税基怎么跟着生产方式变化”。如果工资税随着自动化减少，而利润和算力收益上升，税收结构就不能继续假设大多数人都有工资。否则，社会保障会同时面对失业和财政收入下降的双重压力。

“照顾”的比喻则把选择权带进了技术设计。一个能力更强的系统，可以用效率最高的方式完成任务，也可以用尊重人的方式完成任务；这两种方式可能同样“正确”，但后果不同。要让系统照顾弱者，需要明确谁能授权、谁能纠正、谁能在系统犯错时停下来。这些都不是单靠模型能力就能解决的问题。

### 09 · 尤瓦尔·赫拉利：当 AI 进入贷款和招聘，选择权需要可核查

[![尤瓦尔·赫拉利在 Lex Fridman 播客中](../../public/articles/ai-predictions-work-and-income/interviews/08-yuval-noah-harari.jpg)](https://www.youtube.com/watch?v=Mde2q7GFCrw&t=7344s)

*尤瓦尔·赫拉利，Lex Fridman Podcast。*

尤瓦尔·赫拉利把自主决策的问题放到了贷款和招聘上。如果系统的判断关系到一个人能不能得到机会，当事人怎样知道依据是什么、怎样纠正错误资料、怎样提出异议？他也担心，AI 会生产大量影响人们判断的信息，让“谁来讲故事”变得更重要。[Lex Fridman 访谈逐字稿](https://lexfridman.com/yuval-noah-harari-transcript)

这里的“选择权”不是消费者在几个产品之间挑选，而是人在影响自己生活的决定面前有没有发言权。一个贷款模型拒绝了申请，可能涉及数据错误、代理变量和模型偏差；一个招聘系统筛选掉候选人，可能连解释都没有。即使系统只是“辅助”，只要它的建议足够强，实际决定就可能由它做出。

要保留选择权，需要几件很具体的东西：数据可查看、结果可解释、错误可申诉、人工可复核、系统可停用。这些要求听起来像合规，其实是权力分配。谁能让系统停下，谁就保留了最终决定权。赫拉利的提醒是，AI 不只是生产效率问题，也会改变人和制度之间的权力关系。

### 10 · 维诺德·科斯拉：专业服务变便宜，才可能让“工作可选”变得现实

[![维诺德·科斯拉在 TED2024 演讲](../../public/articles/ai-predictions-work-and-income/interviews/09-vinod-khosla.jpg)](https://www.youtube.com/watch?v=Pj9QnO9rZkE)

*维诺德·科斯拉，TED2024。*

维诺德·科斯拉在 TED2024 演讲中提出过一组预测，其中一条是技术会降低专业服务的成本。到了 2026 年，他又设想：今天五岁的孩子到了二十五岁，可能不需要走传统的求职路径，也能维持较高的生活水平。这个设想的前提，是医疗、教育、法律、金融等服务变得便宜而容易获得。[TED2024 演讲逐字稿](https://www.ted.com/talks/vinod_khosla_12_predictions_for_the_future_of_technology?view=transcript)、[《Giant Ideas》访谈](https://podcasts.apple.com/au/podcast/silicon-valley-legend-vinod-khosla-whats-left-after/id1725729277?i=1000805498513)

这比“发多少钱”更接近生活。一个人需要的不是抽象的 GDP，而是看得起病、上得起学、打得起官司、有一个安全的地方住。如果这些服务的成本真的下降，同样的收入能买到更多生活；如果它们仍然昂贵，即使技术生产率提高，普通人的压力也未必减轻。

但服务变便宜不会自动发生。医疗、教育和法律服务有专业责任、监管、许可和信任机制；AI 可以降低一部分制作和检索成本，却不能代替临床验证、资格判断和责任承担。科斯拉的预测提醒我，判断“工作可选”是否接近现实，不能只看工资，也要看基本服务的价格和可及性。

### 11 · 德米斯·哈萨比斯：AI 可能加速科学，但科学仍需要验证

[![德米斯·哈萨比斯接受 Rowan Cheung 采访](../../public/articles/ai-predictions-work-and-income/interviews/07-demis-hassabis.jpg)](https://www.youtube.com/watch?v=4tVCHeAv0D4)

*德米斯·哈萨比斯（右）接受 Rowan Cheung 采访。*

德米斯·哈萨比斯在 2026 年的公开访谈中谈到，AI 会加快科学发现，尤其是药物研发；他也讨论了通用人工智能可能带来的变化。这个方向与“工作被替代”的讨论不同：它关心的是 AI 能不能帮助人类解决更难的问题，例如疾病、材料和能源。[Rowan Cheung 访谈](https://www.youtube.com/watch?v=4tVCHeAv0D4)

科学发现的好处很具体，但时间尺度也很长。AI 可以缩短文献检索、分子筛选和实验设计的周期，从发现一个有潜力的靶点到证明药物对人有效，还要经过临床试验、监管审查和长期随访。把“发现变快”直接说成“寿命延长”会跳过很多环节。我看到的某些转述提到他谈过“活到 150 岁”，但我没有找到可以直接核对的原始表述，因此不把这个数字当作论据。

这让我对“AI 预测”多了一层警惕：越是听起来激动人心的说法，越要问清它衡量的是哪一个环节。药物研发的速度可以用研发周期和试验结果衡量；长寿则是另一个指标，需要长期健康数据。两者之间不是一条直线。

### 12 · 埃马德·莫斯塔克：认知劳动的价格，和长寿的另一个时间表

[![埃马德·莫斯塔克（右）在《Doom Debates》访谈中](../../public/articles/ai-predictions-work-and-income/interviews/10-emad-mostaque.jpg)](https://www.youtube.com/watch?v=Y4JW5eWEFHk&t=956s)

*埃马德·莫斯塔克（右），《Doom Debates》访谈。*

埃马德·莫斯塔克预计，部分认知劳动的价格可能趋近于零；他也给了一个更耸动的时间窗口：一些工作可能只剩约 500 天。他还设想，如果技术进展顺利，2035 至 2045 年可能接近所谓的长寿逃逸速度，即每过一年，剩余预期寿命增加超过一年。[《Doom Debates》访谈](https://www.youtube.com/watch?v=Y4JW5eWEFHk&t=956s)、[《The Jordan Harbinger Show》访谈](https://www.jordanharbinger.com/emad-mostaque-surviving-the-coming-ai-jobs-apocalypse/)、[《Beyond Tomorrow》访谈](https://podcasts.apple.com/gb/podcast/emad-mostaque-ai-is-coming-your-job-has-500-days-left/id1795041554?i=1000806827646)

“认知劳动价格趋近于零”需要拆开看。标准化、可验证、可批量处理的任务，价格下降最快；需要信任、上下文、责任和人际关系的任务，价格不会同时归零。即使某项任务的价格下降，工资也未必同步下降，因为工资还包含时间、责任、风险和替代选择。这个判断更像一个压力测试：哪些工作会被压价，哪些工作会因为稀缺而变得更贵？

长寿逃逸速度则是另一个话题。它要求每过一年，剩余预期寿命的增加超过一年；这是一个持续改善的指标，不是某一种药物或某一年的突破。莫斯塔克把它放在“技术进展顺利”的条件下，这个限定很重要。把它当成确定会发生的事，就会忽略从实验室到临床、从个体到人群的漫长验证。

## 把十二个人放在一起看

### 工作：先被拆掉的是任务，不是整份工作

![工作：任务被拆开与重新分配的示意图](../../public/articles/ai-predictions-work-and-income/synthesis-work.svg)

十二个人里，最一致的一点是：AI 先进入的是任务，而不是整份工作。黄仁勋说编程门槛下降，盖茨说 Agent 会接管跨应用任务，奥特曼说软件工程 Agent 会接手初级工程任务，阿莫代伊说初级白领岗位最先承压，李开复说人机比例会变化。这些说法使用的是不同尺度，但都指向同一个过程：任务被拆分、重新组合，岗位随后才调整。

这个过程有两面。一面是效率：过去排不上日程的尝试可以做了。Anthropic 的内部调查里，受访者估计约 27% 的 Claude 辅助工作在没有它的情况下原本不会做，比如开发内部仪表盘，或尝试此前嫌成本太高的方案。另一面是结构：当执行任务变便宜，审查、验证、协调和承担责任会变得更贵。[Anthropic 内部工作研究](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)

国际劳工组织与 NASK 在 2025 年的研究估计，全球约四分之一的劳动者处于受生成式 AI 影响的职业中。这个数字衡量的是任务暴露，不是失业率。一个职业里可能有很多任务受影响，但岗位仍然存在；也可能任务暴露不高，岗位却被组织调整。把“任务暴露”读成“岗位消失”，会制造不必要的恐慌；反过来，只盯着岗位总数，也会漏掉新人入口正在收窄的问题。[ILO／NASK 研究](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure)

2026 年 2 月，ILO 又发布了一份研究简报，专门比较几种“AI 暴露”指标，并说明它们能解释什么、不能解释什么。它仍在引用 2025 年的 ILO–NASK 指数，我没有找到 ILO–NASK 在 2026 年另行发布一套新的全球指数。这份简报也再次提醒：暴露指标衡量的是技术上可能被自动化或改变的任务，不是就业结果；它不能直接预测岗位消失、生产率收益或再培训需求。把它当成绝对权威，或把“四分之一”当成“四分之一的人会失业”，都超出了这份研究能支持的范围。[ILO 2026 年研究简报](https://www.ilo.org/sites/default/files/2026-05/Research%20Brief_Workers%20exposure%20to%20AI_updated.pdf)

### 收入：生产率上升，不等于工资自动上升

![收入：产出如何流向工资、利润和公共收益的示意图](../../public/articles/ai-predictions-work-and-income/synthesis-income.svg)

马斯克和孙正义谈的是总量：工作可能成为选择，超级智能和机器人可能贡献巨大的经济活动。奥特曼谈的是生产资料：如果算力是新的资产，应该怎样分配。辛顿谈的是再分配：全民基本收入、AI 税和新的税收结构。科斯拉谈的是成本：专业服务变便宜，才可能让“工作可选”变成生活现实。

这些人的共同点是，都把“技术增长”和“个人收入”之间的距离摆了出来。孙正义的 20% GDP 不是 20% 的家庭收入；马斯克的“工作可选”需要生产足够便宜；奥特曼的“一份算力”需要能转化为收入；辛顿的 UBI 和 AI 税需要政治决定。技术决定能做出多少东西，制度决定这些东西如何被拥有、使用和分配。

目前的总体数据还没有给出一个确定结论。IMF 的分析把生产率上升和不平等扩大的可能性放在一起；Anthropic 在 2026 年 12 月的经济指数报告中，观察到美国 AI 暴露程度较高的行业生产率增长更快，但在总体工资和失业率指标上，AI 暴露程度较高和较低的行业还没有显示出清楚差别。某个团队已经改变招聘和分工，与总体统计尚未出现同样清晰的变化，可以同时发生。[IMF 分析](https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity)、[Anthropic 经济指数](https://www.anthropic.com/research/economic-index-december-2026-report)

### 选择权：从“能不能用”到“能不能拒绝”

![选择权：解释、申诉与停用三个动作的示意图](../../public/articles/ai-predictions-work-and-income/synthesis-choice.svg)

赫拉利担心 AI 进入贷款和招聘，哈萨比斯谈科学发现，辛顿用“照顾”作比喻。这些讨论把选择权从消费场景扩展到了三个层面：作为劳动者，能不能拒绝不合理的任务分配；作为消费者，能不能知道服务由谁决定；作为公民，能不能要求系统解释、纠错、申诉和停用。

这不是技术团队单独能解决的问题。一个贷款模型可以被设计成“只做建议”，也可以被设计成“自动拒绝”；一个招聘系统可以只提供排序，也可以直接排除候选人。同样的技术能力，放在不同的制度里，会产生不同的选择权。需要的是可追溯的数据、可解释的结果、可操作的申诉和可以承担责任的人。

教育在这里变得关键，不只是因为要学编程。如果任务被自动化，人更需要学会挑选值得做的事、判断结果是否可信、在信息过载时形成自己的判断。赫拉利担心“谁来讲故事”会影响人的选择；我认为，教育要保护的正是这种判断力，而不是让下一代和机器比谁记得多。

### 科学和寿命：需要更长的时间尺度

![科学与寿命：发现、临床与长期健康的验证链示意图](../../public/articles/ai-predictions-work-and-income/synthesis-science.svg)

哈萨比斯和莫斯塔克把话题拉到科学和寿命。一个谈 AI 加速药物研发，一个谈长寿逃逸速度。两者的共同点是，技术进展可能改变人类面对疾病和衰老的方式；不同点是，它们的验证链完全不同。

药物研发的速度可以用研究周期、临床试验和监管审批来衡量；长寿逃逸速度要求每过一年，剩余预期寿命增加超过一年。后者是一个持续改善的指标，不是单次突破。AI 可以加速发现，但不能跳过临床试验、安全性和长期效果。把这两个问题放在一起看，才不会被单个数字带走。

## 总结与展望

站在 2026 年的最后一天回看，把十二个人放在一起，我得到的是三个判断，而不是一份未来时间表。

第一，接下来几年，变化更可能先发生在任务层、团队层，而不是“某个职业突然消失”。程序员、工程师、设计师、研究员、管理者都会看到任务被重新分配；新人入口、审查环节和跨部门协作会先出现紧张。企业需要重新设计训练路径，而不是只把工具发给员工。

第二，收入分配会比很多人想的更早成为核心问题。如果算力和机器人成为主要生产资料，“谁拥有”会直接影响“谁受益”；如果工资税税基缩小，全民基本收入、AI 税、算力分红就会从边缘讨论变成现实议题。当前统计数据还没有给出确定答案，但制度调整往往需要比技术更长的准备时间。

第三，选择权会成为 AI 产品设计的一部分。可解释、可申诉、可停用、可追责，不该是附加功能，而应该和性能一起被设计。对个人来说，选择权也意味着有能力判断什么值得做、什么结果不可信、什么时候应该停下来。

### 普通人怎么办？

我不想给“所有人都去学编程”或“辞职 all in AI”这类建议。对没有太多资本、靠工资生活的人来说，更现实的是把 AI 用成工具，同时保住自己的判断和退路。

- 先把 AI 用在你现在的工作里。拿一个真实任务试：写清目标、给上下文、让它先做，再自己验证；记录哪些步骤省了时间、哪些错误要返工。
- 把结果做成证据。做过什么、省了多少、哪里出了问题，都留下记录。以后谈加薪、换工作或接单，这比“我会用 AI”更有说服力。
- 学怎么验收，而不是只学怎么提问。能判断答案对不对、来源可靠不可靠、什么时候需要人工复核，是普通人最值得练的能力。
- 保住你的关系、客户和信用。AI 可以生成内容，但不能替你取得信任、承担后果；这些恰恰是没有资本的人能慢慢积累的筹码。
- 用小成本试，不要把全部储蓄押在“转行”上。先用免费工具、一个小副业或一个内部项目验证，再决定要不要投入更多时间和钱。
- 不要独自承担制度问题。全民基本收入、AI 税、劳动保护、再培训，不是个人努力就能解决的；普通人可以关注、讨论并支持这些安排，而不是把一切归咎于自己不够努力。

对一线岗位的人来说，还有一个现实判断：依赖现场、设备、信任和责任的环节，通常比纯屏幕任务慢。与其追着“下一个最热模型”，不如先看清自己工作里哪些部分能被工具放大，哪些部分必须靠人负责。

### 如果已经失业了呢？

如果你已经失业，我建议把顺序倒过来：先稳住现金流和身体，再决定往哪里走。不是先报一个“AI 转型班”，也不是先和别人的进度比较。

失业不一定是你的问题。公司收缩、行业周期、岗位被重组、家庭所在地和运气都会起作用。把一切归因于“我没有跟上 AI”，既不准确，也会消耗你本来应该用来行动的力量。

可以先做这些事：

- 先止血。算清房租、吃饭、交通、债务等固定支出；按当地政策确认失业金、社保、临时救助或培训补贴；能延期的账单先延期，尽量不碰高息借款。
- 先找现金流，再找长期方向。兼职、临时工、外包、旧客户返单、现场安装、维修、门店、照护等，不一定体面，但能让你有时间选择。不要让“等待理想岗位”耗尽储蓄。
- 选择“AI 会放大”的岗位，而不只是追“AI 不会碰”的岗位。销售、客户成功、现场服务、维修、合规、运营、照护中的信任和交付环节，往往可以先被工具放大；纯屏幕、重复、低判断的入门任务，面临的压力更大。
- 用 AI 降低找工作的成本。按真实经历改简历、研究岗位、练面试、补一个小技能；不要虚构经历，也不要把 AI 写的内容直接投出去。
- 做一件能拿出来看的东西。用一两个星期做一个真实的小项目、一份流程改进、一份案例记录，或者帮一个熟人解决小问题；让别人看到你能交付什么，而不只是“学过什么”。
- 别一个人扛。和家人说清预算，找前同事、同学、本地社群帮你问机会；可以散步、规律吃饭、设置每天固定的找工作时段。长期失业带来的孤立感，有时比岗位变化本身更伤人。

如果你在一线岗位，先抓住现场、设备、信任和责任这些仍需要人的环节；如果你在办公室，先从每天重复最多、最容易验证的一块开始。不要把“找到工作”当成一场和 AI 的比赛，它更像一次重新安排自己的时间和筹码。

2027 年，我会先关注几个信号：

- 初级岗位的招聘数量、岗位描述和晋升路径有没有变化；
- 企业在 AI 产出上投入多少审查、验证和返工时间；
- 医疗、教育、法律等专业服务的价格和可及性；
- 算力分配、全民基本收入、AI 税的试点和立法讨论；
- 贷款、招聘等自动决策系统的解释、申诉和人工复核机制；
- AI 在药物研发和临床结果上的实际进展，而不是只看发现阶段的新闻。

如果这些信号变化得慢，AI 对工作的影响可能更多表现为任务重排，而不是大规模失业；如果变化得快，收入分配和选择权的问题会更早到来。无论哪种情况，我更愿意把“工作、收入与选择权”当作观察 AI 的三个坐标，而不是只问它会不会取代谁。

## 写在最后

2026 年的最后一天，祝大家新年快乐。

明年还会有新的模型、新的预测，也会有人继续告诉你“再不跟上就晚了”。但工作、收入和选择权，不是靠焦虑追出来的。愿新的一年，我们少一点被时间表推着走，多一点自己的判断、节奏和选择。

2027 年，愿我们都能找到自己的答案。

## 资料与出处

- 黄仁勋：[世界政府峰会现场报道](https://www.worldgovernmentssummit.org/media-hub/news/detail/omar-al-olama-interviews-founder-of-nvidia--who-will-shape-the-future-of-ai)；[访谈画面](https://www.youtube.com/watch?v=W-LDGCVEppc)。
- 比尔·盖茨：[Gates Notes：AI agents](https://www.gatesnotes.com/AI-agents)；[《大西洋月刊》访谈](https://www.youtube.com/watch?v=U4zGLSlLo5A&t=696s)；[《经济学人》访谈](https://www.youtube.com/watch?v=AMhMZsPBm-g&t=965s)。
- 萨姆·奥特曼：[《All-In》访谈](https://www.youtube.com/watch?v=nSM0xd8xHUM&t=3125s)；[《Three Observations》](https://blog.samaltman.com/three-observations)；[TED2025 访谈](https://www.youtube.com/watch?v=5MWT_doo68k)。
- 达里奥·阿莫代伊：[Axios 访谈](https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic)；[Dwarkesh 访谈](https://www.dwarkesh.com/p/dario-amodei-2)；[访谈画面](https://www.youtube.com/watch?v=n1E9IZfvGMA&t=756s)。
- 李开复：[《Hello Monday》访谈](https://www.youtube.com/watch?v=5Eg_znWK36Q&t=97s)。
- 埃隆·马斯克：[美沙投资论坛现场录像](https://www.youtube.com/watch?v=E2bU6n7F9hM)；[Joe Rogan 访谈](https://www.youtube.com/watch?v=O4wBUysNe2k&t=3992s)。
- 孙正义：[NBIM 播客](https://www.nbim.no/en/news-and-insights/podcast/2026/masayoshi-son-superintelligence-open-source-risks-and-lessons-from-the-dot-com-era/)；[36 氪访谈整理](https://eu.36kr.com/en/p/4125637709632002)；[FII Institute 访谈画面](https://www.youtube.com/watch?v=Zx7HLytya-w)。
- 杰弗里·辛顿：[BBC Newsnight 访谈](https://www.youtube.com/watch?v=em5sglAMpeo)；[Graham Lecture](https://www.youtube.com/watch?v=jIlRVUabsT8&t=2316s)；[钛媒体访谈](https://en.tmtpost.com/post/7825531)。
- 尤瓦尔·赫拉利：[Lex Fridman 访谈逐字稿](https://lexfridman.com/yuval-noah-harari-transcript)；[访谈画面](https://www.youtube.com/watch?v=Mde2q7GFCrw&t=7344s)。
- 维诺德·科斯拉：[TED2024 演讲逐字稿](https://www.ted.com/talks/vinod_khosla_12_predictions_for_the_future_of_technology?view=transcript)；[《Giant Ideas》访谈](https://podcasts.apple.com/au/podcast/silicon-valley-legend-vinod-khosla-whats-left-after/id1725729277?i=1000805498513)；[TED2024 画面](https://www.youtube.com/watch?v=Pj9QnO9rZkE)。
- 德米斯·哈萨比斯：[Rowan Cheung 访谈](https://www.youtube.com/watch?v=4tVCHeAv0D4)。
- 埃马德·莫斯塔克：[《Doom Debates》访谈](https://www.youtube.com/watch?v=Y4JW5eWEFHk&t=956s)；[《The Jordan Harbinger Show》访谈](https://www.jordanharbinger.com/emad-mostaque-surviving-the-coming-ai-jobs-apocalypse/)；[《Beyond Tomorrow》访谈](https://podcasts.apple.com/gb/podcast/emad-mostaque-ai-is-coming-your-job-has-500-days-left/id1795041554?i=1000806827646)。
- 数据与背景：[ILO／NASK：Generative AI and Jobs](https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure)；[ILO 2026 年研究简报：Workers’ exposure to AI](https://www.ilo.org/sites/default/files/2026-05/Research%20Brief_Workers%20exposure%20to%20AI_updated.pdf)；[IMF：AI Will Transform the Global Economy](https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity)；[Anthropic Economic Index：Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report)；[Anthropic 内部工作研究](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)。

图片说明：封面头像取自 [Wikimedia Commons](https://commons.wikimedia.org/) 的公开人物肖像，编辑时做了裁切；人物章节图片来自对应访谈、演讲或公开对话的视频画面，点击图片可打开来源视频；文中的原创示意图为本文制作。原文链接与画面核对至 2026 年 12 月 31 日。
