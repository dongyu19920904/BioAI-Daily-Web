---
linkTitle: AI生命延续学日报
title: 'AI生命延续学日报 2026/12/11'
breadcrumbs: false
next: /2026-12/2026-12-11
description: '2026-12-11 AI生命延续学日报：沉默一个蛋白，小鼠在高频听力丧失前保住了听觉；礼来新型减重药在 80 周试验中超过自家 Zepbound；表观基因组编辑首个在美开放的临床研究报告六月数据。聚焦来源、证据阶段和实际应用距离。'
cascade:
  type: docs
---

## **今日摘要**

```
一种减重药在临床试验中减重效果超过现有同类药物，但副作用停药率约为两倍。
表观基因组编辑在早期人体试验中显示出改善肌肉的初步信号，但尚无对照组。
该减重试验仍处于临床阶段，尚未获批上市，结果不代表已确认疗效。
```

## **🔥 今日焦点 TOP 9**

### 1. 沉默一个蛋白，小鼠在高频听力丧失前保住了听觉

研究人员在 Lifespan.io 的[报道](https://lifespan.io/a-promising-target-for-preserving-hearing/)中确认，热休克蛋白 Hspa13（一种在细胞承受压力时帮助维持蛋白质正常折叠的分子，常驻于细胞内质网）在快速失聪的 DBA/2J 小鼠内耳中高度激活，8 周龄时内耳毛细胞和传导神经元同步凋亡，与 Hspa13 的上调时间吻合。研究者通过腺相关病毒（AAV，一种常用于基因递送的载体）在失聪发生前将其沉默，处理组小鼠能听到对照组听不到的高频声音。目前关键实验仅在快速失聪的近交系小鼠中完成，对普通小鼠或人类是否有同等效果尚不清楚，且该蛋白家族在不同组织中功能存在差异，沉默它可能影响其他应激反应通路。

[![来源配图：A Promising Target for Preserving Hearing](https://lifespan.io/wp-content/uploads/2026/12/DNA-262x187.png)](https://lifespan.io/a-promising-target-for-preserving-hearing/)

### 2. 礼来新型减重药在 80 周试验中超过自家 Zepbound

礼来（Eli Lilly）将在研药物瑞他鲁肽（retatrutide）直接与公司旗下现有减重药 Zepbound（替尔泊肽）对照测试，据 [Longevity.Technology 的报道](https://longevity.technology/news/lillys-retatrutide-beats-its-own-zepbound-head-on/)，80 周后瑞他鲁肽组平均减重 25.7%，Zepbound 组为 20.3%。两者都作用于调节食欲和代谢的肠促激素受体，但瑞他鲁肽同时激活三种受体，Zepbound 只激活两种。代价是副作用停药率约为 Zepbound 的两倍；瑞他鲁肽目前仍处于临床试验阶段，尚未获批上市。

[![来源配图：Lilly’s retatrutide beats its own Zepbound head-on](https://longevity.technology/wp-content/uploads/2026/12/lillys-retatrutide-beats-its-own-zepbound-head-on-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/lillys-retatrutide-beats-its-own-zepbound-head-on/)

### 3. 表观基因组编辑首个在美开放的临床研究报告六月数据

表观基因组编辑不切割 DNA，而是通过在特定位点增加或移除化学标记（甲基化）来开关基因。据 [GEN 的报道](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/)，Epicrispr Biotechnologies 的 EPI-321 是目前美国唯一一个处于开放临床研究阶段的表观遗传编辑疗法，靶向肌肉萎缩症 FSHD。12 名入组患者中首批 6 名在六个月后显示出肌肉体积和力量改善，以及 DUX4 相关生物标记物下降；这是开放标签初步数据，尚无对照组，不能据此判断疗效。同一领域，nChroma Bio 的慢性乙肝表观沉默疗法 CRMA-1001 已于 2026 年 11 月宣布终止入组并重组。

[![来源配图：Epigenomics Hits the Mark](https://www.genengnews.com/wp-content/uploads/2026/12/Labant_Epigenome_Epicrispr-1-scaled.jpg)](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/)

### 4. AI 辅助分子生成框架在蛋白质结合设计中达到当前最优

预印本 [FragMCTS](https://papers.cool/arxiv/2612.16789) 提出将大语言模型（LLM）与蒙特卡洛树搜索（MCTS，一种通过模拟反复探索最优选择的搜索算法）结合，用于同时满足多个性质要求的药物分子设计。与依赖固定片段库的既有方法不同，FragMCTS 在搜索过程中持续用新生成的分子扩充片段库，在双靶点和多性质基准测试中达到当前最优分数。结构分析显示生成片段参与了预测的蛋白质-配体相互作用，但这是计算层面的基准测试结果，尚未经过实验验证。

### 5. 机器学习框架以接近量子精度预测蛋白质电子密度

预印本 [RhoVER](https://papers.cool/arxiv/2612.17340) 提出一种机器学习框架，可直接从原子坐标预测分子和蛋白质的电子密度——电子密度决定了分子的化学性质，但传统量子化学计算代价极高。RhoVER 在超过 99% 的平衡结构中达到化学精度，并成功复现了抗病毒药物来那帕韦（lenacapavir）与 HIV 衣壳蛋白结合位点的非共价相互作用，这是普通叠加原子模型无法做到的。论文称可处理数十亿原子级别的系统，但生物大系统上的泛化性能仍有待独立验证。

### 6. 人类-AI 协作在药物活性预测盲测中进入最高档

预印本 [QSAR 盲测案例研究](https://papers.cool/arxiv/2612.15914)记录了一支团队在约 12 天内，用 LLM 驱动的智能体加人工策略指导，参加 OpenADMET 核受体 PXR 诱导效力预测比赛（PXR 是一个调节药物代谢的蛋白，其激活会影响药物在体内的分解速度）。最终在 100 支队伍中排第 13，进入 Tier 1 最优统计组，对 260 个化合物的预测平均绝对误差为 0.4221。论文指出人类负责提问题框架和批准最终提交，智能体负责实现和调试实验；作者认为这种混合主导工作流在科学机器学习任务中有竞争力，但适用边界和人力投入比例仍待进一步研究。

### 7. 蛋白质组学新一轮技术竞争：从测"有没有"到读"是什么"

蛋白质组（proteome，细胞在某一时刻实际制造的全部蛋白质）携带的健康信息远超基因本身，但一直难以大规模直接测序。据 [GEN 的综述报道](https://www.genengnews.com/topics/omics/proteomics-decoding-the-unread-layer/)，Pumpkinseed 正在用拉曼光谱逐个氨基酸读取单蛋白序列，目前可读约 30 个氨基酸长度，近期目标延伸至 50 个；Portal Biotech 则将纳米孔测序从 DNA 扩展到完整蛋白质，用机器学习解读通过纳米孔时产生的电信号；Alamar Biosciences 的 NULISAseq 平台已推出覆盖约 340 种免疫相关蛋白的检测面板。三条技术路线均处于早期商业化或研发阶段，全蛋白质组的高通量直接测序尚未实现。

[![来源配图：Proteomics Decoding the Unread Layer](https://www.genengnews.com/wp-content/uploads/2026/12/Wiegel_JenDionne_Pumpkinseed_headshot._alt-300x300.jpg)](https://www.genengnews.com/topics/omics/proteomics-decoding-the-unread-layer/)

### 8. 离散扩散模型微调框架在 DNA 和蛋白质序列设计中取得竞争结果

预印本 [IVGT（Iterative Value-Guided Tilting）](https://papers.cool/arxiv/2612.17203) 提出针对离散扩散模型（一种可从噪声逐步生成序列的生成模型）的微调算法，无需奖励函数的梯度，仅凭黑盒评分反复学习"价值函数"来引导生成朝高奖励分布倾斜。在 DNA 序列设计、蛋白质逆折叠（给定结构反推氨基酸序列）和文本生成三项任务上与现有方法相当。目前结果为计算基准，生物序列设计的实际有效性仍需实验验证。

### 9. 认知框架论文梳理 160 篇研究，追踪技术工具对各年龄段思维的影响

预印本 [Cognitive Zeitgeist](https://papers.cool/arxiv/2612.17326) 整合分析了超过 160 篇文献，提出一个多维框架，从时间、注意力、增强与消减等维度衡量从书写、计算器到大语言模型和脑机接口等工具对认知的影响，并介绍了一个名为 KChart 的交互工具用于可视化跟踪。论文覆盖从在校学生到阿尔茨海默病患者等不同人群，尚未经过同行评审，框架本身是综述性质，不提供关于认知变化的原始实验数据。

---

## **⚡ 产品与功能更新**

### Kernel Flow 2e：脑波与血氧同步测量的穿戴设备

Kernel 推出 Flow 2e 头戴设备，同时结合 EEG（脑电图，通过头皮电极检测神经活动）与光学脑成像（通过光信号测量脑区血氧），据 [Longevity.Technology 的报道](https://longevity.technology/news/kernel-headset-reads-brain-waves-and-blood-oxygen/)，公司计划建立覆盖 18 岁到 80 岁以上成年人的开放数据集。Kernel 的目标是让脑部测量像量血压一样常规。目前可了解到的是数据集计划和设备功能描述；具体研究设计、数据访问条款和临床应用尚未在该报道中明确。

---

## **◎ 行业变化与个人影响**

### NIH 2026 财年经费排名：26 所机构同比下降，联邦预算僵局仍未解决

据 [GEN 的报道](https://www.genengnews.com/industry-news/top-50-nih-funded-institutions-of-fy-2026/)，美国国立卫生研究院（NIH）2026 财年（截至 2026 年 9 月 30 日）前 50 名受资助机构中，26 所较上年增加，24 所下降；降幅最大的包括 Vanderbilt（−17.1%）、Fred Hutchinson（−13.6%）和 Duke（−13.0%）。特朗普政府今年 4 月提出削减 NIH 预算 11%（从 465 亿降至 415 亿美元），众议院拨款委员会建议维持并小增 1 亿，但 2027 财年预算至今未获通过，12 月 11 日的截止日期可能再次失效。对于依赖 NIH 经费的衰老和生命科学研究机构而言，经费波动的直接影响是项目连续性的不确定性，具体拨款结果仍待国会决定。

---

## **⌘ 开源 TOP 项目**

### dayoonkwon/BioAge：用多种生物标记算法计算生物年龄

[BioAge](https://github.com/dayoonkwon/BioAge) 是一个 R 语言工具包，实现了多种已发表算法来从血液生化指标估算生物年龄——生物年龄是用身体实际状态而非出生日期来衡量衰老程度的估算指标，不同算法选取的生物标记物组合不同，结果也会有差异。适合有 R 基础、需要在队列数据中比较不同生物年龄算法的研究者；仓库 README 说明了各算法来源和用法，可从那里继续了解具体计算方式。该项目有 199 个 Stars，最近活跃于 2026 年 12 月 9 日；使用前需核查许可证条款。

### pxsa/Digital-Biomarkers：整理了数字生物标记研究的学术历程

[Digital-Biomarkers](https://github.com/pxsa/Digital-Biomarkers) 仓库作者自述整理了两年学术研究的积累内容，主题围绕数字生物标记（用传感器或可穿戴设备采集的信号来追踪健康状态）。仓库说明较少，Stars 为 4，具体包含哪些数据、代码或文献尚需进入仓库核查；适合对数字生物标记文献感兴趣、希望了解研究方向梳理的读者，不宜作为生产工具直接使用。

---

## **❓ 相关问题**

### 表观基因组编辑和普通基因编辑有什么区别，EPI-321 的早期数据能说明它有效吗？

普通基因编辑（如 CRISPR-Cas9）直接切割或替换 DNA 序列，改变是永久性的；表观基因组编辑不动 DNA 序列本身，只在特定位点添加或移除化学标记，来让某个基因开或关。EPI-321 目前公布的是 12 名入组患者中首批 6 名在六个月的开放标签观察中出现了肌肉体积和力量改善信号，但没有对照组，无法排除安慰剂效应或自然波动，据 [GEN 的报道](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/)这属于早期探索性数据，不能据此得出疗效结论。