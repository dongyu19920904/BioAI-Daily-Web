---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/16
breadcrumbs: false
next: /en/2026-12/2026-12-16
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
When gut metabolites were injected into young mice, genes regulating genetic information processing showed abnormalities in the brain.
A longevity family study spanning over 20 years found four blood proteins associated with surviving past age 90.
Both findings come from mouse experiments or observational studies and cannot establish that changing these markers would affect human outcomes.
```

## **🔥 Today's Top 10 Highlights** 🔥

### 1. Gut Metabolite TMAO Disrupts RNA Splicing in the Brain

A Stanford team published research in *Nature Microbiology*, analyzing blood metabolites that change with age across three human aging cohorts. They screened 30 candidate molecules produced by gut microbes that rise with age, then injected them into young male mice to observe brain gene expression changes two hours later. TMAO (trimethylamine N-oxide, a small molecule gut bacteria produce by breaking down dietary components) stood out the most: it suppressed eight mitochondrial genes involved in cellular energy production and, more critically, dialed down genes regulating RNA splicing — the processing step cells must complete when converting genetic information into proteins, where errors affect overall brain function rather than any single pathway. Another bile acid metabolite, GDCA, made over 200 DNA regions harder to read and significantly reduced spontaneous activity in male mice, with no equivalent effect in females. [Lifespan.io's detailed write-up](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/) covers the full experimental design if you want to dig deeper. All results are from mice and cultured human cerebrovascular cells — there's no evidence yet that these two metabolites produce equivalent effects in the human brain.

[![Source image: A Gut Microbial Metabolite Alters RNA Splicing in the Brain](https://lifespan.io/wp-content/uploads/2026/12/A-Gut-Microbial-Metabolite-Alters-RNA-Splicing-in-the-Brain-262x187.webp)](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)

### 2. Four Blood Proteins Associated with Surviving Past 90

The Leiden Longevity Study ran for 22 years, testing 326 blood proteins in participants including long-lived sibling pairs and their offspring. It identified four proteins simultaneously linked to longer survival, longer disease-free periods, and familial longevity: gelsolin, prothrombin, cartilage acidic protein 1, and haptoglobin. Gelsolin showed the strongest association with survival in the oldest age group. This is observational research — protein levels correlating with longevity doesn't mean boosting these proteins extends lifespan, and causality remains unconfirmed. [Longevity.Technology's coverage](https://longevity.technology/news/blood-protein-linked-to-survival-past-age-90/) has more research background.

[![Source image: Four blood proteins mark survival past 90](https://longevity.technology/wp-content/uploads/2026/12/blood-protein-linked-to-survival-past-age-90-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/blood-protein-linked-to-survival-past-age-90/)

### 3. Boosting Telomerase Activity Reduces Cartilage Degeneration in Mice 🦴

Telomeres are protective DNA segments at chromosome ends that shorten with each cell division; once they get short enough, they trigger cellular senescence — a process that accelerates cartilage cell damage in arthritis. Researchers engineered a mouse where the senescence signal normally triggered by critically short telomeres instead drives expression of telomerase (TERT, the protein that extends telomeres). Forty-two days after collagenase-induced arthritis, the engineered mice showed significantly less cartilage degeneration than controls, with notably lower biochemical markers of cartilage damage and virtually no elevation of senescence-associated secretory phenotype (SASP) in the affected joints. The team also delivered TERT mRNA via lipid nanoparticles to cultured human cartilage cells and saw similar anti-senescence effects. Worth noting: telomere shortening is itself a tumor-suppression mechanism, so this kind of therapy would require careful risk-benefit analysis in humans. It's still at the animal and cell experiment stage. See [Lifespan.io's coverage](https://lifespan.io/a-telomere-focused-approach-to-arthritis/) for details.

[![Source image: A Telomere-Focused Approach to Arthritis](https://lifespan.io/wp-content/uploads/2026/12/A-Telomere-Focused-Approach-to-Arthritis-262x187.webp)](https://lifespan.io/a-telomere-focused-approach-to-arthritis/)

### 4. DNMT3A Mutation in Hematopoietic Stem Cells Makes Neutrophils More Pro-Inflammatory 🧬

With age, hematopoietic stem cells — the "source" cells that generate all blood and immune cells — accumulate random mutations, and daughter cells carrying the same mutation gradually dominate in the bone marrow, a phenomenon called clonal hematopoiesis (CHIP). Published in *Cell Stem Cell*, this study performed single-cell multi-omics analysis on hematopoietic stem cells carrying the DNMT3A-R882 mutation. The mutation reduced monocyte output but increased neutrophil numbers, and those neutrophils showed stronger pro-inflammatory gene expression and abnormal effector functions. The researchers validated this in humanized mice, suggesting that DNMT3A mutation-driven neutrophil abnormalities may be a specific pathway through which clonal hematopoiesis triggers age-related inflammatory disease. This is cell and animal model research — the direct impact on human inflammatory disease risk still needs confirmation from prospective studies. See [fightaging.org's breakdown](https://www.fightaging.org/archives/2026/12/a-dnmt3a-mutation-in-clonal-hematopoiesis-drives-inflammatory-behavior-in-neurotrophils/) for the original link.

### 5. AI Screening of Clinical Trial Eligibility Criteria Can Identify Benefit and Risk Subgroups 🤖

This preprint broke down the eligibility criteria from an Alzheimer's drug trial (NCT00428389), combined them with real-world medication data from the Mayo Clinic, and used an AI agent to identify which patients benefited from switching medications and which faced higher adverse event risk. No significant association between switching and adverse event risk appeared in the overall population, but the AI-optimized "predicted benefit" subgroup showed reduced risk (hazard ratio 0.43) while the "predicted risk" subgroup showed elevated risk (hazard ratio 2.6). The hazard ratio here measures the rate of adverse events — below 1 means lower risk. The researchers emphasize that the optimized subgroup classifications are hypothesis-generating results that require independent prospective trial validation and can't directly guide current clinical decisions. [Paper index at papers.cool](https://papers.cool/arxiv/2612.23428).

### 6. Ballistocardiography Signals During Sleep Can Estimate Biological Age 😴

Ballistocardiography (BCG) passively captures the tiny mechanical vibrations from heartbeats and breathing during sleep using sensors placed under a mattress — no wearables needed. BCG-FM 2 is an upgraded foundation model for these signals, using contrastive learning pre-training on multi-night data. In test users aged 18–70, just one or two nights of data achieved the age estimation accuracy that the previous model needed six nights to reach, with multi-night averaging bringing the error down further to 2.97 years — comparable to state-of-the-art results from wearable optical heart rate sensors. Biological age estimation reflects overall physical condition as a reference indicator; a single result shouldn't be read as evidence of accelerated aging or improvement in an individual. The preprint is available at [papers.cool](https://papers.cool/arxiv/2612.23270).

### 7. AI Vision-Language Models Still Fall Well Short of Humans on Pathology Slide Reading 🔬

Immunohistochemistry (IHC) is a standard pathology technique that uses staining to make specific proteins visible on tissue sections, enabling identification of cell types and states. IHCBench systematically evaluated 20 open-source vision-language models on 33,173 IHC-related questions across three levels: identifying stained cells, counting cells, and scoring by rules. All open-source models significantly outperformed the "color-only" baseline on at most three question groups, with a median accuracy of just 15.6%. Closed-source large models scored very high on pure text questions but topped out at 44% on visual questions requiring cell type identification, and scored under 4% on PD-L1 cell counting questions (human readers score around 15.5%). This points to visual understanding — especially cell-level counting and localization — as the main bottleneck. The dataset and code are publicly available on [GitHub](https://github.com/Wenchuan-Zhang/IHCBench), and the [paper preprint](https://papers.cool/arxiv/2612.23946) has the full evaluation design.

### 8. Alzheimer's Tau Antibody VY7523 Fails Phase 1/2 Trial, Development Halted ❌

Voyager Therapeutics announced it's pulling the plug on VY7523. Tau protein is one of the abnormal aggregates that builds up in Alzheimer's brains, and VY7523 was designed to reduce that accumulation. In the completed Phase 1/2 multiple ascending dose trial, the drug demonstrated target engagement but failed to reduce pathological tau protein accumulation. This is a negative result: hitting the target doesn't equal clearing the pathological protein, let alone clinical benefit. Specific trial data are pending verification; per [Longevity.Technology's report](https://longevity.technology/news/voyager-halts-alzheimers-tau-antibody-after-phase-1-2-results/), published December 16, 2026.

### 9. A New Mathematical Framework for Protein-Ligand Binding Affinity Prediction 💊

In drug discovery, predicting how tightly a small molecule (ligand) binds to a protein is a key step in screening drug candidates. This preprint introduces a mathematical framework called Persistent Local Path Laplacian (PLPL), which extracts multi-scale directional features from 3D protein-ligand structures and combines them with machine learning to predict binding affinity. PLPL matches or outperforms existing state-of-the-art methods across six standard benchmark datasets including PDBbind. This is purely computational research with no experimentally validated drug candidate results yet. The [paper preprint](https://papers.cool/arxiv/2612.24693) has detailed metrics for each dataset.

### 10. Faster Physical Development in Childhood Linked to Faster Aging in Midlife ⏩

Per [News-Medical's report](https://www.news-medical.net/news/20261216/Faster-physical-development-in-childhood-linked-to-faster-aging-in-midlife.aspx), a study examining the relationship between childhood physical development speed and midlife aging rate found that individuals who developed earlier or faster also showed faster-advancing aging markers in midlife. Specific sample size, cohort design, and aging measurement methods are pending verification from the original paper. This is correlational research — it can't establish that faster development causes accelerated aging, and it doesn't support intervening in children's developmental trajectories.

[![Source image: Faster physical development in childhood linked to faster aging in midlife](https://www.news-medical.net/images/tags/TagImage-3347-458389964760995353448-620x480.jpg)](https://www.news-medical.net/news/20261216/Faster-physical-development-in-childhood-linked-to-faster-aging-in-midlife.aspx)

---

## **🧪 Frontier Research**

### A Diffusion Model Framework Unifies Single-Cell Perturbation Prediction and Molecular Toxicity Optimization

[This preprint](https://papers.cool/arxiv/2612.24153) proposes that any exponentially tilted diffusion model trained on a joint distribution is equivalent to solving an optimal transport problem with data-coupled regularization. Optimal transport is a mathematical tool for measuring the "transport distance" between two probability distributions, commonly used to model cell state transitions or molecular structure optimization. The authors applied this framework to three biological tasks: mapping toxic molecules to low-activity ones, predicting single-cell responses to drug perturbations, and transition path sampling in molecular dynamics — achieving near state-of-the-art performance across all three while avoiding the complex iterative training of traditional methods. These results are from a preprint, not yet peer-reviewed, and real drug development applications still need independent validation.

### Menopause Symptoms Affect Mental Health in Over 60% of Older Women 🌸

Per [News-Medical's report](https://www.news-medical.net/news/20261215/Menopause-symptoms-affect-mental-health-in-6025-of-older-women.aspx), a study of older women reported that over 60% of participants said menopause symptoms affected their mental health. Specific study design, sample size, and measurement methods are pending verification from the original paper. This is descriptive research and doesn't establish a causal relationship between symptom severity and mental health outcomes.

---

## **❓ Related Questions**

### Does elevated TMAO or GDCA mean my brain is aging? 🤔

Not necessarily. This study involved injecting these two metabolites into young male mice and observing gene expression changes two hours later — it's an animal experiment. The observation that TMAO and GDCA rise with age in human blood is a correlational finding; there's no evidence that elevated blood test values mean an individual's brain has already undergone corresponding gene expression changes or cognitive damage. Check out the [original Lifespan.io article](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/) for the study's specific experimental design and limitations.