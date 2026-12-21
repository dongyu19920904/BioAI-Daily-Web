---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/20
breadcrumbs: false
next: /en/2026-12/2026-12-20
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
Engineered immune cells, signal-tuned before injection, can persist long-term in mouse brains after a single dose and clear Alzheimer's plaques.
A large cohort study found that men carrying specific mutations in immune stem cells face higher all-cause mortality risk, which climbs further when Y chromosome loss is also present.
Both findings come from mouse experiments or correlational analyses — neither confirms causation in humans.
```

## **🔥 Today's Top 7 Highlights**

### 1. A Single Injection of Engineered T Cells Can Persist in Mouse Brains and Clear Alzheimer's Plaques

Researchers engineered a signal-tuned CAR-T cell (basically a modified immune T cell reprogrammed to hunt a specific target like a guided missile) called 4X3. After a single systemic injection, over 200,000 of these cells stably took up residence in healthy mouse brains without breaking down the blood-brain barrier. 🧠 In Alzheimer's mouse models, amyloid-targeting 4X3 cells homed in on plaques, helped clear them, and improved cognitive test performance. The key insight? Whether the cells could get into and stay in the brain depended on their internal "stem-like memory" state, not just their ability to recognize the target — conventional CAR-T cells using the same targeting molecule but without the signal tuning failed repeatedly. This work is mouse-only for now, and whether it translates to humans or holds up long-term safety-wise remains to be seen. [The Fight Aging! writeup](https://www.fightaging.org/archives/2026/12/chimeric-antigen-receptor-t-cells-for-the-brain/) also covers the possibility of using gene therapy instead of cell therapy to bring costs down.

### 2. CHIP (Clonal Hematopoiesis) Ties to Higher Mortality Risk, and Y Chromosome Loss Stacks on Top

CHIP — where immune stem cells develop specific somatic mutations without progressing to blood cancer — was associated with roughly 34% higher all-cause mortality risk (hazard ratio 1.34) compared to controls, based on UK Biobank data from over 200,000 male participants with a median follow-up of 15.3 years. 📊 Men who also had somatic Y chromosome loss saw the hazard ratio climb to 1.39, with similar patterns across cardiovascular, cancer, and respiratory deaths. The subgroup carrying SRSF2 mutations alongside Y chromosome loss showed the highest risk estimates, though the sample size there is too small to draw firm conclusions without independent replication. This is correlational — it doesn't prove causation and doesn't speak to any individual CHIP carrier's personal risk. Full methodology is in the [Fight Aging! report](https://www.fightaging.org/archives/2026/12/clonal-hematopoiesis-of-indeterminate-potential-correlates-with-increased-mortality-risk/).

### 3. Herpesviruses Prime Brain Immune Cells Into Overdrive, Causing Excess Synaptic Pruning

Mouse cytomegalovirus (a member of the herpesvirus family) latently infecting mouse brains continuously "pre-activates" microglia — the brain's resident immune cells that normally both defend against pathogens and prune and maintain synaptic connections. 🦠 Pre-activated microglia were better at keeping viral reactivation in check, but they also over-pruned dendritic spines (the connection points between neurons) in the hippocampus, which showed up as worse spatial memory test performance in infected mice. The good news: synaptic pruning and viral control are driven by distinct signaling pathways, which opens up potential intervention points. This mechanism has only been confirmed in mouse models, and how much herpesviruses actually affect the human brain still needs more research to quantify. The [original report](https://www.fightaging.org/archives/2026/12/herpesviruses-provoke-microglial-activation-to-impair-maintenance-of-synaptic-connections/) has a full mechanistic breakdown.

### 4. A Retinal Photo-Based Aging Clock Links to Cardiometabolic Disease and Dementia Risk

The research team fine-tuned a foundation vision model (RETFound) on fundus photos from 71,343 UK Biobank participants, achieving a mean age prediction error of about 2.85 years. 👁️ The resulting "retinal age gap" — how many years older or younger the model thinks you are versus your actual age — correlated with cardiometabolic markers, inflammation, cognitive function, all-cause mortality, dementia, and cardiovascular disease. Sex-based analysis found that men's age gap correlated more strongly with metabolic syndrome, while women showed a broad post-menopausal uptick in retinal age gap with association patterns converging toward those of men. These clocks can surface age-related systemic changes, but a retinal age gap is a statistical estimate — a single reading can't directly assess an individual's health or predict disease. The [full report](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) includes genome-wide association analysis details.

### 5. Pericyte Cell Therapy Repairs Blood-Brain Barrier Leakage in Mice

Pericytes wrap around brain capillaries, keep the blood-brain barrier sealed, and help clear Alzheimer's-related amyloid and tau proteins. Their numbers drop with age and neurodegeneration. 🔬 Researchers differentiated human induced pluripotent stem cells into brain pericytes (iPSC-PCs), and proteomics showed these cells share 96% of total proteins with primary human brain pericytes. In mice engineered to lack pericytes, injected iPSC-PCs homed to brain capillaries, repaired barrier leakage, and reduced neuronal death. Amyloid plaque and tau clearance were also observed in Alzheimer's mouse brain slices. The catch: the model used artificial pericyte depletion rather than natural disease progression, so whether these results hold in real disease conditions still needs to be tested. The [original report](https://www.fightaging.org/archives/2026/12/pericyte-cell-therapy-repairs-the-blood-brain-barrier-in-a-mouse-model-of-pericyte-deficiency/) includes the proteomics data.

### 6. Sleep Apnea Ties to Accelerated Aging Signatures in the Blood Proteome

This cross-sectional study of 951 community-dwelling middle-aged adults used at-home sleep monitoring to assess nighttime blood oxygen levels, then measured over 6,000 plasma proteins to train 11 organ-specific aging clocks. 😴 Chronic hypoxia — lower mean oxygen saturation and more time spent with low oxygen — correlated with accelerated aging protein signatures in the pancreas, kidneys, and brain. Intermittent hypoxia specific to sleep apnea had an independent association with accelerated immune system aging. Notably, the protein-level changes tied to oxygen levels showed up before blood oxygen dropped below the clinical hypoxia threshold (SpO₂ under 90%). This is correlational research, and proteomic aging clocks are still research tools, not personal health diagnostic instruments. The [report](https://www.fightaging.org/archives/2026/12/sleep-apnea-causes-proteomic-shifts-associated-with-accelerated-aging/) breaks down the specific associations for each organ clock.

### 7. Calorie-Restricted Blood Serum Lowers Mitochondrial Oxygen Consumption in Young Cells, but Not Old Ones

Researchers used serum from 177 middle-aged participants in the CALERIE human caloric restriction study (roughly 12% total calorie reduction) to treat fibroblasts (skin cells) in vitro at the 12- and 24-month intervention marks. ⚗️ Cells from younger donors treated with 24-month calorie-restricted serum showed significantly lower baseline and maximal mitochondrial oxygen consumption compared to controls. Cells from older donors didn't respond to the effect at all. The researchers interpret the oxygen consumption drop as adaptive metabolic efficiency rather than mitochondrial damage, since the cells' energy conversion efficiency stayed stable. The sample size is small, this is an in-vitro study, the specific serum factors involved are unknown, and the long-term human relevance is still up in the air. [Methodology details are in the original report](https://www.fightaging.org/archives/2026/12/factors-from-calorie-restricted-blood-reduce-mitochondrial-respiration/).

---

## **🧪 Frontier Research**

### A Common DNMT3A Mutation in CHIP Makes Neutrophils More Pro-Inflammatory

The research team ran single-cell multi-omics on human hematopoietic stem cells carrying the DNMT3A-R882 mutation (one of the most common driver mutations in CHIP) and found that this mutation simultaneously accelerates the aging structure of the blood-forming system and pushes stem cells to produce more — and more mature — neutrophils (front-line immune cells). These neutrophils then pick up pro-inflammatory and immune-modulatory characteristics as they mature. 🔬 The findings were validated in humanized mice, giving a concrete cellular mechanism for how CHIP could raise disease risk through chronic inflammation. The subjects here are ex-vivo stem cells and animal models, so whether this fully represents the in-vivo CHIP process still needs human studies to confirm. The [report](https://www.fightaging.org/archives/2026/12/a-dnmt3a-mutation-in-clonal-hematopoiesis-drives-inflammatory-behavior-in-neurotrophils/) includes the multi-omics data breakdown.

### The Molecular Mechanism Behind Jellyfish Reverse Development Might Offer Clues for Mammalian Epigenetic Reprogramming

*Turritopsis dohrnii* (the "immortal jellyfish") can reverse from its adult medusa stage back to the polyp stage under stress or "aging" conditions, making it one of the very few animals known to achieve complete reverse development at the individual level. 🪼 The research team built a lab model and used single-nucleus transcriptomics to find that somatic cells undergo what the researchers call "reverse holometaboly" — a transdifferentiation process driven by chromatin remodeling and genome-wide reprogramming. Chemo-genetic experiments further showed that inhibiting the RAS/PI3K-AKT signaling pathway directly triggers reverse development, and this pathway is also involved in aging regulation in mammals. The research is at the basic exploration stage, and there's no direct evidence yet that jellyfish reverse development mechanisms can offer practical directions for mammalian aging intervention. The [report](https://www.fightaging.org/archives/2026/12/can-the-reverse-development-of-jellyfish-shed-any-light-on-rejuvenation/) includes epigenomic analysis details.

---

## **⌘ Top Open Source Projects**

### HigginsChenLab/methylCIPHERv2: Batch Computation of DNA Methylation Epigenetic Clock Ages

[methylCIPHERv2](https://github.com/HigginsChenLab/methylCIPHERv2) is a rewrite of methylCIPHER. Feed it CpG site DNA methylation data and it batch-computes age scores across multiple epigenetic clocks (algorithms that estimate biological age from DNA methylation patterns). It's a solid pick for researchers with methylation array data who want to quickly compare outputs from multiple clocks on the same cohort. The repo is focused on rewriting and scoring; check the [repository page](https://github.com/HigginsChenLab/methylCIPHERv2) for the license and the specific list of supported clocks.

### IBAR-ROGEN/Aging: Methylation Clock and Longevity Variant Annotation Pipeline for Human Genomic Data

[IBAR-ROGEN/Aging](https://github.com/IBAR-ROGEN/Aging) is the aging analysis codebase from the ROGEN project. It includes methylation aging clock computation pipelines, annotation of longevity-associated genetic variants, and tools for comparing allele frequencies across populations — useful for researchers working on human genomic aging studies. The repo currently has 1 star, so check the [repository page](https://github.com/IBAR-ROGEN/Aging) for the license and data format requirements before deciding whether it fits your data.

---

## **❓ Related Questions**

### Does a Retinal Age Gap Mean My Brain or Heart Is "Already Aging Faster"?

Not really. 🤔 A retinal age gap is a statistical estimate from a model trained on population-level averages. It correlates with various disease risks at the group level, but a single reading can't tell you whether your organs are specifically aging faster or whether your health is compromised. As [this study](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) points out, a core challenge with aging clocks is that it's hard to confirm whether a change in the clock reading actually reflects a real intervention effect on long-term health outcomes, or just noise in the metric itself.