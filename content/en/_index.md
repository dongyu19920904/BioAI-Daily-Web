---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/31
breadcrumbs: false
next: /en/2026-12/2026-12-31
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
Cellular reprogramming therapy enters its first human early-stage trial, with preliminary safety signals observed.
A separate study finds that gut metabolites may influence brain gene processing with age — evidence still limited to mouse experiments and correlations.
The human data above comes from only three patients with no control group; it speaks to safety, not efficacy.
```

## **🔥 Today's Top 7 Highlights**

### 1. Partial Cell Reprogramming Produces Its First Human Clinical Data — In the Eye

Life Biosciences published interim Phase 1 results for its ER-100 program this year — an OSK-based gene therapy delivered to the eye that attempts to "partially reset" differentiated cells to a more youthful state. In early observations of 3 glaucoma patients, low doses were well tolerated, and 2 patients showed visual field improvement signals. According to [Lifespan.io's annual review](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/), this marks the first time a partial reprogramming strategy has produced human clinical data, having previously been tested only in rodents and primates. The sample size is tiny, there's no control group yet, and the current takeaway is only that low doses appear safe — no efficacy conclusions can be drawn. 🧬

[![Source image: 2026: Rejuvenation Biotechnology Began to Look Like Medicine](https://lifespan.io/wp-content/uploads/2026/12/2026-December-Editorial-262x187.png)](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/)

### 2. TMAO — a Gut Bacterial Metabolite — Disrupts RNA Splicing in the Brain

RNA splicing is the key step where cells process genetic information into usable proteins. A Stanford research team published [this study](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/) in *Nature Microbiology*, finding that TMAO — a gut metabolite that rises with age — suppresses several regulatory genes responsible for RNA splicing in the brain, including Tia1 and Srrm2. The researchers screened 872 age-associated blood metabolites from three large human cohorts, then narrowed the field to two candidate molecules via mouse injection experiments; TMAO turned out to have the broadest effect. The mechanistic work was done in mice and cultured cells, no stable cognitive impairment has been demonstrated behaviorally, and the relationship between gut metabolites and human cognitive decline remains correlational, not causal. 🦠

[![Source image: A Gut Microbial Metabolite Alters RNA Splicing in the Brain](https://lifespan.io/wp-content/uploads/2026/12/A-Gut-Microbial-Metabolite-Alters-RNA-Splicing-in-the-Brain-262x187.webp)](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)

### 3. Exercise-Derived Extracellular Vesicles Improve Memory in Alzheimer's Mice

Extracellular vesicles are tiny "delivery packages" secreted by cells that carry proteins between organs. Published in *Nature Aging*, [this study](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/) found that after mice swam for exercise, vesicles in their blood carried significantly more FNDC5/irisin protein. When those vesicles were injected into Alzheimer's model mice, both object recognition and spatial memory improved — vesicles from sedentary mice had no such effect. The researchers then confirmed in young men that six weeks of high-intensity interval training also raised serum FNDC5/irisin, which correlated positively with BDNF (a neuron-protective protein). Next steps involve testing enriched vesicles as a therapy in animals; human intervention trials haven't started yet. 🏊

[![Source image: A Potential Molecular Reason Why Exercise Improves Memory](https://lifespan.io/wp-content/uploads/2026/12/A-Potential-Molecular-Reason-Why-Exercise-Improves-Memory-262x187.webp)](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/)

### 4. General-Purpose LLMs Outperform Specialized Models on Protein Circular Permutation Prediction

Protein circular permutation means rearranging where a protein chain's ends connect while keeping its function intact — a specific and technically demanding protein engineering task. [This paper](https://papers.cool/arxiv/2612.48402) benchmarked specialized models like AlphaFold 3 and ESMFold2 against 21 general-purpose model configurations from the Claude, GPT, and Gemini families across 9 proteins and 527 experimentally verified sites. GPT-6.3-astra ranked first in the combined scoring across four evaluation metrics, beating all specialized predictors. The results come from a preprint pending peer review, and they apply only to this specific protein design task — don't read this as general models winning at all biology problems. 🤖

### 5. CellCodex Predicts Drug and Gene Perturbation Effects on Cell Gene Expression — No Training Required

Predicting how a drug or gene knockout will shift the activity of thousands of genes in a cell (the transcriptome) is a core challenge for virtual cell models. [This preprint](https://papers.cool/arxiv/2612.48313) introduces the CellCodex framework, which uses a frozen GPT-6.3-Astra model with no task-specific fine-tuning, instead querying pre-compiled experimental databases and reference manuals to infer gene expression direction. Across 960 held-out perturbation tests (560 gene knockdowns and 400 drug treatments), the F1 score for gene direction prediction improved roughly 2.5x over direct prompting, and drug direction prediction improved roughly 17.6x. These are preprint results, all testing was done on cell lines, and the gap to real human physiology is substantial. 🧪

### 6. PRISM, an AI-Assisted Brain Age Estimation Framework, Uses Graph Neural Networks to Pinpoint Alzheimer's-Related Brain Regions

Brain age estimation uses MRI images to infer the brain's "biological age," with the gap from chronological age serving as a reference for neurological health. [This paper](https://papers.cool/arxiv/2612.47923) introduces the PRISM framework, which progressively prunes the brain's regional connectivity graph (retaining only 26.88% of original nodes and 4.74% of edges) to achieve 92.78% classification accuracy between healthy controls and Alzheimer's patients on the ADNI and OASIS datasets, with roughly 80% accuracy for mild cognitive impairment. The retained core brain regions show meaningful overlap with known Alzheimer's atrophy patterns. This is a preprint, classification performance hasn't been validated in an independent clinical cohort, and brain age gap is an estimated indicator — it can't directly assess individual disease risk. 🧠

### 7. Aging Rewires Macrophage Function and Worsens Sepsis Outcomes

Macrophages are the immune system's "sentinel cells," responsible for detecting and clearing pathogens. [This News-Medical report](https://www.news-medical.net/news/20261231/Aging-reshapes-macrophages-and-worsens-sepsis-outcomes.aspx) notes that with age, macrophage function undergoes structural changes that make elderly patients significantly more likely to experience organ failure — and higher mortality — when sepsis (a severe, whole-body inflammatory response to infection) strikes, compared to younger patients. This is media-level coverage; the specific mechanisms and experimental data require checking against the original research. ⚠️

---

## **⚡ Product & Feature Updates**

### FidOpt: A Unified Benchmarking Platform for Biomedical Image Analysis

Biomedical image analysis has a long-standing problem: different papers each pick their own datasets and train/test splits, making results impossible to compare across studies. [This preprint](https://papers.cool/arxiv/2612.48856) introduces the FidOpt platform, which consolidates datasets, methods, and scoring rules in one place. It currently indexes 355 public datasets, 6,786 test cases, and 74 methods, supports AI agents to run evaluations automatically, and applies consistent scoring standards to all submissions. The platform's website is fidopt.io; licensing and long-term maintenance status still need checking, and actual performance results depend on what the platform publicly reports.

---

## **🧪 Frontier Research**

### graFFa, a Universal Molecular Force Field, Learns Bonded and Non-Bonded Parameters Together

A molecular force field is a set of mathematical formulas that simulate the forces between atoms — large-scale drug molecule simulations depend heavily on their accuracy. Traditional approaches typically use machine learning for bonded parameters and empirical methods for non-bonded ones; the mismatch limits transferability. [This preprint](https://papers.cool/arxiv/2612.47270) introduces graFFa, which starts from quantum mechanics reference data and learns both parameter types simultaneously, using physical regularization to resolve non-uniqueness. It produces reasonable results on the FreeSolv benchmark for hydration free energy, NMR backbone coupling constants for small peptides, and transferability tests on larger protein systems. This is a preprint, and applicability to industrial-scale molecular simulation still needs independent validation.

---

## **⌘ Top Open Source Projects**

### vidhya0304/NeuroAgeAI: MRI-Based Brain Age Estimation and Neurological Disease Screening Tool

[NeuroAgeAI](https://github.com/vidhya0304/NeuroAgeAI) is a research-oriented open-source project that uses deep learning on MRI images for brain age estimation and neurological disease screening assistance. Brain age estimation infers a brain's biological age from imaging, and the gap from chronological age is commonly used as a reference metric in aging research. The repo homepage has a project description; the star count isn't listed, and the license and supported MRI data formats need checking in the README. Estimation results are statistical inferences and can't substitute for clinical diagnosis.

### stevanjokic/rws-ppg-datasets-vascular: A Million-Record Real-World PPG Vascular Dataset

[This repository](https://github.com/stevanjokic/rws-ppg-datasets-vascular) provides two large-scale photoplethysmography (PPG) datasets. PPG is a technique that captures changes in skin light reflection via camera to infer vascular state, commonly seen in mobile health apps. The data comes from over one million recordings in unconstrained real-world settings and is designed to advance research in vascular morphology classification and vascular biological age regression. The repo currently has 3 stars; license information needs verification. The dataset can estimate vascular biological age, but that's not the same as a validated predictor of individual disease risk.

---

## **❓ Related Questions**

### Does Early Human Data from Cell Reprogramming Mean the Therapy Already Works?

No. ER-100's Phase 1 data comes from just 3 patients with no control group. The primary goal is assessing safety and tolerability, and the visual field improvements are preliminary signals only. According to [Lifespan.io's review](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/), this is the first time a partial reprogramming strategy has produced any human data at all — confirming efficacy still requires larger, controlled clinical trials. A Phase 1 safety signal is not a clinical efficacy result. 🔬