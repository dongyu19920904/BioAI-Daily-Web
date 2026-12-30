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
The clearance is a device safety authorization — not a therapeutic approval.
```

## **🔥 Today's Top 8 Highlights**

### 1. PrecivityAD2 Blood Test Helps Doctors Diagnose Alzheimer's More Accurately

PrecivityAD2, a blood test developed by C2N Diagnostics, has received FDA 510(k) clearance — a regulatory recognition of medical device safety and effectiveness, not a therapeutic approval. According to [media coverage from News-Medical](https://www.news-medical.net/news/20261229/Study-validates-PrecivityAD2-for-Alzheimere28099s-diagnosis-accuracy.aspx), a large international study led by Washington University School of Medicine found the test accurately identifies Alzheimer's-related brain changes and significantly boosts physicians' diagnostic confidence. Traditional diagnosis relies on brain scans or cerebrospinal fluid — if a blood test can substitute, it dramatically lowers the barrier to screening. Specific sample sizes and accuracy figures weren't provided in the summary and need verification. 🧠

### 2. Aging Cell Factories Running on Overdrive May Be a Root Cause of Senescence

Researchers studying *C. elegans* (roundworms) found that the nucleolus — a structure inside the cell nucleus — expands continuously with age, churning out excess ribosomes (the cell's protein-making machinery) and eventually overwhelming the entire system responsible for maintaining protein quality, a process known as proteostasis collapse, which is linked to Alzheimer's and other age-related diseases. According to [reporting from Lifespan.io](https://lifespan.io/nucleolar-aging-may-overwhelm-cells-protein-handling/), knocking out the regulatory gene *ncl-1* caused large amounts of proteins to misfold and accumulate, while the cell's self-cleaning process (autophagy) and mitochondrial energy metabolism also broke down; layering in Alzheimer's-associated proteins made things even worse. These are roundworm results — whether mammals share a similar mechanism still needs follow-up research. 🔬

[![Source image: Nucleolar Aging May Overwhelm Cells' Protein Handling](https://lifespan.io/wp-content/uploads/2026/12/Nucleolar-Aging-May-Overwhelm-Cells-Protein-Handling-262x187.webp)](https://lifespan.io/nucleolar-aging-may-overwhelm-cells-protein-handling/)

### 3. Dementia-Free Later Life Is Getting Longer for Both Americans and Chinese Older Adults

Two studies tracked cognitive health in older adults — one using the US Health and Retirement Study (1998–2022) and the other using China's Longitudinal Healthy Longevity Survey (2002–2022). As [Fight Aging! summarizes](https://www.fightaging.org/archives/2026/12/the-length-of-later-life-spent-free-from-dementia-is-increasing/), the US data shows that between 2004 and 2018, the proportion of post-50 life spent dementia-free rose from roughly 0.87 to 0.95 for men and from 0.82 to 0.89 for women; the Chinese data shows that cognitive health life expectancy at age 65 increased by 1.87 years for men and 2.70 years for women between 2012 and 2022. Researchers suspect cardiovascular health improvements play a role, but both are observational studies — no causal claims can be made. 📈

### 4. MolDiscoveryBench Shows AI Drug Discovery Agents Pass Only 31% of Real-World Decision Tasks

[MolDiscoveryBench](https://papers.cool/arxiv/2612.43443) is a newly released benchmark that uses 100 tasks to test whether language model agents can do what real drug discovery teams do — select candidate molecules from experimental data and predict their properties. Each task is reconstructed from a published drug research project, and passing requires hitting the mark on all three components: molecule selection, numerical prediction, and priority ranking. Among the 9 systems tested under a unified protocol, the best performer passed only 31 tasks; even among 44 attempts where molecular ranking correlation exceeded 0.90, only 11 ultimately passed. The results suggest current AI can help with parts of the pipeline, but can't yet handle end-to-end drug discovery decisions independently. 🤖

### 5. ZYMA, an Enzyme Catalysis AI Framework, Models Reactions Autonomously Across Scales

[ZYMA](https://papers.cool/arxiv/2612.44748) is a self-iterating AI modeling framework built specifically for enzyme catalysis — a problem that demands reasoning simultaneously across a dozen orders of magnitude, from individual electron transfers to entire metabolic pathways. Its core design is "falsification-driven": every candidate model must survive adversarial testing across datasets, and failed attempts are logged into a "negative memory" rather than discarded. After 832 autonomous iterations (over 5,200 experiments), ZYMA won 32 out of 34 multi-scale benchmarks and can zero-shot transfer to roughly 510,000 human metabolites for drug metabolism risk screening. These are preprint-stage results and haven't yet gone through peer review. ⚗️

### 6. RPR Method Preserves Small-Molecule Accuracy While Extending Affinity Prediction to Macrocyclic Peptides

[This paper](https://papers.cool/arxiv/2612.44769) tackles a real headache in AI drug discovery: extending a molecular foundation model optimized for small molecules to macrocyclic peptides (a structurally more complex drug class) tends to degrade the model's original small-molecule accuracy. The proposed Robust Proxy Rehearsal (RPR) method monitors performance degradation across protein families and adaptively reinforces training, achieving simultaneous ranking correlation improvements on the open-source model Boltz-2 — macrocyclic peptides went from 0.17 to 0.26, small molecules from 0.38 to 0.46, and the worst-case family degradation dropped from 0.44 to 0.23. The code is open-source and the repo link is available on the [paper index/abstract page](https://papers.cool/arxiv/2612.44769), though direct deployability still needs verification. 💊

### 7. ShiftMind Uses Dual-System Reinforcement Learning to Infer Molecular Structure from NMR Spectra

[ShiftMind](https://papers.cool/arxiv/2612.44685) trains a molecular structure elucidation agent using "dual-system reinforcement learning": a frozen specialist model (System 1) proposes candidate structures, while a reasoning language model (System 2) checks and refines them using chemical knowledge. On the Spectune-524 and FairNMR-500 benchmarks, the largest version (ShiftMind-176B) achieved Top-1 accuracy of 91.41% and 90.20% respectively, surpassing the specialist model's Top-20 coverage range by 4 percentage points. NMR spectrum interpretation is central to identifying natural products and unknown compounds — AI assistance here could accelerate the discovery of new drugs and bioactive natural substances. These are preprint-stage results; external validation is pending. 🧪

### 8. Major Longevity M&A Deals in 2026 Reveal an Industry Workaround

According to [a roundup by Longevity.Technology](https://longevity.technology/news/the-deals-that-defined-2026/), several significant 2026 transactions in the longevity space — spanning AI pharma, cheek-swab biomarker testing, and smart rings — collectively reveal an industry reality: because regulators currently don't approve drugs with "treating aging" as an indication, related investments show up disguised as lung disease treatments, diagnostic devices, or consumer wellness products. The article describes this as "the aging economy walking in through other doors." Specific deal values and target company names weren't listed in the summary — check the [original report](https://longevity.technology/news/the-deals-that-defined-2026/) for the full picture. 💼

[![Source image: The deals that defined 2026](https://longevity.technology/wp-content/uploads/2026/12/the-deals-that-defined-2026-brain-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/the-deals-that-defined-2026/)

---

## **🧪 Frontier Research**

### Brain-Body Multi-Omics Study on Depression and Cognitive Aging

This [paper](https://europepmc.org/article/MED/43245441) (peer-review status pending verification) simultaneously analyzes multi-omics data — meaning integrated layers of genetic, proteomic, and epigenetic data — from both the brain and body under two conditions: depression and cognitive aging. The research direction ties directly into aging clocks (methods that estimate biological age from biomarkers), and the study subjects are human. Specific sample sizes, key findings, and study design details weren't included in the summary and need to be verified against the original text.

### Deep Learning Classification of Autism Spectrum Disorder Using Multi-Parameter Neuroimaging

[This preprint](https://papers.cool/arxiv/2612.44934) combines attention mechanisms (Transformer) and graph neural networks (GNN) for MRI-based classification of autism spectrum disorder (ASD): structural imaging is processed by a feature-tokenized Transformer, functional connectivity is analyzed by a graph attention network, and the dual-branch fusion achieves an AUC of 0.83. Models like this can boost classification accuracy while also outputting interpretable brain region importance weights, helping researchers identify structural and functional connectivity features associated with ASD. This is a binary classification performance evaluation — it doesn't mean the tool is ready for clinical diagnosis or can predict individual disease risk.

---

## **⌘ Top Open Source Projects**

### nopara73/LongevityWorldCup: Open-Source Longevity Athletics Leaderboard Platform

This [repository](https://github.com/nopara73/LongevityWorldCup) provides an open-source "longevity athletics" platform built around a biological age calculator, athlete profile management, and a public leaderboard. Biological age is an estimate of how much your body has actually aged based on physiological markers — unlike chronological age, it can be used to track the effects of health interventions. It's a good fit for individuals or community operators interested in quantified health and competitive longevity. Last active: 2026-12-29; current stars: 28. License and deployment status aren't mentioned in the description — check the repo README before use.

### KuaileDong/clock-cac-multiomics: Reproducible Analysis of Aging Clock CpG Sites and Coronary Artery Calcification

This [repository](https://github.com/KuaileDong/clock-cac-multiomics) provides fully reproducible code for analyzing associations between aging clock-related CpG sites (specific DNA methylation positions that form the core data source for aging clocks), monocyte gene expression, and coronary artery calcification. Coronary artery calcification is an imaging marker of cardiovascular aging — placing it in the same analytical framework as multi-omics aging clocks helps clarify the relationship between epigenetic aging and cardiovascular health. The companion paper sits in the same research domain as today's featured multi-omics aging clock study, so the two are worth reading side by side. Last active: 2026-12-29; stars: 1; license status pending verification.