---
linkTitle: AI生命延续学日报
title: 'AI生命延续学日报 2026/12/23'
breadcrumbs: false
next: /2026-12/2026-12-23
description: '2026-12-23 AI生命延续学日报：抗炎症药物 BGE-102 二期达标，心脏试验却暂停；长寿基因 APOE2 保护阿尔茨海默病的机制有了新线索；AI 病理切片审核框架 Countersign 提升了阴性结果可信度。聚焦来源、证据阶段和实际应用距离。'
cascade:
  type: docs
---

## **今日摘要**

```
一种口服抗炎药在二期试验中达标，但原定的心脏大型研究已暂停，下一步适应症待定。
女性在阿尔茨海默病早期的脑部变化对认知冲击相对较小，可能导致她们的诊断时机被推迟。
抗炎药的试验仅证明它能压低炎症指标，尚未证明这能带来实际健康获益。
```

## **🔥 今日焦点 TOP 8**

### 1. 抗炎症药物 BGE-102 二期达标，心脏试验却暂停

BioAge Labs 的口服抗炎药 BGE-102 在二期试验中全部三个剂量组均达到主要目标——它能降低血液中一种叫 hsCRP 的炎症指标（反映体内慢性炎症水平的蛋白，年龄增长后往往持续升高）。据 [Longevity.Technology 的报道](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/)，这项试验原本是为一个心脏健康大型研究提供依据，但该心脏试验目前已暂停。炎症容易测量，难的是证明把它压下去能让人更健康，BGE-102 下一步适应症的选择仍待确认。

[![来源配图：BioAge’s pill quells inflammation – now it has to pick its battles](https://longevity.technology/wp-content/uploads/2026/12/bioage-pill-quells-inflammation-pick-its-battles-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/)

### 2. 长寿基因 APOE2 保护阿尔茨海默病的机制有了新线索

APOE 是与阿尔茨海默病关系最密切的遗传因素之一：携带两份风险版本 APOE4 的人患病概率最高，而携带两份 APOE2 的人患病概率比常见的 APOE3 组合低 87%，比 APOE4 携带者低 99.6%。Buck 研究所团队发现，APOE2 的保护作用可能与一个调控蛋白合成的因子有关，该因子能抑制 APOE4 相关神经元的过度活跃。据 [Longevity.Technology 的报道](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/)，这一发现为 APOE4 携带者的潜在干预提供了方向，目前仍处于基础研究阶段，尚未进入人体试验。

[![来源配图：What a longevity gene gains in translation](https://longevity.technology/wp-content/uploads/2026/12/what-a-longevity-gene-gains-in-translation-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/)

### 3. AI 病理切片审核框架 Countersign 提升了阴性结果可信度

在 AI 辅助病理诊断中，发现病灶容易，报告"未发现病灶"却难以核实——因为没人知道 AI 究竟看了多少组织。这篇[预印本](https://papers.cool/arxiv/2612.37636)提出的 SlideTwin + Countersign 框架，通过记录 AI 的每一次视野扫描来解决这个问题。研究者测试发现，不受约束时 AI 的正确阴性答案平均只覆盖了 1.6% 的组织面积；在 CAMELYON17 乳腺癌转移检测基准上，12 个 AI 系统的平均均衡准确率从 49.3% 提升至 63.7%。论文还发现大语言模型评判者容易被"已完整筛查"的无依据声明误导。目前这是在标准数据集上的评测结果，尚未在临床部署中验证。

### 4. 多智能体 AI 框架分析细胞通讯网络

细胞之间通过配体和受体（可理解为发送信号的"钥匙"和接收信号的"锁"）互相通讯，这些信号链路出错与癌症和神经退行性疾病密切相关，但从海量单细胞数据中找出哪些链路真正重要一直费时费力。这篇[预印本](https://papers.cool/arxiv/2612.35868)介绍的 MCRN-agent，让研究者用自然语言提问来探索细胞间的调控网络；它综合 12 个数据库和多种统计方法的结果进行交叉验证，并在乳腺癌和阿尔茨海默病数据中找到了有多方证据支持的信号交互。这是计算工具层面的研究，发现的交互链路还需要实验验证。

### 5. 基因组分析加速工具 ContextOnce 大幅压缩计算时间

用 AI 模型预测基因变异对功能的影响，往往要对一个基因座上成千上万条人类单倍型（即一个人从父母各继承的一套基因序列版本）逐一计算，但大多数单倍型只在少数几个位点有差异，重复计算浪费大量资源。这篇[预印本](https://papers.cool/arxiv/2612.37554)描述的 ContextOnce 方案，通过标记每段序列的"上下文指纹"避免重复运算：在 1000 个基因组项目的 6404 条单倍型测试中，处理速度比现有方案快 15.6 倍，整条染色体的 10.9 亿个窗口在两张 GPU 上 6.4 分钟内完成。这是针对 AI 基因组模型执行效率的方法改进，不直接产生新的生物学发现。

### 6. 女性对阿尔茨海默早期脑部变化的耐受力高于男性

女性患阿尔茨海默病的概率约是男性的两倍，但[据 News-Medical 的报道](https://www.news-medical.net/news/20261222/Women-show-greater-resilience-to-early-brain-changes-in-Alzheimers.aspx)，有新证据显示，女性在疾病早期的病理变化对认知功能的冲击相对较小，这可能导致她们的诊断和干预时机被推迟。这一发现说明以同一套标准追踪男女两性的早期病情进展可能存在偏差，具体样本量和研究设计的细节待核查。

### 7. 迪拜成立全球首个专门针对长寿产业的监管机构

据 [Longevity.Technology 的报道](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/)，迪拜长寿局（DLA）宣布将于 2027 年第一季度推出首个监管框架及最小可行产品（MVP）测试计划——这意味着在迪拜宣传抗衰产品或服务，将需要提供科学证据支撑，而不只是营销说辞。该机构依据 2026 年第 17 号法律设立，距批准成立不足一年。这是监管层面的动向，不代表任何具体长寿干预手段的疗效已被验证。

[![来源配图：Dubai’s longevity regulator wants the evidence behind the advert](https://longevity.technology/wp-content/uploads/2026/12/dubai-longevity-regulator-evidence-behind-advert-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/)

### 8. 蛋白质结构学习工具 AlphaSurf 去掉了耗时预处理步骤

分析蛋白质表面形状是药物发现的重要环节，以往需要先把蛋白质表面转换成三角网格，计算开销大。这篇[预印本](https://papers.cool/arxiv/2612.37254)的 AlphaSurf 用一种叫 α-复形的几何结构替代传统网格，可以在训练过程中实时计算，配套代码已发布在 [GitHub](https://github.com/VictorGtn/AlphaSurf)。论文称在蛋白质功能预测任务上性能与传统方法相当，同时省去了预处理瓶颈。这是方法工具层面的改进，实际预测能力需在各类蛋白质任务上进一步验证。

---

## **🧪 前沿研究**

### 图扩散模型补全代谢通路空白

代谢通路（细胞内一系列化学反应的完整链条）的已知数据库至今仍不完整，存在许多"断头路"。这篇[预印本](https://papers.cool/arxiv/2612.36060)用图扩散模型——一种在分子关系网络上做生成推断的 AI 方法——对人类和大肠杆菌的代谢图谱进行补全测试，生成的候选通路与基因共表达独立证据的吻合程度是随机对照的 1.6 到 2.3 倍，并为 42 种"断头"代谢物提出了修复建议。这是计算预测，提出的候选反应还需要实验验证。

### 肽段测序新框架 FreeDIA 无需数据库参照

质谱技术可以从血液或组织样本中读出蛋白质的片段序列（肽段），通常依赖已有数据库做参照，但许多未知肽段因此被漏掉。[FreeDIA 预印本](https://papers.cool/arxiv/2612.36468)提出用色谱信号（即肽段随时间洗脱的强度曲线）作为无需数据库的预训练监督，让模型学会从混合质谱中分离和解读信号。在两个数据集的未知肽段泛化测试中取得了当前最优结果，代码已发布在 [GitHub](https://github.com/dmis-lab/FreeDIA)。这是方法研究，尚未在大规模临床蛋白质组学流程中验证。

---

## **◎ 行业变化与个人影响**

### 免疫学家 Derya Unutmaz 谈 AI 与逆转衰老

杰克逊实验室免疫学教授 Derya Unutmaz 在接受 [Lifespan.io 的长篇专访](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/)中，系统阐述了他对 AI 加速生命科学的判断：他认为 GLP-1 类药物（一类最初用于糖尿病的激素类似物，近年发现对心脏和免疫系统也有影响）已经在延长平均寿命，肌肉和骨骼药物会是下一波；"长寿逃逸速度"——即每活一年，科学进步为你多争取的预期寿命超过一年——他预计在八到十年内可达到。访谈中他明确区分了"减缓衰老"和"逆转衰老"两件难度不同的事，也承认临床试验周期是当前最大瓶颈。这是个人观点和预测，不是已发表的研究结论。

[![来源配图：Derya Unutmaz on How AI Will Defeat Aging](https://lifespan.io/wp-content/uploads/2026/12/Derya_Unutmaz_LRI_Interview26-262x187.png)](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/)

---

## **⌘ 开源 TOP 项目**

### stevanjokic/rws-ppg-datasets-vascular：用手机摄像头采集的脉搏信号数据集

这个[仓库](https://github.com/stevanjokic/rws-ppg-datasets-vascular)提供两个大规模 PPG 数据集——PPG 是光电容积脉搏波，原理是手机摄像头照射皮肤，通过血流引起的光反射变化记录脉搏信号。数据来自超过一百万条真实场景（非实验室受控）的录像，标注了血管形态分类和血管生物年龄回归两类任务。适合做脉搏信号处理、生物年龄估算或血管健康研究的开发者使用；仓库最近活跃于 2026 年 12 月 15 日，Stars 3，许可证和完整数据文档情况需进入仓库核查。

### Jaaiwanth/brain-age-fairness-xai：脑年龄预测的公平性与可解释性研究

这个[仓库](https://github.com/Jaaiwanth/brain-age-fairness-xai)基于 IXI MRI 数据集，对两个脑年龄预测模型（SFCN 和 DeepBrainNet）进行了微调，核心关注点是预测结果在不同性别和不同扫描设备之间的公平性，同时引入可解释 AI 分析模型依据。脑年龄是用脑结构影像估算的参考年龄，与实际年龄的差值是研究大脑健康状态的一个指标，但单次差值不能直接解释为某个人大脑已加速老化。适合研究医学 AI 偏差或脑影像分析的开发者参考；Stars 1，仓库最近活跃于 2026 年 12 月 15 日，运行环境和许可证需自行核查。