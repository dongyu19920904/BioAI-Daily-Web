---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/29
breadcrumbs: false
next: /en/2026-12/2026-12-29
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
A blood test for Alzheimer's disease has received regulatory clearance, helping doctors more accurately identify related brain changes.
Observational studies also show that older adults in both the US and China are spending more of their later years free from dementia.
The clearance is a device safety authorization, not a drug efficacy approval.
```

## **🔥 Today's Top 8**

### 1. PrecivityAD2 Helps Doctors Diagnose Alzheimer's More Accurately

PrecivityAD2, a blood test developed by C2N Diagnostics, has received FDA 510(k) clearance — a regulatory recognition of medical device safety and effectiveness, not a drug efficacy approval. According to [News-Medical's coverage](https://www.news-medical.net/news/20261229/Study-validates-PrecivityAD2-for-Alzheimere28099s-diagnosis-accuracy.aspx), a large international study led by Washington University School of Medicine found that the test accurately identifies Alzheimer's-related brain changes and significantly improves diagnostic accuracy. Traditional diagnosis relies on brain scans or cerebrospinal fluid; a blood-based alternative would substantially lower the barrier to screening. Specific sample sizes and accuracy figures were not provided in the summary and need verification.

### 2. Overloaded Cellular Protein Factories May Be a Common Root of Aging

Researchers studying *C. elegans* found that the nucleolus — a structure inside the cell nucleus — expands continuously with age, producing too many ribosomes (the cell's protein-synthesis "factories") and eventually overwhelming the system responsible for maintaining protein quality. According to [Lifespan.io's report](https://lifespan.io/nucleolar-aging-may-overwhelm-cells-protein-handling/), this process, called proteostasis collapse, is linked to Alzheimer's and other age-related diseases. Knocking out the regulatory gene *ncl-1* caused large amounts of proteins to misfold and accumulate, while cellular self-cleaning (autophagy) and mitochondrial energy metabolism also broke down; compounding this with Alzheimer's-related proteins made things worse. These are results from worm experiments, and whether similar mechanisms exist in more complex mammals still needs follow-up research. 🔬

[![Source image: Nucleolar Aging May Overwhelm Cells' Protein Handling](https://lifespan.io/wp-content/uploads/2026/12/Nucleolar-Aging-May-Overwhelm-Cells-Protein-Handling-262x187.webp)](https://lifespan.io/nucleolar-aging-may-overwhelm-cells-protein-handling/)

### 3. Older Adults in the US and China Are Both Spending More Time Dementia-Free

Two studies tracked cognitive health in older adults — one using the US Health and Retirement Study (1998–2022) and one using China's Healthy Longevity Longitudinal Survey (2002–2022). As [Fight Aging! summarizes](https://www.fightaging.org/archives/2026/12/the-length-of-later-life-spent-free-from-dementia-is-increasing/), US data shows that between 2004 and 2018, the proportion of post-50 life spent dementia-free rose from roughly 0.87 to 0.95 for men and from about 0.82 to 0.89 for women. Chinese data shows that cognitive health life expectancy at age 65 increased by 1.87 years for men and 2.70 years for women between 2012 and 2022. Researchers suspect improved cardiovascular health plays a role, but both studies are observational and cannot establish causation. 📈

### 4. AI Drug Discovery Agents Pass Only 30% of Real-World Decision Tasks

[MolDiscoveryBench](https://papers.cool/arxiv/2612.43443) is a newly released benchmark that tests language model agents on 100 tasks designed to replicate the kind of decisions a real drug discovery team makes — screening candidate molecules from experimental data and predicting their properties. Each task is reconstructed from a published drug research project, and passing requires hitting the mark on all three components: molecule selection, numerical prediction, and priority ranking. Among the 9 systems tested under a unified protocol, the best-performing one passed only 31 tasks. Even among the 44 attempts where molecular ranking correlation exceeded 0.90, only 11 ultimately passed. The results suggest current AI can help with parts of the pipeline, but isn't ready to handle the full decision loop on its own. 🤖

### 5. ZYMA Autonomously Models Enzyme Catalysis Across Scales

[ZYMA](https://papers.cool/arxiv/2612.44748) is a self-iterating AI modeling framework built to handle enzyme catalysis, a problem that requires reasoning simultaneously across a dozen orders of magnitude — from individual electron transfers to entire metabolic pathways. Its core design is "falsification-driven": every candidate model must survive adversarial testing across datasets, and failed attempts are logged into a "negative memory" rather than discarded. After 832 autonomous iterations (more than 5,200 experiments), it outperformed competing approaches on 32 of 34 multi-scale benchmarks and achieved zero-shot transfer to roughly 510,000 human metabolites for drug metabolism risk screening. These are preprint-stage results and have not yet undergone peer review. ⚗️

### 6. RPR Preserves Small-Molecule Accuracy When Extending Affinity Models to Macrocyclic Peptides

[This paper](https://papers.cool/arxiv/2612.44769) tackles a real pain point in AI drug discovery: extending molecular foundation models originally optimized for small molecules to macrocyclic peptides — a structurally more complex class of potential drugs — tends to degrade small-molecule prediction accuracy. The researchers propose Robust Proxy Rehearsal (RPR), which monitors performance degradation per protein family and adaptively reinforces rehearsal. Applied to the open-source model Boltz-2, RPR improved ranking correlation for both molecule classes simultaneously: macrocyclic peptides went from 0.17 to 0.26, small molecules from 0.38 to 0.46, and the worst-case family degradation dropped from 0.44 to 0.23. The code is open-source and the repository link can be found on the [paper index/abstract page](https://papers.cool/arxiv/2612.44769). Whether it's ready for direct deployment still needs verification.

### 7. ShiftMind Uses Dual-System RL to Infer Molecular Structure from NMR Spectra

[ShiftMind](https://papers.cool/arxiv/2612.44685) trains a molecular structure elucidation agent using dual-system reinforcement learning: a frozen specialist model (System 1) proposes candidate structures, while a reasoning language model (System 2) checks and refines them using chemical knowledge. On the Spectune-524 and FairNMR-500 benchmarks, the largest version (ShiftMind-176B) achieved Top-1 accuracy of 91.41% and 90.20% respectively, and its Top-1 accuracy exceeds the specialist model's Top-20 coverage by 4 percentage points. NMR spectrum analysis is a core step in identifying natural products and unknown compounds, so AI-assisted elucidation could speed up discovery of new drugs and bioactive substances. These are preprint-stage results, and external validation is pending. 🧪

### 8. The Big Longevity M&A Deals of 2026 Reveal How the Industry Actually Operates

According to [Longevity.Technology's roundup](https://longevity.technology/news/the-deals-that-defined-2026/), several major deals in the longevity space in 2026 — spanning AI pharma, cheek-swab biomarker testing, and smart rings — collectively reveal an industry reality: because regulators currently don't approve drugs with "treating aging" as an indication, longevity investment tends to show up dressed as lung disease treatments, diagnostic devices, or consumer health products. The article describes this as "the longevity economy getting in through a different door." Specific deal values and target company names weren't listed in the summary; check the [original coverage](https://longevity.technology/news/the-deals-that-defined-2026/) for details. 💼

[![Source image: The deals that defined 2026](https://longevity.technology/wp-content/uploads/2026/12/the-deals-that-defined-2026-brain-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/the-deals-that-defined-2026/)

---

## **🧪 Frontier Research**

### Brain-Body Multi-Omics Study on Depression and Cognitive Aging

This [paper](https://europepmc.org/article/MED/43245441) (peer-review status to be confirmed) simultaneously analyzes multi-omics data — integrating genomic, proteomic, and epigenetic layers — from both the brain and body in the context of depression and cognitive aging. The research direction is directly relevant to aging clocks (methods that estimate biological age from biomarkers), and the study subjects are human. Specific sample sizes, key findings, and study design details weren't provided in the summary and require checking the original paper.

### Deep Learning Classification of Autism Spectrum Disorder Using Multi-Parameter Neuroimaging

[This preprint](https://papers.cool/arxiv/2612.44934) combines attention mechanisms (Transformer) and graph neural networks (GNN) for MRI-based classification of autism spectrum disorder (ASD): structural imaging is processed by a feature-tokenized Transformer, functional connectivity is analyzed by a graph attention network, and the dual-branch fusion achieves an AUC of 0.83. Models like this can produce interpretable brain-region importance weights alongside classification scores, helping researchers identify structural and functional connectivity features associated with ASD. This is a performance evaluation on a binary classification task — it doesn't mean the tool is ready for clinical diagnosis or can predict individual disease risk.

---

## **⌘ Open Source Picks**

### nopara73/LongevityWorldCup: An Open-Source Longevity Athletics Leaderboard Platform

This [repository](https://github.com/nopara73/LongevityWorldCup) provides an open-source "longevity athletics" platform with a biological age calculator, athlete profile management, and a public leaderboard. Biological age estimates how much your body has actually aged based on physiological markers — different from chronological age — and can be used to track the effects of health interventions. It's a good fit for individuals or community operators interested in quantified health and competitive longevity tracking. The repo was last active on 2026-12-29 and currently has 28 stars. License and deployment status aren't mentioned in the description; check the README before use. ⭐

### KuaileDong/clock-cac-multiomics: Reproducible Analysis of Aging Clock CpG Sites and Coronary Artery Calcification

This [repository](https://github.com/KuaileDong/clock-cac-multiomics) provides fully reproducible code for analyzing associations between aging clock CpG sites (specific DNA methylation positions that form the core data source for aging clocks), monocyte gene expression, and coronary artery calcification. Coronary artery calcification is an imaging marker of cardiovascular aging, and placing it in the same analytical framework as multi-omics aging clocks helps clarify the relationship between epigenetic aging and cardiovascular health. The companion paper aligns with the multi-omics aging clock research featured in today's Frontier Research section — worth reading alongside it. Last active 2026-12-29, 1 star, license status to be confirmed. 🔗