---
linkTitle: AI生命延续学日报
title: 'AI生命延续学日报 2026/12/4'
breadcrumbs: false
next: /2026-12/2026-12-04
description: '2026-12-04 AI生命延续学日报：停药三个月血糖改善仍在，口服药 balomenib 小型试验报告持续效果；狗与人的衰老生物通路高度相似，三种干预共同抑制免疫衰老；AI 从肠癌切片预测基因突变状态，不依赖图像深层特征仍达竞争水平。聚焦来源、证据阶段和实际应用距离。'
cascade:
  type: docs
---

## **今日摘要**

```
一种口服糖尿病药物在小型试验中显示，停药三个月后血糖改善仍持续。
狗与人的衰老基因通路高度重叠，三种不同干预在小样本动物研究中指向共同机制。
两项结果均来自样本量极小的早期研究，能否推及人类尚待更大规模试验验证。
```

## **🔥 今日焦点 TOP 9**

### 1. 停药三个月血糖改善仍在，口服药 balomenib 小型试验报告持续效果

据 [Longevity.Technology 的报道](https://longevity.technology/news/clywedogs-diabetes-pill-keeps-working-after-the-dosing-stops/)，Clywedog 公司开发的口服药 balomenib 在一项小型试验中显示，受试者停止服药三个月后，血糖相关指标仍好于安慰剂组。大多数糖尿病药物需要每天服用才能维持效果，一旦停药血糖便回升，balomenib 若能在更大规模试验中重复这一发现，将代表一类不同的作用机制。目前这只是一项小型试验结果，样本量和具体人数来源中未披露，能否推广到更广泛人群还需更大规模研究验证。

[![来源配图：Clywedog’s diabetes pill keeps working after the dosing stops](https://longevity.technology/wp-content/uploads/2026/12/clywedog-diabetes-pill-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/clywedogs-diabetes-pill-keeps-working-after-the-dosing-stops/)

### 2. 狗与人的衰老生物通路高度相似，三种干预共同抑制免疫衰老

据 [Lifespan.io 的报道](https://lifespan.io/dogs-and-people-age-in-similar-ways/)，研究人员对 18 只退役警犬分别给予干细胞（cMSC）、NMN（一种 NAD⁺前体，帮助细胞维持能量代谢）和雷帕霉素三种不同干预，尽管作用方式各异，三组共同影响了 106 个基因，研究者将其归纳为"基础抗衰老通路"，核心共同点是抑制免疫衰老——即免疫系统随年龄功能下降的过程。研究还发现这些基因在狗与人之间的保守程度高于小鼠与人，支持伴侣犬作为衰老研究模型的价值。这项研究没有对照组且动物数量少，结果只能作为初步信号，不能直接推论对人体有同等效果。

![Canine Intervention Effects](https://lifespan.io/wp-content/uploads/2026/12/Canine-Intervention-Effects.jpg)

### 3. AI 从肠癌切片预测基因突变状态，不依赖图像深层特征仍达竞争水平

[论文索引/摘要](https://papers.cool/arxiv/2612.06177)介绍了 ExCellRep，一个用于预测结直肠癌分子标志物的模型。微卫星不稳定性（MSI）和 BRAF、KRAS 基因突变状态决定化疗和靶向治疗方案，传统检测需要分子实验室。ExCellRep 的特别之处在于，它不使用高维图像嵌入，而是用细胞的类型、大小、周围组织构成等"可命名属性"来描述每个细胞核，再通过图神经网络做整张切片的预测。在三个结直肠癌数据集上，MSI 预测的 AUROC（衡量分类准确性的指标，1 为满分）分别为 0.906、0.824 和 0.850，与基于病理大模型的方法持平，在其中一个数据集上更高。可解释的输入使研究者能直接测试"删除某类细胞后预测如何变化"，这是黑箱模型难以做到的。研究为预印本阶段，临床替代分子检测尚待前瞻性验证。

### 4. AI 编码智能体用传统计算方法折叠蛋白质结构，接近 AlphaFold 3 但有明显短板

[Dream-Folding-Bench 论文](https://papers.cool/arxiv/2612.05675)评测了 12 个来自 Google、OpenAI 和 Anthropic 的前沿编码智能体，任务是在不调用神经网络的条件下，从氨基酸序列预测蛋白质的三维结构。评测指标 GDT\_TS 衡量预测结构与真实结构的吻合程度（满分 100）。最佳智能体 Fable 5.2 在可访问序列数据库的"开卷"条件下得分 56.9，在无数据库的"闭卷"条件下仅 24.1；对于有近似已知结构可参考的目标，智能体接近 AlphaFold 3，但遇到没有模板的新颖蛋白质，平均得分不到 AlphaFold 3 的一半。这说明通用编码智能体目前能利用已有知识，但在真正需要从头预测结构时仍有较大差距。

### 5. 50 岁时血液干细胞中约半数线粒体基因组可能携带突变

据 [News-Medical 的报道](https://www.news-medical.net/news/20261203/By-age-50-half-the-mitochondrial-genomes-in-your-blood-stem-cells-could-carry-mutations.aspx)，研究人员发现线粒体 DNA（细胞"能量工厂"线粒体自带的遗传物质，独立于细胞核 DNA）的突变在人一生中持续积累，在血液干细胞中，到 50 岁时约半数线粒体基因组可能已携带突变。自然选择对这些突变的态度随频率变化：突变比例低时会被保留，比例升高后则受到抑制。这一发现同时揭示，随机的突变频率波动会干扰用线粒体 DNA 追踪细胞谱系的可靠性。来源为摘要级，具体样本规模和研究设计待核查。

[![来源配图：By age 50, half the mitochondrial genomes in your blood stem cells could carry mutations](https://www.news-medical.net/images/news/ImageForNews_853497_17963376783934131.jpg)](https://www.news-medical.net/news/20261203/By-age-50-half-the-mitochondrial-genomes-in-your-blood-stem-cells-could-carry-mutations.aspx)

### 6. 肠道细菌代谢物保护造血干细胞免于白血病，同时加速其衰老

据 [News-Medical 的报道](https://www.news-medical.net/news/20261203/Gut-bacterial-metabolite-protects-blood-stem-cells-from-leukemia-while-accelerating-aging.aspx)，金泽大学等机构在《Stem Cell Reports》发表研究，发现肠道细菌产生的一种代谢物存在生物权衡：它能保护造血干细胞（负责持续生产血液和免疫细胞的"母细胞"）不发展为白血病，但同时会加速这些干细胞自身的衰老。这类权衡提示，单纯抑制某条抗衰老通路可能在其他维度付出代价。来源为摘要级，具体机制和实验模型待核查。

### 7. 泛癌症基因表达分类框架，梯度归因找回已知组织来源标志物

[论文索引/摘要](https://papers.cool/arxiv/2612.05830)报告了一个在 TCGA 数据集上训练的卷积注意力模型，使用全部 60,660 个基因的 RNA 测序特征对 33 种肿瘤类型分类，测试准确率达 93.1%。通过梯度×输入归因方法，模型识别出 KLK3（前列腺标志物）、ALB（肝脏标志物）等已知的组织来源基因，支持归因结果具有生物学意义而非仅靠表达量高低。这类可解释框架的价值在于能检验模型"依据什么做出诊断"，而不只是报告准确率数字。研究为预印本阶段，临床诊断应用尚待独立验证。

### 8. 手机认知测试项目启动，追踪中年人认知波动以早期识别痴呆风险

据 [News-Medical 的报道](https://www.news-medical.net/news/20261203/New-2416-million-project-uses-smartphone-tests-to-track-midlife-cognition.aspx)，宾州州立大学、爱因斯坦医学院和威斯康星大学麦迪逊分校共同领衔一项 1600 万美元的多校合作研究，将开发针对中年人的简短手机端认知测试，目标是区分阿尔茨海默症等痴呆的早期变化与正常的日常认知起伏。该项目目前处于开发和研究设计阶段，来源为摘要级，测试工具有效性尚待后续数据验证。

[![来源配图：New $16 million project uses smartphone tests to track midlife cognition](https://www.news-medical.net/images/tags/TagImage-1241-45296008423622681466-620x480.jpg)](https://www.news-medical.net/news/20261203/New-2416-million-project-uses-smartphone-tests-to-track-midlife-cognition.aspx)

### 9. fMRI 脑年龄估计模型可跨不同脑区分辨率迁移，预测误差与年龄相关

[论文索引/摘要](https://papers.cool/arxiv/2612.04584)介绍了一类称为时空协方差神经网络（STVNN）的模型，用于分析功能磁共振成像（fMRI）数据——即通过血氧水平变化反映脑区活动的脑成像技术。该模型的参数数量不随脑区数量变化，因此可以在一种脑区分辨率下训练后，直接迁移到其他分辨率而无需重新训练。在 Human Connectome Project 的静息态 fMRI 数据中，模型预测误差与年龄的关联在不同分辨率下保持稳定，研究者据此提出其误差可作为候选生物年龄指标。脑年龄估算值与实际年龄的差值属于统计估算，不能直接解读为个人大脑已加速老化；该结果为预印本，尚待同行评审。

---

## **⚡ 产品与功能更新**

### 日本诊所用干电极头戴设备同时采集六人脑电波

据 [Longevity.Technology 的报道](https://longevity.technology/news/japan-clinic-records-up-to-six-brains-at-once/)，一家日本诊所使用干电极脑电图（EEG）头戴设备，累计完成约 560 次脑波采集，每人准备时间降至 5 至 10 分钟，且最多可同时为六名参与者记录脑电信号。传统脑电图需要隔音室、专业人员和在每个头皮位置涂抹导电胶，干电极设备省去了这一步骤，降低了临床和研究场景的使用门槛。报道未披露设备品牌、采集数据用于何种具体分析，以及信号质量与湿电极的对比数据。

---

## **🧪 前沿研究**

### 衰老令大脑蛋白质生产和代谢发生广泛变化

据 [News-Medical 的报道](https://www.news-medical.net/news/20261203/Brain-aging-triggers-widespread-changes-in-protein-production-and-metabolism.aspx)，梅奥诊所研究人员在《Neuron》发表研究，使用临床前模型（即动物实验）发现年龄会影响大脑整体的蛋白质变化模式。来源为摘要级，具体动物物种、样本量和关键量化结果待查阅原文核对，动物实验结果不能直接推论对人脑同样成立。

### 血液生物标志物估算生物年龄的机器学习模型系统综述发表

[europepmc 收录的这篇同行评审论文](https://europepmc.org/article/MED/43123756)对利用常规血液检测指标估算生物年龄（即身体实际衰老程度，有别于出生年龄）的机器学习模型进行了系统综述和质量评估。生物年龄时钟是衰老研究的核心工具之一，系统综述能帮助研究者判断现有模型的可靠性和方法差异。具体纳入研究数量、主要质量问题和结论待阅读原文。

---

## **⌘ 开源 TOP 项目**

### ismailtatli/BrainAge-XAI：用结构脑 MRI 估算大脑年龄并生成可解释报告

[BrainAge-XAI 仓库](https://github.com/ismailtatli/BrainAge-XAI)提供了一套基于结构 MRI 图像（即常规磁共振扫描）估算大脑年龄的深度学习工具，采用多视图学习和可解释 AI（XAI）技术，能够校正年龄偏差并输出个人研究报告。大脑年龄估算值与实际年龄的差值是衰老研究中的常用指标，可解释性设计让研究者能追溯模型关注了哪些脑区特征。该工具面向神经科学研究者，仓库描述提到用于"个人研究报告"，许可证和运行环境要求需查阅 README 确认；大脑年龄估算属于统计指标，不能用于个人临床诊断。

---

## **❓ 相关问题**

### balomenib 停药后效果持续，是否意味着它改变了糖尿病的根本病因？

目前不能得出这个结论。据 [Longevity.Technology 的报道](https://longevity.technology/news/clywedogs-diabetes-pill-keeps-working-after-the-dosing-stops/)，试验只观察到停药三个月后血糖标志物仍好于安慰剂，这说明效果持续时间较长，但具体机制来源中未说明。持续效果可能源于多种原因，不一定代表疾病根本改变。这是小型试验的初步结果，样本规模待核查，结论需要更大规模研究验证。