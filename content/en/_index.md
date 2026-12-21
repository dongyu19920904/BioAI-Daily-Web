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
Signal-tuned engineered immune cells can persist in mouse brains after a single injection and clear Alzheimer's plaques.
A large cohort study found that men carrying specific mutations in immune stem cells face higher all-cause mortality risk, which climbs further when Y chromosome loss is also present.
Both findings come from mouse experiments or correlational analyses — human causal relationships remain unconfirmed.
```

## **🔥 Today's Top 7 Highlights**

### 1. A Single Injection of Engineered T Cells Can Persist in Mouse Brains and Clear Alzheimer's Plaques

CAR-T cells tuned for optimal signal strength — engineered immune T cells designed to seek out specific targets like guided missiles — are at the center of a new study. The variant named 4X3, after a single systemic injection, can stably establish over 200,000 cells in healthy mouse brains without disrupting the blood-brain barrier. In Alzheimer's mouse models, amyloid-targeting 4X3 cells homed in on plaques, promoted their clearance, and improved performance on cognitive tests. The key finding is that whether these cells can enter and persist in the brain depends on the T cells' own "stem memory" state, not just their ability to recognize the target — conventional CAR-T cells using the same recognition molecule but without signal tuning failed repeatedly. This research is currently mouse-only; whether it translates to humans and its long-term safety profile remain to be seen. [The Fight Aging! writeup](https://www.fightaging.org/archives/2026/12/chimeric-antigen-receptor-t-cells-for-the-brain/) also discusses the potential of using gene therapy instead of cell therapy to bring costs down. 🧬

### 2. Clonal Hematopoiesis (CHIP) Correlates with Higher Mortality Risk, and Y Chromosome Loss Stacks on Top

Data from over 200,000 male UK Biobank participants with a median follow-up of 15.3 years show that men carrying CHIP — a condition where immune stem cells develop specific somatic mutations without progressing to blood malignancy — face roughly 34% higher all-cause mortality risk compared to controls (hazard ratio 1.34). Men with both CHIP and somatic loss of the Y chromosome had a hazard ratio of 1.39, with similar patterns seen across cardiovascular, cancer, and respiratory deaths. The subgroup carrying SRSF2 mutations alongside Y chromosome loss showed the highest risk estimates, though the sample size is too small to draw firm conclusions without independent validation. This is a correlational study and doesn't establish causation, nor does it reflect individual risk for any given CHIP carrier. Full methodology is in the [Fight Aging! report](https://www.fightaging.org/archives/2026/12/clonal-hematopoiesis-of-indeterminate-potential-correlates-with-increased-mortality-risk/). 🧫

### 3. Herpesviruses Prime Brain Immune Cells into a State That Causes Excess Synaptic Pruning

Murine cytomegalovirus, a member of the herpesvirus family, once latent in mouse brains, persistently "pre-activates" microglia — the brain's resident immune cells that normally both defend against pathogens and maintain neural synapses. The study found that pre-activated microglia do control viral reactivation more effectively, but at a cost: they over-prune dendritic spines (the connection points between neurons) in the hippocampus, and infected mice score worse on spatial memory tests. Synaptic pruning and virus control appear to run through separate signaling pathways, which suggests potential intervention points. This mechanism has only been confirmed in mouse models, and the actual scale of herpesvirus effects on human brains needs more research to pin down. The [original report](https://www.fightaging.org/archives/2026/12/herpesviruses-provoke-microglial-activation-to-impair-maintenance-of-synaptic-connections/) has the full mechanistic breakdown. 🦠

### 4. A Retinal Photo-Based Aging Clock Links to Cardiometabolic Disease and Dementia Risk

A research team fine-tuned a foundation vision model (RETFound) on fundus photos from 71,343 UK Biobank participants, achieving a mean age prediction error of about 2.85 years. The model's "retinal age gap" — how much older or younger the predicted age is versus actual age — correlates with cardiometabolic markers, inflammation, cognitive function, all-cause mortality, dementia, and cardiovascular disease. Sex-specific analysis found the age gap associates more strongly with metabolic syndrome in men, while women show a broad rise in retinal age gap after menopause and their association pattern converges toward men's. These clocks can surface age-related systemic changes, but a retinal age gap is a statistical estimate — a single value can't directly tell you whether your health is impaired or predict disease at the individual level. The [full report](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) includes genome-wide association analysis details. 👁️

### 5. Pericyte Cell Therapy Repairs Blood-Brain Barrier Leakage in Mice

Pericytes, the cells that wrap around brain capillaries to keep the blood-brain barrier sealed and help clear Alzheimer's-related amyloid and tau, decline in number with age and neurodegeneration. Researchers differentiated human induced pluripotent stem cells into brain pericytes (iPSC-PCs), and proteomic analysis showed these share 96% of total proteins with primary human brain pericytes. In mice with pericytes artificially removed, injected iPSC-PCs homed to brain capillaries, repaired barrier leakage, and reduced neuronal death. Clearance of amyloid plaques and tau was also observed in Alzheimer's mouse brain slices. The model used is one of artificial pericyte depletion rather than natural disease progression, so whether these results hold in a real-disease context needs further testing. The [original report](https://www.fightaging.org/archives/2026/12/pericyte-cell-therapy-repairs-the-blood-brain-barrier-in-a-mouse-model-of-pericyte-deficiency/) includes proteomic data. 🩺

### 6. Sleep Apnea Correlates with Proteomic Signatures of Accelerated Aging

A cross-sectional study of 951 middle-aged community members used home sleep monitoring to assess nighttime blood oxygen levels and measured over 6,000 plasma proteins to train 11 organ-specific aging clocks. Chronic hypoxia — lower mean oxygen saturation and longer time spent with low blood oxygen — correlates with proteomic signatures of accelerated aging in the pancreas, kidneys, and brain. Intermittent hypoxia specific to sleep apnea shows an independent association with accelerated immune system aging. Notably, blood-oxygen-related proteomic changes appear before blood oxygen drops to the clinical diagnostic threshold for hypoxia (SpO₂ below 90%). This is a correlational study, so causation isn't established, and proteomics-based aging clocks remain research tools — not tools for personal health judgment. The [report](https://www.fightaging.org/archives/2026/12/sleep-apnea-causes-proteomic-shifts-associated-with-accelerated-aging/) includes association data broken down by organ clock. 😴

### 7. Serum from Calorie-Restricted Donors Lowers Mitochondrial Oxygen Consumption in Young Cells, But Not Old Ones

Researchers used serum from 177 middle-aged participants in the CALERIE human caloric restriction study (roughly 12% total calorie reduction), collected at 12 and 24 months into the intervention, to treat fibroblasts (skin cells) in vitro. Cells from young donors showed significantly lower basal and maximal mitochondrial oxygen consumption after 24 months of calorie restriction serum treatment compared to control serum. Cells from older donors showed no such response. The researchers interpret this oxygen consumption drop as adaptive metabolic efficiency rather than mitochondrial damage, since energy conversion efficiency remained stable. The study is small and in vitro, and the specific serum factors responsible — along with their long-term in-human relevance — remain to be identified. [Method details are in the original report](https://www.fightaging.org/archives/2026/12/factors-from-calorie-restricted-blood-reduce-mitochondrial-respiration/). ⚡

---

## **🧪 Frontier Research**

### A Common DNMT3A Mutation in CHIP Makes Neutrophils More Pro-Inflammatory

Researchers performed single-cell multi-omics on human hematopoietic stem cells carrying the DNMT3A-R882 mutation — one of the most common driver mutations in CHIP — and found that this mutation accelerates the aging structure of the hematopoietic system while pushing stem cells to produce more and more mature neutrophils (frontline immune cells). These neutrophils go on to acquire pro-inflammatory and immunomodulatory characteristics upon maturation. Results were validated in humanized mice, providing concrete cellular mechanistic evidence for how CHIP raises disease risk through chronic inflammation. The subjects were ex vivo stem cells and animal models; whether this represents the full in vivo CHIP process still needs human studies to confirm. The [report](https://www.fightaging.org/archives/2026/12/a-dnmt3a-mutation-in-clonal-hematopoiesis-drives-inflammatory-behavior-in-neurotrophils/) includes multi-omics data notes. 🔬

### The Molecular Mechanism Behind Jellyfish Reverse Development May Offer Clues for Mammalian Epigenetic Reprogramming

*Turritopsis dohrnii* (the "immortal jellyfish") can reverse from its adult medusa stage back to the polyp stage under stress or aging conditions, making it one of the very few animals known to undergo complete reverse development at the individual level. The research team built a lab model and used single-nucleus transcriptomics to find that somatic cells undergo a process the researchers call "reverse whole-body metamorphosis" involving transdifferentiation, with chromatin remodeling driving genome-wide reprogramming. Chemogenetic experiments further showed that inhibiting the RAS/PI3K-AKT signaling pathway — which is also involved in aging regulation in mammals — can directly trigger reverse development. The research is at the basic exploration stage, and there's no direct evidence yet that jellyfish reverse development mechanisms could point to actionable aging interventions in mammals. The [report](https://www.fightaging.org/archives/2026/12/can-the-reverse-development-of-jellyfish-shed-any-light-on-rejuvenation/) includes epigenomic analysis details. 🪼

---

## **⌘ Top Open Source Projects**

### HigginsChenLab/methylCIPHERv2: Batch Calculation of DNA Methylation Epigenetic Clock Ages

[methylCIPHERv2](https://github.com/HigginsChenLab/methylCIPHERv2) is a rewrite of methylCIPHER that takes CpG site DNA methylation data as input and batch-computes age scores across multiple epigenetic clocks — algorithms that estimate biological age from DNA methylation patterns. It's a good fit for researchers with methylation array data who want to quickly compare multiple clock outputs on the same cohort. The repo is focused on the rewrite and scoring functionality; check the [repository page](https://github.com/HigginsChenLab/methylCIPHERv2) for the license and the specific clocks supported.

### IBAR-ROGEN/Aging: Methylation Clock and Longevity Variant Annotation Pipeline for Human Genomic Data

[IBAR-ROGEN/Aging](https://github.com/IBAR-ROGEN/Aging) is the ROGEN project's aging analysis codebase. It includes methylation aging clock computation pipelines, annotation of longevity-associated genetic variants, and tools for comparing allele frequencies across populations — useful for analysts working on human genomic aging research. The repo currently has 1 star. Check the [repository page](https://github.com/IBAR-ROGEN/Aging) for the license and data format requirements before deciding whether it fits your data.

---

## **❓ Related Questions**

### Does a Retinal Age Gap Mean My Brain or Heart Has "Already Aged"?

Not quite. The retinal age gap is a statistical estimate from a model trained on population-level averages. It correlates with various disease risks at the group level, but a single value can't tell you whether any individual's organs have accelerated aging or that their health is already compromised. As [this study](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) points out, a core challenge with aging clocks is that it's hard to confirm whether a change in a clock's reading actually reflects a real intervention effect on long-term health outcomes, or just noise in the metric itself. 🤔