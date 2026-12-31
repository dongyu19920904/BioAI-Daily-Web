---
linkTitle: AI生命延续学日报
title: 'AI生命延续学日报 2026/12/31'
breadcrumbs: false
next: /2026-12/2026-12-31
description: '2026-12-31 AI生命延续学日报：细胞重编程首次在人体眼部产生临床数据；肠道细菌代谢物 TMAO 干扰大脑 RNA 剪接；运动产生的细胞外囊泡可改善阿尔茨海默小鼠记忆。聚焦来源、证据阶段和实际应用距离。'
cascade:
  type: docs
---

## **今日摘要**

```
细胞重编程疗法首次进入人体早期试验，初步显示安全信号。
另有研究发现肠道代谢物或随年龄影响大脑基因加工，证据仍限于小鼠实验和相关性。
上述人体数据仅来自三名患者且无对照组，只能看安全不能谈疗效。
```

## **🔥 今日焦点 TOP 7**

### 1. 细胞重编程首次在人体眼部产生临床数据

Life Biosciences 今年公布了其 ER-100 项目的一期中期结果——这是一种基于 OSK 基因组合的基因疗法，通过眼部给药，尝试让已分化的细胞"部分重置"到更年轻的状态。在 3 名青光眼患者的早期观察中，低剂量耐受性良好，2 人出现视野改善信号。据 [Lifespan.io 的年度评述](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/)，这是部分细胞重编程策略首次产生人体临床数据，此前仅在啮齿类和灵长类动物中有过测试。样本量极小，尚无对照组，目前只能说明低剂量安全信号，不能得出疗效结论。

[![来源配图：2026: Rejuvenation Biotechnology Began to Look Like Medicine](https://lifespan.io/wp-content/uploads/2026/12/2026-December-Editorial-262x187.png)](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/)

### 2. 肠道细菌代谢物 TMAO 干扰大脑 RNA 剪接

RNA 剪接是细胞把遗传信息加工成可用蛋白质的关键步骤。斯坦福大学研究团队在《自然·微生物学》发表的[这项研究](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)发现，随年龄升高的肠道代谢物 TMAO，会压低大脑中多个负责 RNA 剪接的调控基因，包括 Tia1 和 Srrm2。研究者从三项人类大型队列中筛出 872 种随年龄变化的血液代谢物，再经小鼠注射实验缩小到两个候选分子，TMAO 是其中影响最广泛的一个。目前的机制实验在小鼠和培养细胞中进行，行为层面尚无稳定的认知损伤表现，肠道代谢物与人类认知衰退之间是相关而非因果。

[![来源配图：A Gut Microbial Metabolite Alters RNA Splicing in the Brain](https://lifespan.io/wp-content/uploads/2026/12/A-Gut-Microbial-Metabolite-Alters-RNA-Splicing-in-the-Brain-262x187.webp)](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)

### 3. 运动产生的细胞外囊泡可改善阿尔茨海默小鼠记忆

细胞外囊泡是细胞分泌的微型"快递包裹"，可携带蛋白质在器官间传递信息。发表于《自然·衰老》的[这项研究](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/)发现，小鼠游泳锻炼后，血液中囊泡所携带的 FNDC5/鸢尾素蛋白显著增加；将这批囊泡注射给阿尔茨海默模型小鼠后，其物体识别和空间记忆均有改善，而来自久坐小鼠的囊泡则无此效果。研究者随后在年轻男性身上确认，六周高强度间歇训练后血清中 FNDC5/鸢尾素同样上升并与 BDNF（一种保护神经元的蛋白）正相关。下一步计划是在动物中测试富集囊泡作为疗法的可能，尚未进入人体干预阶段。

[![来源配图：A Potential Molecular Reason Why Exercise Improves Memory](https://lifespan.io/wp-content/uploads/2026/12/A-Potential-Molecular-Reason-Why-Exercise-Improves-Memory-262x187.webp)](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/)

### 4. 通用大语言模型在蛋白质环形置换预测上超越专用模型

蛋白质环形置换是指重新安排蛋白质链的首尾连接点，同时保持其功能，这是蛋白质工程中一项具体而有难度的设计任务。[这篇论文](https://papers.cool/arxiv/2612.48402)在 9 种蛋白质、527 个已有实验数据的位点上，对比了 AlphaFold 3、ESMFold2 等专用模型与来自 Claude、GPT、Gemini 系列共 21 种通用模型配置的表现，其中 GPT-6.3-astra 在四项评估指标的综合排名中位居第一，优于全部专用预测器。结果来自预印本，尚待同行评审，且仅针对这一特定蛋白质设计任务，不代表通用模型在所有生物学问题上都更优。

### 5. CellCodex：无需训练即可预测药物和基因扰动后的细胞基因表达

预测一种药物或基因敲除会如何改变细胞内数千个基因的活跃程度（即转录组），是虚拟细胞模型的核心挑战。[这篇预印本](https://papers.cool/arxiv/2612.48313)提出的 CellCodex 框架，调用冻结的 GPT-6.3-Astra 大模型，不针对任务额外训练，通过查询预先整理的实验数据库和参考手册来推断基因表达方向。在 960 个保留扰动测试中（含 560 个基因敲降和 400 个药物处理），基因方向预测的 F1 分数较直接提示模型提升约 2.5 倍，药物方向预测提升约 17.6 倍。结果为预印本，所有测试均在细胞系上进行，与真实人体生理环境差距较大。

### 6. AI 辅助脑龄估算框架 PRISM 用图神经网络定位阿尔茨海默相关脑区

脑龄估算是用 MRI 图像推断大脑的"生物年龄"，与实际年龄的差值可作为神经健康的参考指标。[这篇论文](https://papers.cool/arxiv/2612.47923)提出 PRISM 框架，通过逐步精简大脑区域连接图（最终只保留原始节点的 26.88%、边的 4.74%），在 ADNI 和 OASIS 数据集上，健康对照与阿尔茨海默患者的分类准确率达到 92.78%，轻度认知障碍的鉴别准确率约 80%。保留下来的核心脑区与已知阿尔茨海默萎缩模式有一定吻合。研究为预印本，分类性能在独立临床队列中尚未验证，脑龄差值是估算指标，不能直接判断个人疾病风险。

### 7. 衰老使巨噬细胞功能改变，加重脓毒症预后

巨噬细胞是人体免疫系统中负责识别和清除病原体的"哨兵细胞"。[News-Medical 的报道](https://www.news-medical.net/news/20261231/Aging-reshapes-macrophages-and-worsens-sepsis-outcomes.aspx)指出，随年龄增长，巨噬细胞的功能发生结构性改变，使老年人在发生脓毒症（即严重感染引发的全身炎症反应）时更容易出现器官衰竭，死亡率显著高于年轻患者。素材为媒体报道级，具体机制和实验数据待查阅原始研究。

---

## **⚡ 产品与功能更新**

### FidOpt：生物医学图像分析的统一评测平台

生物医学图像分析领域长期存在一个痛点：不同论文各自选数据集、各自划分训练测试集，导致结果无法横向比较。[这篇预印本](https://papers.cool/arxiv/2612.48856)介绍的 FidOpt 平台，把数据集、运行方法和评分规则统一放在一处，目前收录 355 个公开数据集、6786 个测试案例和 74 种方法，支持 AI 智能体自动完成评测流程，评分标准对所有提交者保持一致。平台官网为 fidopt.io，许可证和长期维护状态尚待核查，实际运行结果以平台公开信息为准。

---

## **🧪 前沿研究**

### 通用分子力场 graFFa 同步学习键合与非键合参数

分子力场是用数学公式模拟原子之间作用力的工具，大规模药物分子模拟的精度高度依赖于它。传统方法通常用机器学习预测键合参数，再搭配经验性的非键合参数，两者来源不统一会限制模型的迁移能力。[这篇预印本](https://papers.cool/arxiv/2612.47270)提出的 graFFa，从量子力学参考数据出发，同时学习两类参数，并通过物理正则化解决参数不唯一的问题。在 FreeSolv 基准上的水合自由能、小肽的 NMR 骨架耦合常数，以及蛋白质大分子的迁移测试中均给出合理结果。研究为预印本，工业规模的分子模拟适用性尚待独立验证。

---

## **⌘ 开源 TOP 项目**

### vidhya0304/NeuroAgeAI：基于 MRI 的脑龄估算与神经疾病筛查工具

[NeuroAgeAI](https://github.com/vidhya0304/NeuroAgeAI) 是一个面向研究者的开源项目，利用深度学习对 MRI 图像进行脑龄估算，并尝试辅助神经疾病筛查。脑龄估算是指根据大脑影像推断其生物年龄，与实际年龄的差值常被用作衰老研究的参考指标。仓库主页有项目描述，Stars 数量未列出，许可证和支持的 MRI 数据格式待查阅 README。估算结果属于统计推断，不能替代临床诊断。

### stevanjokic/rws-ppg-datasets-vascular：百万级真实场景 PPG 血管数据集

[这个仓库](https://github.com/stevanjokic/rws-ppg-datasets-vascular) 提供两个大规模光体积脉搏波（PPG）数据集，PPG 是通过摄像头捕捉皮肤反光变化来推断血管状态的技术，常见于手机健康应用。数据来源于超过一百万条非约束环境的真实录制，设计用途是推进血管形态分类和血管生物年龄回归的研究。仓库目前有 3 个 Star，许可证信息待核查，数据集能估算血管生物年龄但不等于已验证能预测个人疾病风险。

---

## **❓ 相关问题**

### 细胞重编程的人体早期数据，能说明这类疗法已经有效吗？

不能。ER-100 的一期数据只来自 3 名患者，且没有对照组，主要目的是评估安全性和耐受性，视野改善属于初步信号。据 [Lifespan.io 的评述](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/)，这是部分重编程策略首次在人体产生数据，距离确认疗效还需要更大规模、有对照设计的临床试验。一期安全信号不等于临床疗效。