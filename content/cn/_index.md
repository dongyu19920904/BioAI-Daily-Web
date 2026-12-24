---
linkTitle: AI生命延续学日报
title: 'AI生命延续学日报 2026/12/24'
breadcrumbs: false
next: /2026-12/2026-12-24
description: '2026-12-24 AI生命延续学日报："不死水母"返老还童的分子机制被解开；Gemini 4 在医疗 AI 基准上领先，但临床审核仍不可少；AI 检测工具 ALIBI：从序列识别 AI 设计的蛋白质。聚焦来源、证据阶段和实际应用距离。'
cascade:
  type: docs
---

## **今日摘要**

```
不死水母的返老还童机制已在基础研究层面得到解析，部分相关基因在人类体内同样存在。
一款改善深度睡眠的候选药物已获批进入早期人体试验，安全性与有效性数据尚未获取。
水母机制的发现属于基础生物学研究，能否转化为人体抗衰手段还需大量后续研究验证。
```

## **🔥 今日焦点 TOP 10**

### 1. "不死水母"返老还童的分子机制被解开

Cell 期刊发表的一项研究揭示了水母 *Turritopsis dohrnii*（俗称"不死水母"）如何在逆境中将成体退回到幼体状态。研究者发现，这一过程由一套协调的基因重编程程序驱动：NFI 蛋白（负责打开染色质、让基因调控蛋白得以结合）和 FoxO 信号通路（在线虫、果蝇等多种生物中都与长寿相关）在返老过程中均显著激活；抑制 RAS/PI3K 通路也能直接触发这种逆向发育。据 [Lifespan.io 的报道](https://lifespan.io/investigating-how-jellyfish-rejuvenate-themselves/)，部分相关基因在人类体内同样存在，但这些发现目前仍属基础生物学研究，能否转化为人体抗衰手段还需大量后续研究。

![Medusa reverse development](https://lifespan.io/wp-content/uploads/2026/12/Medusa-reverse-development-e1798050783950.png)

### 2. Gemini 4 在医疗 AI 基准上领先，但临床审核仍不可少

据[论文索引/摘要](https://papers.cool/arxiv/2612.38225)，谷歌 Gemini 4 系列（Neon、Carbon、Helium、Hydrogen 四个版本）在涵盖 11,359 个任务的 12 套医疗基准上与 Claude Opus 5.5、GPT-6 Astra 比较，在 10 个基准上以最高峰值成绩领先，同时 Neon 的 API 成本约为 Opus 5.5 的 1/2.6。评测任务包括扫描病历、影像、远程医疗和临床软件操作等多模态场景，但事后审计仍发现事实错误和规划缺陷，报告明确强调需要来源核查与临床医生监督，这是一份企业内部评测，不代表独立验证的临床疗效结论。

### 3. AI 检测工具 ALIBI：从序列识别 AI 设计的蛋白质

[这篇论文](https://papers.cool/arxiv/2612.38435)提出了一个名为 ALIBI 的筛查模型，只需蛋白质序列就能判断它是否由 AI 生成，解决了开源蛋白质设计工具泛滥后难以追溯来源的生物安全问题。在针对 ProteinMPNN、ESM-IF 等主流设计工具的测试中，ALIBI 在 1% 假阳性率下能识别出 97.5%–98.8% 的 AI 生成序列，且未经额外训练就能泛化到 RFdiffusion3 等其他模型。值得注意的是，能逃过 ALIBI 检测的序列，其蛋白质折叠成功率也明显更低（23.5% vs 66.4%），这是预印本阶段的结果，尚未经过同行评审。

### 4. 可穿戴设备进入 N-of-1 试验：测量误差与 AI 辅助的边界

[这篇论文](https://papers.cool/arxiv/2612.39165)讨论了一个容易被忽视的问题：在"N-of-1 试验"（即对同一个人反复比较干预与对照、为个人量身定制方案的研究方式）中，可穿戴设备本身的测量误差会随干预和行为变化而改变，佩戴者看到数据后调整行为还会反过来影响结果。论文提出 AI 可以帮助收集背景信息、判断何时需要提醒，但明确指出 AI 无法确认设备是否测量正确，所有决策仍需由人完成。这一论点尚未在真实试验中验证。

### 5. 有氧能力与延寿：现有干预证据与新兴疗法的差距

[Fight Aging! 引述的一篇综述](https://www.fightaging.org/archives/2026/12/respiration-and-aerobic-capacity-as-targets-for-longevity-enhancing-therapies/)梳理了肺功能和有氧能力作为抗衰靶点的证据。综述指出，有氧运动、肺康复等传统干预在功能保留和减少残障上证据最强；而 Senolytics（清除衰老细胞的药物）、NAD+ 前体、雷帕霉素等新兴疗法多数只完成了小规模短期人体试验。一个具体的阴性发现是：二甲双胍（一种糖尿病药物，也被研究用于抗衰）在老年人中反而抑制了有氧训练带来的线粒体适应效果。综述强调，改善某项测量指标不等于逆转衰老。

### 6. AI 科研代理批准实验的标准在逻辑上存在缺陷

[这篇论文](https://papers.cool/arxiv/2612.39205)用数学模型说明：用"AI评审与人类评审的一致率达到人类自我重复率"来判断 AI 是否可以替代科学家筛选实验，这个标准在逻辑上可能让更差的决策规则通过、反而淘汰更准确的模型。在四组全基因组 CRISPR 筛选的回溯模拟中，以"获批实验"为训练信号的 AI 代理整体命中率更高，但对预设"可信基因"范围之外目标的命中比例下降了 79%–83%。这提示直接用审批记录训练 AI 评审者存在系统性偏差，目前是预印本阶段。

### 7. MPTL 框架：用多参数拓扑方法预测药物与蛋白质结合

[这篇论文](https://papers.cool/arxiv/2612.39413)开发了一种名为多参数持久拓扑拉普拉斯（MPTL）的分子指纹方法，用于预测药物小分子与蛋白质的结合强度（即结合亲和力）。与以往只按一个维度排序分子结构的方法不同，MPTL 同时整合多种分子属性。在 CASF-2007/2013/2016 三个标准基准上，Pearson 相关系数分别达到 0.826、0.788 和 0.834，在六个分子分类任务中三项排名最高。这是计算阶段的结果，尚不代表实际药物研发中的临床表现。

### 8. 局部层谱方法预测蛋白质-配体结合能

[这篇论文](https://papers.cool/arxiv/2612.39648)提出了"持久局部层拉普拉斯"（PLSL）方法，通过捕捉原子邻域的几何与拓扑特征来预测蛋白质与配体（通常是药物小分子）之间的结合亲和力。核心思路是：即便两种分子排列产生相同的接触图（即相同的原子对数量），它们的空间几何差异仍可被 PLSL 区分。在 PDBbind 三个版本基准上 Pearson 相关系数达到 0.800–0.843，与序列模型的预测平均后在大多数基准上进一步提升。这是计算方法研究，结果待独立验证。

### 9. 细菌基因组分析代理 BG-AGT 在 84% 场景中选对流程

[这篇论文](https://papers.cool/arxiv/2612.38052)介绍了 BG-AGT（细菌基因组代理），一个用自然语言驱动细菌基因组下游分析的系统，包括基因组拼接、基因注释、泛基因组和变异检测等固定流程。设计特点是"计算固定、调用灵活"：用户用自然语言描述需求，系统选择对应预设流程，参数不可修改，错误请求直接拒绝。用 15 个大语言模型跑 750 个测试案例，84.1% 的案例三次试验均正确，小型 API 模型与旗舰模型表现相当。这是预印本研究，系统针对细菌基因组，不直接适用于其他生物。

### 10. 延长寿命还需要解决生物钟之外的问题

《Aging》期刊 2026 年 12 月 22 日发表了一篇题为"延长人类寿命超越生物钟的挑战"的研究视角文章。据 [News-Medical 的报道](https://www.news-medical.net/news/20261223/Extending-healthy-lifespan-requires-more-than-reversing-biological-aging.aspx)，文章指出仅逆转生物衰老时钟不足以真正延长健康寿命，还需应对其他复杂挑战，但具体论点和数据超出了当前摘要范围，完整论据可沿来源继续阅读。

---

## **⚡ 产品与功能更新**

### AstronauTx 深度睡眠候选药物 ATX1225 进入人体试验

英国监管机构已批准 AstronauTx 公司将候选药物 ATX1225 用于人体试验。慢波睡眠（深度睡眠）是睡眠中最难被替代的阶段，与记忆巩固和代谢修复密切相关。据 [Longevity.Technology 的报道](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/)，本次试验将探索 ATX1225 能否改善深度睡眠质量及次日认知状态，目前处于进入人体的早期阶段，安全性和有效性数据尚待获取。

[![来源配图：AstronauTx takes its deep-sleep drug into human trials](https://longevity.technology/wp-content/uploads/2026/12/astronautx-takes-its-deep-sleep-drug-into-human-trials-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/)

---

## **🧪 前沿研究**

### StrandXAI：基因组模型会识别基序，但不代表真正理解间距关系

[这篇论文](https://papers.cool/arxiv/2612.37993)系统测试了基因组深度学习模型在三个维度上的表现：基序定位（能否找到关键 DNA 片段）、间距泛化（能否理解两个基序之间的距离关系）和互补链一致性（正反链预测是否一致）。核心发现是，可解释性工具能准确定位基序，不代表模型真正学会了基序之间的间距规律；将卷积感受野（决定模型能"看到"多大范围的序列）从 25 bp 扩大到 71 bp，对错误间距的拒绝率从 19.0% 升至 89.0%。在涉及 7,949 个菌株的利福平耐药性预测实验中，加入互补链数据增强后，预测一致性从 38.09% 升至 97.60%。这是方法评估研究，结论影响如何选择和评价基因组 AI 模型。

---

## **◎ 行业变化与个人影响**

### 阿斯利康 100 亿美元收购 Rhythm，押注罕见遗传性肥胖

阿斯利康宣布以约 100 亿美元收购 Rhythm Pharmaceuticals，后者拥有一款针对特定遗传性肥胖的已获批药物。这类患者由于基因缺陷或脑损伤导致饱腹感信号失效，进食后持续感到饥饿，与普通肥胖的机制不同。据 [Longevity.Technology 的报道](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/)，收购金额是对一个已有获批产品但患者群体较小的公司的押注；这是商业并购，不代表该药对更广泛肥胖人群的疗效已获验证。

[![来源配图：AstraZeneca bets $10b on hunger that won’t quit](https://longevity.technology/wp-content/uploads/2026/12/astrazeneca-bets-10b-on-hunger-that-wont-quit-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/)

---