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
# Today's Digest

- A single injection of engineered, signal-tuned immune cells persists long-term in mouse brains and clears Alzheimer’s plaques.  
- Large cohort analysis shows men with specific mutations in hematopoietic stem cells (CHIP) face higher all-cause mortality, especially when accompanied by Y chromosome loss.  
- Both findings stem from mouse studies or correlation analyses — human causal links remain unconfirmed 🧪.

---

# 🔥 Top 7 Highlights Today

## 1. Single injection of engineered T cells persists in mouse brains and clears Alzheimer’s plaques

Researchers engineered a signal-strength–tuned CAR-T cell — dubbed **4X3** — that, after a single systemic injection, stably persists in healthy mouse brains at over 200,000 cells *without* disrupting the blood–brain barrier. In Alzheimer’s model mice, 4X3 cells targeting amyloid-beta localized to plaques and promoted their clearance, concurrently improving cognitive test performance. Crucially, brain entry and long-term persistence depend on the T cells’ *stem-like memory* state, not merely target recognition — repeated attempts with conventional CAR-T cells using the same targeting molecule but without signal tuning failed consistently. While currently limited to mice, human applicability and long-term safety require further validation. [Fight Aging!](https://www.fightaging.org/archives/2026/12/chimeric-antigen-receptor-t-cells-for-the-brain/) also explores gene therapy as a lower-cost alternative to cell-based approaches.

## 2. Hematopoietic stem cell mutations (CHIP) correlate with higher mortality — Y chromosome loss adds risk on top

In a prospective cohort of over 200,000 UK Biobank males followed for a median of 15.3 years, those carrying CHIP (somatic mutations in blood stem cells without overt hematologic malignancy) showed a 34% higher all-cause mortality risk (HR = 1.34) vs. controls. When Y chromosome loss co-occurred, the hazard ratio rose to 1.39, with similar trends across cardiovascular, cancer, and respiratory mortality. The highest estimated risk was seen in the small subset carrying *SRSF2* mutations *plus* Y loss — though sample size limits confidence. As an observational study, this links CHIP to outcomes but doesn’t prove causation, nor does it imply uniform risk across all carriers. See the [Fight Aging! report](https://www.fightaging.org/archives/2026/12/clonal-hematopoiesis-of-indeterminate-potential-correlates-with-increased-mortality-risk/) for full methodological details.

## 3. Herpesvirus reactivation primes brain immune cells to over-prune synaptic connections

Latent murine cytomegalovirus (a herpesvirus) persistently *pre-activates* microglia — the brain’s resident immune cells, which normally both fight pathogens and prune/maintain synapses. Pre-activated microglia better suppress viral reactivation but simultaneously over-clear dendritic spines (neuronal connection sites) in the hippocampus, impairing spatial memory. Importantly, synaptic pruning and viral control are driven by distinct signaling pathways, suggesting separable intervention points. While validated in mice, the real-world impact of herpesviruses on human brain health remains unclear. See the [original report](https://www.fightaging.org/archives/2026/12/herpesviruses-provoke-microglial-activation-to-impair-maintenance-of-synaptic-connections/) for a full mechanistic breakdown.

## 4. Retinal-image–trained aging clock links to cardiac, metabolic, and cognitive risk

Team tuned a base vision model (RETFound) on 71,343 UK Biobank fundus images, achieving ~2.85-year平均 error in predicted age. The “retinal age gap” — predicted minus chronological age — correlated with cardiac metabolic markers, inflammation, cognition, all-cause mortality, dementia, and cardiovascular disease. Gender stratification revealed stronger age-gap ↔ metabolic syndrome links in males, while postmenopausal females showed age-gap increases and converged toward male-like associations. Though such clocks capture system-wide aging patterns, the age gap is a statistical estimate — a single value cannot diagnose personal health or predict individual disease risk. The [full report](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) includes genome-wide association details.

## 5. Pericyte cell therapy repairs blood–brain barrier leaks in a mouse model

Pericytes wrap brain capillaries, maintaining barrier integrity and clearing Alzheimer’s-associated amyloid-beta and tau proteins. Their numbers decline with aging and neurodegeneration. Researchers differentiated human iPSCs into brain-like pericytes (iPSC-PCs), which shared 96% of total proteins with primary human brain pericytes. In pericyte-depleted mice, injected iPSC-PCs homed to capillaries, repaired barrier leaks, and reduced neuronal death; in Alzheimer’s model brain slices, they also cleared amyloid plaques and tau tangles. Since the study used an artificial pericyte-loss model rather than a natural disease context, efficacy in true disease scenarios remains unconfirmed. For full proteomic data, see the [original report](https://www.fightaging.org/archives/2026/12/pericyte-cell-therapy-repairs-the-blood-brain-barrier-in-a-mouse-model-of-pericyte-deficiency/).

## 6. Sleep apnea links to accelerated proteomic aging signatures

In 951 community-dwelling middle-aged adults, home sleep monitoring and plasma proteomics (6,000+ proteins) revealed that chronic hypoxia (reduced mean SpO₂ and prolonged low-oxygen periods) associate with accelerated aging signatures in the pancreas, kidneys, and brain. *Intermittent* hypoxia — characteristic of sleep apnea — independently correlated with immune-system acceleration. Notably, proteomic shifts emerged *before* SpO₂ dipped below the clinical hypoxia threshold (90%). As a cross-sectional study, this cannot establish causation, and proteomic aging clocks remain research tools — not clinical diagnostics. For organ-specific associations, check the [report](https://www.fightaging.org/archives/2026/12/sleep-apnea-causes-proteomic-shifts-associated-with-accelerated-aging/).

## 7. Serum from calorie-restricted humans lowers mitochondrial respiration in young — not old — cells

Serum from 177 middle-aged participants in the CALERIE trial (≈12% calorie reduction) was applied to cultured fibroblasts at 12 and 24 months. After 24 months, cells from *young* donors showed significantly reduced basal and maximal mitochondrial oxygen consumption vs. control serum; *older* donor cells showed no response. Researchers interpret this drop as an adaptive metabolic节能 response — not damage — because energy conversion efficiency remained stable. Limitations include small sample size and in vitro conditions: the specific factor(s) involved and their long-term relevance in humans remain unknown. The [full methods](https://www.fightaging.org/archives/2026/12/factors-from-calorie-restricted-blood-reduce-mitochondrial-respiration/) are here.

---

# 🧪前沿 Research

## DNMT3A CHIP mutations prime neutrophils toward pro-inflammatory behavior

Single-cell multi-omics of human hematopoietic stem cells carrying *DNMT3A-R882* (a common CHIP driver mutation) revealed accelerated myeloid aging and increased production of mature, pro-inflammatory neutrophils — frontline immune cells with altered immunomodulatory capacity. This phenotype was validated in humanized mice, providing a concrete cellular mechanism linking CHIP to elevated disease risk via chronic inflammation. Still, the study used isolated stem cells and animal models; how well it mirrors intact human CHIP progression requires further validation. For multi-omics details, see the [report](https://www.fightaging.org/archives/2026/12/a-dnmt3a-mutation-in-clonal-hematopoiesis-drives-inflammatory-behavior-in-neurotrophils/).

## Jellyfish reverse development: epigenetic clues for mammalian reprogramming?

The immortal jellyfish (*Turritopsis dohrnii*) can revert its adult medusa stage back to polyp under stress — one of the few known animals capable of full reverse development. Using single-nucleus RNA-seq, researchers identified a process they term **reverse holistic metamorphosis**, where somatic cells transdifferentiate in a chromatin-remodeling–driven genome-wide reprogramming wave. Pharmacologic inhibition of RAS/PI3K-AKT signaling directly triggered reversal, and this pathway is evolutionarily conserved in mammalian aging regulation. Still purely exploratory, the work offers intriguing leads — but whether jellyfish biology can translate into mammalian rejuvenation strategies remains speculative. For epigenomic analysis, see the [report](https://www.fightaging.org/archives/2026/12/can-the-reverse-development-of-jellyfish-shed-any-light-on-rejuvenation/).

---

# ⌘ Open Source Highlights

## HigginsChenLab/methylCIPHERv2: Batch-calculate DNA methylation epigenetic clocks

[methylCIPHERv2](https://github.com/HigginsChenLab/methylCIPHERv2) rewrites its predecessor to accept CpG methylation data and compute multiple epigenetic clock ages (biological age estimators based on methylation patterns) in bulk. Ideal for researchers with array data who want quick comparison across clocks. The README emphasizes rewrite and scoring; full clock support and license info are on the [repo page](https://github.com/HigginsChenLab/methylCIPHERv2).

## IBAR-ROGEN/Aging: Methylation clocks, longevity variants, and population allele comparisons

[IBAR-ROGEN/Aging](https://github.com/IBAR-ROGEN/Aging) houses aging analysis code from the ROGEN project, including methylation-clock computation, longevity variant annotation, and cross-population allele frequency tools — useful for genome-scale aging researchers. The repo currently has 1 star; confirm licensing and data format compatibility on the [repo page](https://github.com/IBAR-ROGEN/Aging) before adopting.

---

# ❓ Related Questions

## Does a positive retinal age gap mean my brain or heart is “already aging”?

No — not at the individual level. The age gap is a group-level statistical estimate derived from population averages. While it associates with disease risk in cohorts, it cannot diagnose organ-specific aging or health impairment in a single person. As [the study](https://www.fightaging.org/archives/2026/12/another-aging-clock-based-on-retinal-images/) notes, one major challenge for aging clocks is determining whether changes in clock values truly reflect durable health improvements — or merely short-term metric fluctuation.