---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/23
breadcrumbs: false
next: /en/2026-12/2026-12-23
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
An oral anti-inflammatory drug hit its Phase 2 endpoints, but the planned large cardiac study has been paused — next indication TBD.
Women show less cognitive impact from early Alzheimer's brain changes, which may push back the timing of their diagnosis.
The anti-inflammatory trial only proved the drug can lower inflammation markers, not that doing so produces real health benefits.
```

## **🔥 Top 8 Today**

### 1. BGE-102 Hits Phase 2 Targets, But the Cardiac Trial Is on Ice

BioAge Labs' oral anti-inflammatory BGE-102 hit its primary endpoint across all three dose groups in Phase 2 — it lowers hsCRP, a blood marker of chronic inflammation that tends to creep up with age. According to [Longevity.Technology](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/), the trial was originally meant to lay the groundwork for a large cardiac health study, but that trial is now paused. Inflammation is easy to measure; proving that suppressing it actually makes people healthier is the hard part, and BGE-102's next indication is still up in the air.

[![Source image: BioAge's pill quells inflammation – now it has to pick its battles](https://longevity.technology/wp-content/uploads/2026/12/bioage-pill-quells-inflammation-pick-its-battles-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/)

### 2. APOE2's Alzheimer's Protection Has a New Clue Behind It

APOE is the most closely linked genetic factor to Alzheimer's disease: people carrying two copies of the risk variant APOE4 have the highest odds of developing it, while those with two copies of APOE2 have an 87% lower risk than the common APOE3 combination and 99.6% lower than APOE4 carriers. A Buck Institute team found that APOE2's protective effect may come down to a factor that regulates protein synthesis and suppresses the hyperactivity seen in APOE4-associated neurons. Per [Longevity.Technology](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/), this points toward potential interventions for APOE4 carriers, though the work is still at the basic research stage and hasn't moved into human trials yet.

[![Source image: What a longevity gene gains in translation](https://longevity.technology/wp-content/uploads/2026/12/what-a-longevity-gene-gains-in-translation-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/)

### 3. Countersign, an AI Pathology Audit Framework, Makes Negative Results More Trustworthy 🔬

In AI-assisted pathology, spotting lesions is the easy part — the hard part is verifying a "nothing found" result, since there's no way to know how much tissue the AI actually looked at. The SlideTwin + Countersign framework in this [preprint](https://papers.cool/arxiv/2612.37636) tackles this by logging every field-of-view the AI scans. Without constraints, AI correct-negative answers covered only 1.6% of tissue on average; on the CAMELYON17 breast cancer metastasis detection benchmark, balanced accuracy across 12 AI systems jumped from 49.3% to 63.7%. The paper also found that LLM judges are easily fooled by unsupported claims of "complete screening." These results are from standard datasets and haven't been validated in clinical deployment. 🏥

### 4. MCRN-Agent, a Multi-Agent AI Framework, Maps Cell Communication Networks 🧬

Cells talk to each other through ligands and receptors — think of them as signal-sending "keys" and signal-receiving "locks." When these signaling pathways go wrong, they're closely tied to cancer and neurodegenerative disease, but picking out which links actually matter from massive single-cell datasets is slow, tedious work. MCRN-agent, introduced in this [preprint](https://papers.cool/arxiv/2612.35868), lets researchers query cell regulatory networks in plain language. It cross-validates results across 12 databases and multiple statistical methods, and found multi-evidence-supported signaling interactions in breast cancer and Alzheimer's data. This is a computational tool — the interactions it flags still need experimental validation.

### 5. ContextOnce Cuts Genomic Analysis Time by More Than 15x ⚡

Predicting how genetic variants affect function often means running AI models on thousands of human haplotypes (the gene sequence versions each person inherits from each parent) for a single locus, but most haplotypes differ at only a handful of positions — making most of that computation redundant. ContextOnce, described in this [preprint](https://papers.cool/arxiv/2612.37554), avoids that redundancy by tagging each sequence segment with a "context fingerprint." On 6,404 haplotypes from the 1000 Genomes Project, it ran 15.6x faster than existing methods and processed 1.09 billion windows across a full chromosome in 6.4 minutes on two GPUs. This is an efficiency improvement for running AI genomic models, not a source of new biological discoveries on its own.

### 6. Women Are More Resilient to Early Alzheimer's Brain Changes — and That Could Delay Their Diagnosis 🧠

Women are roughly twice as likely as men to develop Alzheimer's disease, but [according to News-Medical](https://www.news-medical.net/news/20261222/Women-show-greater-resilience-to-early-brain-changes-in-Alzheimers.aspx), new evidence suggests that early-stage pathological changes hit women's cognitive function less hard — which could push back the timing of their diagnosis and intervention. This finding raises questions about whether using the same tracking standards for both sexes introduces bias in monitoring early disease progression. Sample size and study design details are still to be confirmed.

### 7. Dubai Stands Up the World's First Dedicated Longevity Regulator 🏛️

The Dubai Longevity Authority (DLA) has announced it will launch its first regulatory framework and minimum viable product (MVP) testing program in Q1 2027, [according to Longevity.Technology](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/). In practice, this means marketing anti-aging products or services in Dubai will require scientific evidence, not just ad copy. The DLA was established under Dubai Law No. 17 of 2026 and is less than a year old. This is a regulatory development — it doesn't validate the efficacy of any specific longevity intervention.

[![Source image: Dubai's longevity regulator wants the evidence behind the advert](https://longevity.technology/wp-content/uploads/2026/12/dubai-longevity-regulator-evidence-behind-advert-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/)

### 8. AlphaSurf Drops the Preprocessing Bottleneck in Protein Structure Analysis 🧪

Analyzing protein surface geometry is a key step in drug discovery, but it traditionally requires converting the protein surface into a triangle mesh first — a computationally expensive step. AlphaSurf, described in this [preprint](https://papers.cool/arxiv/2612.37254), swaps the mesh for a geometric structure called an alpha complex, which can be computed on the fly during training. Code is available on [GitHub](https://github.com/VictorGtn/AlphaSurf). The paper reports performance on par with traditional methods on protein function prediction tasks, without the preprocessing bottleneck. This is a methodological improvement — actual predictive power still needs broader validation across protein task types.

---

## **🧪 Frontier Research**

### A Graph Diffusion Model Fills Gaps in Metabolic Pathways

Metabolic pathways — the complete chains of chemical reactions inside cells — are still incompletely mapped, with plenty of dead ends in the known databases. This [preprint](https://papers.cool/arxiv/2612.36060) applies a graph diffusion model, an AI method that does generative inference over molecular relationship networks, to fill gaps in human and E. coli metabolic maps. The generated candidate pathways aligned with independent gene co-expression evidence at 1.6 to 2.3 times the rate of random controls, and the model proposed fixes for 42 "dead-end" metabolites. These are computational predictions — the proposed reactions still need experimental validation. 🔬

### FreeDIA, a Peptide Sequencing Framework, Works Without a Reference Database

Mass spectrometry can read protein fragment sequences (peptides) from blood or tissue samples, but most approaches rely on a reference database — meaning many unknown peptides get missed. The [FreeDIA preprint](https://papers.cool/arxiv/2612.36468) uses chromatographic signals (the intensity curves of peptides eluting over time) as database-free pretraining supervision, teaching the model to separate and interpret signals from mixed mass spectra. It achieved state-of-the-art results on unknown peptide generalization across two datasets, and the code is on [GitHub](https://github.com/dmis-lab/FreeDIA). This is methods research and hasn't been validated in large-scale clinical proteomics pipelines yet.

---

## **◎ Industry Moves & What They Mean for You**

### Immunologist Derya Unutmaz on AI and Reversing Aging 🤖

Derya Unutmaz, an immunology professor at the Jackson Laboratory, laid out his full view on AI accelerating life science in a [long-form interview with Lifespan.io](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/). His takes: GLP-1 drugs — a class of hormone analogs originally developed for diabetes, now showing effects on the heart and immune system — are already extending average lifespan, and muscle and bone drugs will be the next wave. He puts "longevity escape velocity" (the point where each year you survive, science buys you more than a year of additional expected lifespan) within eight to ten years. He also draws a clear line between slowing aging and reversing it, treating them as problems of very different difficulty, and flags clinical trial timelines as the biggest current bottleneck. These are his personal predictions, not published research conclusions.

[![Source image: Derya Unutmaz on How AI Will Defeat Aging](https://lifespan.io/wp-content/uploads/2026/12/Derya_Unutmaz_LRI_Interview26-262x187.png)](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/)

---

## **⌘ Top Open Source Projects**

### stevanjokic/rws-ppg-datasets-vascular: A Real-World Pulse Signal Dataset Captured with Phone Cameras 📱

This [repo](https://github.com/stevanjokic/rws-ppg-datasets-vascular) provides two large-scale PPG datasets — PPG (photoplethysmography) works by shining a phone camera on skin and recording pulse signals through changes in light reflection caused by blood flow. The data comes from over one million real-world (non-lab-controlled) recordings, labeled for two tasks: vascular morphology classification and vascular biological age regression. It's a good fit for developers working on pulse signal processing, biological age estimation, or vascular health research. The repo was last active on December 15, 2026, has 3 stars, and license and full data documentation need to be checked in the repo itself.

### Jaaiwanth/brain-age-fairness-xai: Fairness and Explainability in Brain Age Prediction 🧠

This [repo](https://github.com/Jaaiwanth/brain-age-fairness-xai) fine-tunes two brain age prediction models (SFCN and DeepBrainNet) on the IXI MRI dataset, with a focus on how fair the predictions are across different sexes and different scanning devices, alongside explainable AI analysis of what the models rely on. Brain age is a reference age estimated from brain structural imaging; the gap between it and chronological age is a marker researchers use to study brain health, though a single gap measurement can't be directly interpreted as evidence that someone's brain is aging faster. Good reference for developers exploring medical AI bias or brain imaging analysis. Stars: 1, last active December 15, 2026 — runtime environment and license need to be checked independently.