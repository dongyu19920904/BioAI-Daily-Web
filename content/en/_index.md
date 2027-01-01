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
## **Today's Digest**

```
Cell reprogramming therapy enters its first early human trial, with initial safety signals looking good.
Separately, a new study suggests gut metabolites may affect how the brain processes genes with age, but the evidence is still mouse-only and correlational.
The human data comes from just three patients with no control group, so read it as safety info only, not efficacy.
```

## 🔥 **Today's Top 7 Focus Stories**

### 1. Cell Reprogramming Produces Its First Human Clinical Data, in the Eye

Life Biosciences rolled out interim Phase 1 results this year for its ER-100 program, a gene therapy built on the OSK gene combo and delivered to the eye, aiming to "partially reset" already-specialized cells into a more youthful state. In early observations of 3 glaucoma patients, the low dose was well tolerated, and 2 patients showed signals of visual field improvement. According to [Lifespan.io's annual review](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/), this is the first time a partial cell reprogramming strategy has produced human clinical data, after prior testing only in rodents and primates. The sample size is tiny and there's no control group, so right now it only tells us the low dose looks safe. No efficacy conclusions can be drawn. 👀

[![Source image: 2026: Rejuvenation Biotechnology Began to Look Like Medicine](https://lifespan.io/wp-content/uploads/2026/12/2026-December-Editorial-262x187.png)](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/)

### 2. TMAO, a Gut Bacterial Metabolite, Interferes with RNA Splicing in the Brain

RNA splicing is the key step where cells process genetic information into usable proteins. A Stanford team publishing [this study](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/) in *Nature Microbiology* found that TMAO, a gut metabolite that rises with age, suppresses multiple regulatory genes in the brain responsible for RNA splicing, including Tia1 and Srrm2. The researchers screened 872 age-associated blood metabolites from three large human cohorts, then narrowed things down to two candidate molecules through mouse injection experiments, with TMAO showing the broadest impact. For now, the mechanism work was done in mice and cultured cells, and there's no stable cognitive impairment showing up at the behavioral level. The link between gut metabolites and human cognitive decline is correlational, not causal.

[![Source image: A Gut Microbial Metabolite Alters RNA Splicing in the Brain](https://lifespan.io/wp-content/uploads/2026/12/A-Gut-Microbial-Metabolite-Alters-RNA-Splicing-in-the-Brain-262x187.webp)](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)

### 3. Extracellular Vesicles from Exercise Improve Memory in Alzheimer's Mice

Extracellular vesicles are tiny "delivery packages" secreted by cells, carrying proteins and passing messages between organs. [This study](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/), published in *Nature Aging*, found that after mice swam for exercise, their blood vesicles carried significantly more FNDC5/irisin protein. Injecting those vesicles into Alzheimer's model mice improved both object recognition and spatial memory, while vesicles from couch-potato mice did nothing. The researchers then confirmed in young men that after six weeks of high-intensity interval training, serum FNDC5/irisin also went up and correlated positively with BDNF, a protein that protects neurons. Next up: testing enriched vesicles as a therapy in animals. Human intervention hasn't started yet. 🏊

[![Source image: A Potential Molecular Reason Why Exercise Improves Memory](https://lifespan.io/wp-content/uploads/2026/12/A-Potential-Molecular-Reason-Why-Exercise-Improves-Memory-262x187.webp)](https://lifespan.io/a-potential-molecular-reason-why-exercise-improves-memory/)

### 4. General-Purpose LLMs Outperform Specialized Models at Protein Circular Permutation Prediction

Protein circular permutation means rearranging where a protein chain's head connects to its tail while keeping its function intact, a concrete and genuinely tricky design task in protein engineering. [This paper](https://papers.cool/arxiv/2612.48402) benchmarked specialized models like AlphaFold 3 and ESMFold2 against 21 general-purpose model configurations from the Claude, GPT, and Gemini families across 9 proteins and 527 experimentally characterized sites. GPT-6.3-astra took first place in the combined ranking across four evaluation metrics, beating every specialized predictor. Heads up, though: the results are from a preprint awaiting peer review, and they cover only this specific protein design task. They don't mean general models are better across all of biology.

### 5. CellCodex Predicts Cellular Gene Expression After Drug and Genetic Perturbations, No Training Required

Predicting how a drug or gene knockout will shift the activity of thousands of genes inside a cell, aka the transcriptome, is the core challenge for virtual cell models. [This preprint](https://papers.cool/arxiv/2612.48313) introduces CellCodex, a framework that taps a frozen GPT-6.3-Astra model with zero task-specific training, inferring gene expression direction by querying pre-curated experimental databases and reference manuals. Across 960 held-out perturbation tests (560 gene knockdowns and 400 drug treatments), gene direction prediction improved roughly 2.5x in F1 score over directly prompted models, and drug direction prediction improved about 17.6x. Caveats: it's a preprint, all tests ran on cell lines, and that's a big gap from real human physiology.

### 6. PRISM, an AI-Assisted Brain Age Estimation Framework, Uses Graph Neural Networks to Pin Down Alzheimer's-Related Brain Regions

Brain age estimation infers the brain's "biological age" from MRI images, and the gap versus actual age can serve as a reference indicator for neurological health. [This paper](https://papers.cool/arxiv/2612.47923) proposes PRISM, a framework that progressively prunes the brain-region connectivity graph, ultimately keeping just 26.88% of original nodes and 4.74% of edges. On the ADNI and OASIS datasets, it hit 92.78% classification accuracy between healthy controls and Alzheimer's patients, plus roughly 80% accuracy for identifying mild cognitive impairment. The retained core regions show some overlap with known Alzheimer's atrophy patterns. It's a preprint, the classification performance hasn't been validated in independent clinical cohorts, and the brain age gap is an estimation metric, not a direct read on any individual's disease risk.

### 7. Aging Reshapes Macrophage Function and Worsens Sepsis Outcomes

Macrophages are the immune system's "sentinel cells," tasked with spotting and clearing pathogens. [News-Medical's report](https://www.news-medical.net/news/20261231/Aging-reshapes-macrophages-and-worsens-sepsis-outcomes.aspx) notes that as people age, macrophage function undergoes structural changes, leaving older patients more prone to organ failure when sepsis, a body-wide inflammatory response triggered by severe infection, hits. Mortality runs significantly higher than in younger patients. Keep in mind this is media-level coverage, and the specific mechanisms and experimental data await a look at the original research. ⚠️

---

## ⚡ **Product & Feature Updates**

### FidOpt: A Unified Evaluation Platform for Biomedical Image Analysis

Biomedical image analysis has long had a pain point: every paper picks its own datasets and its own train/test splits, so results can't be compared side by side. [This preprint](https://papers.cool/arxiv/2612.48856) introduces FidOpt, a platform that puts datasets, run methods, and scoring rules all in one place. It currently houses 355 public datasets, 6,786 test cases, and 74 methods, supports AI agents running the evaluation pipeline automatically, and keeps scoring standards identical for every submitter. The platform lives at fidopt.io. License info and long-term maintenance status still need checking, so treat the platform's public information as the source of truth for actual results.

---

## 🧪 **Cutting-Edge Research**

### graFFa, a General Molecular Force Field, Learns Bonded and Non-Bonded Parameters Together

Molecular force fields are tools that simulate the forces between atoms with math, and the accuracy of large-scale drug molecule simulations leans heavily on them. Traditionally, machine learning predicts bonded parameters while empirical non-bonded parameters get bolted on separately, and that mismatched sourcing limits how well models transfer. [This preprint](https://papers.cool/arxiv/2612.47270) proposes graFFa, which starts from quantum mechanics reference data, learns both parameter types simultaneously, and uses physical regularization to solve the parameter non-uniqueness problem. It delivered reasonable results on hydration free energies in the FreeSolv benchmark, NMR backbone coupling constants for small peptides, and transfer tests on large protein molecules. As usual, it's a preprint, and industrial-scale simulation readiness awaits independent verification.

---

## 💻 **Top Open Source Projects**

### vidhya0304/NeuroAgeAI: An MRI-Based Brain Age Estimation and Neurological Disease Screening Tool

[NeuroAgeAI](https://github.com/vidhya0304/NeuroAgeAI) is an open source project aimed at researchers, using deep learning to estimate brain age from MRI images and attempting to assist with neurological disease screening. Brain age estimation means inferring the brain's biological age from imaging, and the gap versus actual age often serves as a reference indicator in aging research. The repo homepage has a project description. Star counts aren't listed, and the license and supported MRI data formats need a README check. The estimates are statistical inference and can't replace clinical diagnosis.

### stevanjokic/rws-ppg-datasets-vascular: A Million-Scale Real-World PPG Vascular Dataset

[This repo](https://github.com/stevanjokic/rws-ppg-datasets-vascular) provides two large photoplethysmography (PPG) datasets. PPG is a technique that infers vascular status by capturing changes in light reflected off the skin with a camera, and it shows up all the time in phone health apps. The data comes from over a million real-world recordings collected in unconstrained environments, designed to push research on vascular morphology classification and vascular bioage regression. The repo currently sits at 3 Stars, license info needs checking, and while the datasets can estimate vascular bioage, that's not the same as validated prediction of individual disease risk.

---

## ❓ **Related Questions**

### Can the Early Human Data on Cell Reprogramming Show These Therapies Already Work?

Nope. ER-100's Phase 1 data comes from just 3 patients with no control group, and its main goal was assessing safety and tolerability. The visual field improvements count as preliminary signals. According to [Lifespan.io's review](https://lifespan.io/2026-rejuvenation-biotechnology-began-to-look-like-medicine/), this is the first time a partial reprogramming strategy has produced data in humans, and confirming efficacy will take larger, controlled clinical trials. A Phase 1 safety signal is not clinical efficacy. 🚫