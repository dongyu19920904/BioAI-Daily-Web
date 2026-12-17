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
After gut metabolites were injected into young mice, genes that regulate genetic information processing showed abnormalities in the brain.
A longevity family study spanning over 20 years found that four blood proteins are associated with surviving past age 90.
Both findings come from mouse experiments or observational studies and cannot demonstrate that changing these markers would affect human outcomes.
```

## **🔥 Today's Top 10 Highlights**

### 1. Gut Metabolite TMAO Disrupts RNA Splicing in the Brain

A Stanford University team published research in *Nature Microbiology* analyzing blood metabolites that change with age across three human aging cohorts. They screened 30 candidate molecules produced by gut microbes that rise with age, then injected them into young male mice to observe gene expression changes in the brain two hours later. TMAO (trimethylamine N-oxide, a small molecule produced when gut bacteria break down dietary components) had the most striking effect: it lowered the expression of eight mitochondrial genes involved in cellular energy production, and more critically, it suppressed genes that regulate RNA splicing — the processing step cells must complete when converting genetic information into proteins. Errors here affect overall brain function rather than any single pathway. Another bile acid metabolite, GDCA, made over 200 DNA regions harder to read and significantly reduced spontaneous activity in male mice, with no equivalent effect seen in females. [Lifespan.io's detailed write-up](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/) covers the full experimental design if you want to dig deeper. All results so far come from mice and human brain vascular cells cultured in vitro — we can't yet say these two metabolites produce the same effects in the human brain. 🧫

[![Source image: A Gut Microbial Metabolite Alters RNA Splicing in the Brain](https://lifespan.io/wp-content/uploads/2026/12/A-Gut-Microbial-Metabolite-Alters-RNA-Splicing-in-the-Brain-262x187.webp)](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/)

### 2. Four Blood Proteins Associated with Surviving Past 90

The Leiden Longevity Study ran for 22 years, testing 326 blood proteins in participants including long-lived siblings and their offspring. It identified four proteins simultaneously linked to longer survival, longer disease-free periods, and familial longevity: gelsolin, prothrombin, cartilage acidic protein 1, and haptoglobin. Gelsolin showed the strongest survival association in the oldest age groups. This is an observational study — protein levels correlate with longevity, but that doesn't mean boosting these proteins would extend lifespan. Causality still needs to be confirmed. [Longevity.Technology's coverage](https://longevity.technology/news/blood-protein-linked-to-survival-past-age-90/) has more research background. 🩸

[![Source image: Four blood proteins mark survival past 90](https://longevity.technology/wp-content/uploads/2026/12/blood-protein-linked-to-survival-past-age-90-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/blood-protein-linked-to-survival-past-age-90/)

### 3. Boosting Telomerase Activity Reduces Cartilage Degeneration in Mice

Telomeres are protective DNA segments at the ends of chromosomes that shorten with each cell division. Once they get short enough, they trigger cellular senescence — a process that accelerates cartilage cell damage in arthritis. Researchers engineered a mouse where the senescence signal normally activated by short telomeres was redirected to drive expression of telomerase (TERT, the protein responsible for lengthening telomeres). Forty-two days after collagenase-induced arthritis, the engineered mice showed significantly less cartilage degeneration than controls, with notably lower biochemical markers of cartilage damage and almost no elevation of senescence-associated secretory phenotype (SASP) in the affected joints. The team also delivered TERT mRNA via lipid nanoparticles into human cartilage cells cultured in vitro and observed similar anti-aging effects. One important caveat: telomere shortening is itself a mechanism that suppresses cancer, so this kind of therapy would require careful risk-benefit analysis in humans. It's still at the animal and cell experiment stage. See [Lifespan.io's coverage](https://lifespan.io/a-telomere-focused-approach-to-arthritis/) for the full story. 🦴

[![Source image: A Telomere-Focused Approach to Arthritis](https://lifespan.io/wp-content/uploads/2026/12/A-Telomere-Focused-Approach-to-Arthritis-262x187.webp)](https://lifespan.io/a-telomere-focused-approach-to-arthritis/)

### 4. DNMT3A Mutations in Hematopoietic Stem Cells Make Neutrophils More Pro-Inflammatory

With age, hematopoietic stem cells (the "source" cells that produce all blood and immune cells) accumulate random mutations, and descendant cells carrying the same mutation gradually dominate in the bone marrow — a phenomenon called clonal hematopoiesis (CHIP). Published in *Cell Stem Cell*, this research performed single-cell multi-omics analysis on hematopoietic stem cells carrying the DNMT3A-R882 mutation. The mutation reduced monocyte output but increased neutrophil numbers, and those neutrophils showed stronger pro-inflammatory gene expression and abnormal effector functions. Researchers validated these findings in humanized mice, suggesting that DNMT3A mutation-driven neutrophil abnormalities may be a specific pathway through which clonal hematopoiesis triggers age-related inflammatory diseases. This is still a cell and animal model study — the direct impact on human inflammatory disease risk needs prospective studies to confirm. See [fightaging.org's breakdown](https://www.fightaging.org/archives/2026/12/a-dnmt3a-mutation-in-clonal-hematopoiesis-drives-inflammatory-behavior-in-neurotrophils/) for more. 🔬

### 5. AI Screening of Clinical Trial Eligibility Criteria Can Identify Benefit and Risk Subgroups

This preprint broke down the enrollment criteria for an Alzheimer's drug trial (NCT00428389) into categories, then combined them with real-world medication data from the Mayo Clinic. An AI agent was used to identify which patients benefited from switching medications and which faced higher adverse event risk. No significant association between switching and adverse event risk was found in the overall population, but the AI-optimized "predicted benefit" subgroup showed reduced risk (hazard ratio 0.43), while the "predicted risk" subgroup showed elevated risk (hazard ratio 2.6). The hazard ratio here measures the rate at which adverse events occur — below 1 means lower risk. The researchers are clear that the optimized subgroup classifications are hypothesis-generating results that need independent prospective trials to validate; they can't directly guide current clinical decisions. [Check the paper index at papers.cool](https://papers.cool/arxiv/2612.23428). 🤖

### 6. Ballistocardiography Signals During Sleep Can Estimate Biological Age

Ballistocardiography (BCG) passively captures the tiny mechanical vibrations produced by heartbeats and breathing during sleep using a sensor placed under a mattress — no wearable device needed. BCG-FM 2 is an upgraded foundation model for these signals, using contrastive learning pre-training on multi-night data. In test users aged 18 to 70, just one or two nights of data matched the age estimation accuracy that the previous model needed six nights to achieve. Averaging across multiple nights reduced the error further to 2.97 years, comparable to the best-in-class results from wearable optical heart rate sensors. Biological age estimation reflects the body's overall state — a single result shouldn't be read as evidence of accelerated aging or improvement in personal health. The preprint is available at [papers.cool](https://papers.cool/arxiv/2612.23270). 😴

### 7. AI Vision-Language Models Still Fall Well Short of Humans on Pathology Slide Reading

Immunohistochemistry (IHC) is a standard pathology technique that uses staining to make specific proteins visible on tissue sections, allowing identification of cell types and states. IHCBench systematically evaluated 20 open-source vision-language models on 33,173 IHC-related questions across three levels: identifying stained cells, counting cells, and scoring by rules. All open-source models significantly outperformed the "color-only" baseline on at most three question groups, with a median accuracy of just 15.6%. Closed-source large models scored very high on pure text questions but topped out at 44% on visual questions requiring cell type identification, with PD-L1 cell counting scores below 4% (human reading is around 15.5%). This highlights that visual understanding at the cellular level — especially counting and localization — remains the main bottleneck. The dataset and code are publicly available on [GitHub](https://github.com/Wenchuan-Zhang/IHCBench), and the [paper preprint](https://papers.cool/arxiv/2612.23946) has the full evaluation design. 🧬

### 8. Alzheimer's Tau Antibody VY7523 Shows No Effect in Phase 1/2 Trial, Development Halted

Voyager Therapeutics announced it is discontinuing development of VY7523. Tau protein is one of the abnormal aggregates that builds up in Alzheimer's disease brains, and VY7523 was designed to reduce this accumulation. In the completed Phase 1/2 multiple ascending dose trial, the drug demonstrated target engagement but failed to reduce pathological tau protein accumulation. This is a negative result: target engagement doesn't equal effective clearance of pathological protein, let alone clinical benefit. Specific trial data is pending verification; per [Longevity.Technology's report](https://longevity.technology/news/voyager-halts-alzheimers-tau-antibody-after-phase-1-2-results/), this was published December 16, 2026. 💊

### 9. A New Mathematical Framework for Predicting Protein-Ligand Binding Affinity

In drug discovery, predicting how tightly a small molecule (ligand) binds to a protein is a key step in screening drug candidates. This preprint introduces a mathematical framework called "Persistent Local Path Laplacian" (PLPL), which extracts multi-scale directional features from the 3D structure of protein-ligand complexes and combines them with machine learning to predict binding affinity. On six standard benchmark datasets including PDBbind, PLPL's predictive performance matches or exceeds existing best-in-class methods. This is a purely computational study with no experimentally validated drug candidates yet — the [paper preprint](https://papers.cool/arxiv/2612.24693) has detailed metrics for each dataset. ⚗️

### 10. Faster Physical Development in Childhood Linked to Faster Aging in Midlife

According to [News-Medical's report](https://www.news-medical.net/news/20261216/Faster-physical-development-in-childhood-linked-to-faster-aging-in-midlife.aspx), a study examining the relationship between childhood physical development speed and midlife aging rate found that individuals who developed earlier or faster also showed faster progression on aging markers in midlife. Specific sample size, cohort design, and aging measurement methods are pending verification from the original paper. This is a correlational study — it can't establish that faster development caused accelerated aging, and it provides no basis for intervening in children's developmental trajectories. 👶

[![Source image: Faster physical development in childhood linked to faster aging in midlife](https://www.news-medical.net/images/tags/TagImage-3347-458389964760995353448-620x480.jpg)](https://www.news-medical.net/news/20261216/Faster-physical-development-in-childhood-linked-to-faster-aging-in-midlife.aspx)

---

## **🧪 Frontier Research**

### A Diffusion Model Framework Unifying Single-Cell Perturbation Prediction and Molecular Toxicity Optimization

[This preprint](https://papers.cool/arxiv/2612.24153) proposes that any exponentially tilted diffusion model trained on a joint distribution is equivalent to solving an optimal transport problem with data-coupled regularization. Optimal transport is a mathematical tool for measuring the "transport distance" between two probability distributions, commonly used to model cell state transitions or molecular structure optimization. The authors applied this framework to three biological tasks: mapping toxic molecules to low-activity ones, predicting single-cell responses to drug perturbations, and transition path sampling in molecular dynamics — achieving near-state-of-the-art performance on all three while avoiding the complex iterative training of traditional methods. These results are from a preprint and haven't been peer-reviewed; real-world drug development applications still need independent validation. 🔭

### Menopause Symptoms Affect Mental Health in Over 60% of Older Women

According to [News-Medical's report](https://www.news-medical.net/news/20261215/Menopause-symptoms-affect-mental-health-in-6025-of-older-women.aspx), a study of older women found that over 60% of participants reported that menopause symptoms affected their mental health. Specific study design, sample size, and measurement methods are pending verification from the original paper. This is a descriptive study and cannot establish a causal relationship between symptom severity and mental health outcomes. 💙

---

## **❓ Related Questions**

### Does elevated TMAO or GDCA mean my brain is aging?

Not necessarily. This study injected these two metabolites into young male mice and observed gene expression changes two hours later — it's an animal experiment. The observation that TMAO and GDCA rise with age in human blood is a correlational finding; there's no evidence that elevated blood test values mean an individual's brain has already undergone the corresponding gene expression changes or cognitive damage. You can check the specific experimental design and limitations in [Lifespan.io's original article](https://lifespan.io/a-gut-microbial-metabolite-alters-rna-splicing-in-the-brain/). 🧠