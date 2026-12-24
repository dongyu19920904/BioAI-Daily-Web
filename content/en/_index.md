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
An oral anti-inflammatory drug hit its Phase 2 endpoints, but the originally planned large cardiac study has been paused — next indication TBD.
Women experience less cognitive impact from early Alzheimer's brain changes than men, which may push back when they get diagnosed.
The anti-inflammatory trial only proved the drug can lower inflammation markers, not that doing so actually improves health outcomes.
```

## **🔥 Top 8 Today**

### 1. BGE-102 Hits Phase 2 Targets, But the Cardiac Trial Is on Hold

BioAge Labs' oral anti-inflammatory BGE-102 hit its primary endpoint across all three dose groups in Phase 2 — it lowers hsCRP, an inflammation marker in the blood that reflects chronic low-grade inflammation and tends to creep up with age. According to [Longevity.Technology](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/), the trial was originally meant to lay the groundwork for a large cardiac health study, but that cardiac trial is now on pause. Measuring inflammation is easy; proving that suppressing it actually makes people healthier is the hard part, and BGE-102's next indication is still up in the air. 🧬

[![Source image: BioAge's pill quells inflammation – now it has to pick its battles](https://longevity.technology/wp-content/uploads/2026/12/bioage-pill-quells-inflammation-pick-its-battles-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/bioages-pill-quells-inflammation-now-it-has-to-pick-its-battles/)

### 2. APOE2, the Longevity Gene, May Protect Against Alzheimer's Through Protein Synthesis Control

APOE is one of the genes most closely tied to Alzheimer's risk: carrying two copies of the risk variant APOE4 puts you at the highest end of the probability range, while two copies of APOE2 drop your risk 87% compared to the common APOE3 combination — and 99.6% compared to APOE4 carriers. A Buck Institute team found that APOE2's protective effect may involve a factor that regulates protein synthesis and suppresses the hyperactivity of APOE4-associated neurons. As [Longevity.Technology reports](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/), the finding points toward potential interventions for APOE4 carriers, though it's still basic research with no human trials yet. 🧪

[![Source image: What a longevity gene gains in translation](https://longevity.technology/wp-content/uploads/2026/12/what-a-longevity-gene-gains-in-translation-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/what-a-longevity-gene-gains-in-translation/)

### 3. Countersign, an AI Pathology Audit Framework, Makes Negative Results More Trustworthy

In AI-assisted pathology, spotting lesions is the easy part — the tricky bit is verifying a "nothing found" report, because there's no way to tell how much tissue the AI actually looked at. The [preprint](https://papers.cool/arxiv/2612.37636) introducing SlideTwin + Countersign addresses this by logging every field of view the AI scans. Without constraints, the AI's correct negative answers covered only 1.6% of tissue on average; on the CAMELYON17 breast cancer metastasis detection benchmark, balanced accuracy across 12 AI systems jumped from 49.3% to 63.7%. The paper also found that LLM-based judges are easily fooled by unsupported "fully screened" claims. These are benchmark results — clinical deployment validation is still pending. 🔬

### 4. MCRN-Agent, a Multi-Agent AI Framework, Tackles Cell Communication Networks

Cells talk to each other through ligands and receptors — think of them as signal-sending "keys" and signal-receiving "locks." When these signaling pathways go wrong, the results include cancer and neurodegeneration, but picking out which links actually matter from massive single-cell datasets has always been a slog. The [preprint](https://papers.cool/arxiv/2612.35868) on MCRN-agent lets researchers explore intercellular regulatory networks using plain-language queries. It cross-validates findings across 12 databases and multiple statistical methods, and found multi-evidence-supported signaling interactions in both breast cancer and Alzheimer's datasets. This is a computational tool — the interactions it finds still need experimental confirmation. 🤖

### 5. ContextOnce Cuts Genomic Analysis Time Dramatically

Predicting how genetic variants affect function with AI models typically means running calculations on thousands of human haplotypes (the set of gene sequences you inherit from each parent) at a given locus — but most haplotypes differ at only a handful of positions, so a lot of that computation is redundant. [ContextOnce](https://papers.cool/arxiv/2612.37554) stamps each sequence segment with a "context fingerprint" to skip the repeat work. Tested on 6,404 haplotypes from the 1000 Genomes Project, it ran 15.6x faster than existing approaches, completing 1.09 billion windows across a full chromosome in 6.4 minutes on two GPUs. This is a performance improvement for AI genomic models, not a new biological discovery in itself. ⚡

### 6. Women Show Greater Resilience to Early Alzheimer's Brain Changes — Which May Delay Their Diagnosis

Women develop Alzheimer's at roughly twice the rate of men, but [new evidence reported by News-Medical](https://www.news-medical.net/news/20261222/Women-show-greater-resilience-to-early-brain-changes-in-Alzheimers.aspx) suggests that early-stage pathological changes hit women's cognitive function less hard, which could push back when they get diagnosed and when they start receiving interventions. The finding implies that tracking early disease progression with the same benchmarks for both sexes may introduce bias — though the specific sample sizes and study design still need verification. 🧠

### 7. Dubai Launches the World's First Dedicated Longevity Industry Regulator

The Dubai Longevity Authority (DLA) has announced it will roll out its first regulatory framework and minimum viable product (MVP) testing program in Q1 2027, [according to Longevity.Technology](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/). In practice, this means anyone advertising anti-aging products or services in Dubai will need scientific evidence to back their claims — not just marketing copy. The authority was established under Dubai Law No. 17 of 2026, less than a year after it was approved. This is a regulatory development, not a validation of any specific longevity intervention. 🏛️

[![Source image: Dubai's longevity regulator wants the evidence behind the advert](https://longevity.technology/wp-content/uploads/2026/12/dubai-longevity-regulator-evidence-behind-advert-hero-1200x800-1-1024x683.jpg)](https://longevity.technology/news/dubais-longevity-regulator-wants-the-evidence-behind-the-advert/)

### 8. AlphaSurf Drops the Slow Preprocessing Step from Protein Structure Analysis

Analyzing protein surface geometry is central to drug discovery, and traditionally requires converting the protein surface into a triangle mesh — a computationally expensive step. [AlphaSurf](https://papers.cool/arxiv/2612.37254) replaces the mesh with a geometric structure called an alpha complex, which can be computed on the fly during training. Code is available on [GitHub](https://github.com/VictorGtn/AlphaSurf). The paper reports performance on par with traditional methods on protein function prediction tasks, while eliminating the preprocessing bottleneck. As a methodological improvement, its practical gains still need validation across a wider range of protein tasks. 💊

---

## **🧪 Frontier Research**

### A Graph Diffusion Model Fills in the Gaps in Metabolic Pathways

Known metabolic pathway databases — the complete chains of chemical reactions inside cells — are still incomplete, with plenty of dead ends. This [preprint](https://papers.cool/arxiv/2612.36060) applies graph diffusion models, an AI approach that does generative inference over molecular relationship networks, to fill in metabolic maps for humans and E. coli. The generated candidate pathways aligned with independent gene co-expression evidence at 1.6 to 2.3 times the rate of random controls, and the method proposed fixes for 42 "dead-end" metabolites. These are computational predictions — the proposed reactions still need experimental validation.

### FreeDIA: Peptide Sequencing Without a Database

Mass spectrometry can read protein fragment sequences (peptides) from blood or tissue samples, but the process usually relies on a reference database, leaving many unknown peptides on the floor. The [FreeDIA preprint](https://papers.cool/arxiv/2612.36468) uses chromatographic signals — the intensity curves showing how peptides elute over time — as database-free pretraining supervision, teaching the model to separate and interpret signals from mixed spectra. It achieved state-of-the-art results on generalizing to unknown peptides across two datasets, and code is on [GitHub](https://github.com/dmis-lab/FreeDIA). This is methods research; validation in large-scale clinical proteomics pipelines is still ahead.

---

## **◎ Industry Moves & What They Mean for You**

### Immunologist Derya Unutmaz on AI and Reversing Aging

Derya Unutmaz, an immunology professor at the Jackson Laboratory, laid out his case for AI-accelerated life science in a [long-form Lifespan.io interview](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/). His take: GLP-1 drugs — a class of hormone analogs originally developed for diabetes, now showing effects on the heart and immune system — are already extending average lifespan, with muscle and bone drugs as the next wave. He puts "longevity escape velocity" — the point where each additional year of life buys you more than a year of added life expectancy from scientific progress — at eight to ten years away. He also draws a clear line between slowing aging and reversing it, calling them very different challenges, and identifies clinical trial timelines as the biggest current bottleneck. These are his personal views and predictions, not published research conclusions. 🎙️

[![Source image: Derya Unutmaz on How AI Will Defeat Aging](https://lifespan.io/wp-content/uploads/2026/12/Derya_Unutmaz_LRI_Interview26-262x187.png)](https://lifespan.io/derya-unutmaz-on-how-ai-will-defeat-aging/)

---

## **⌘ Open Source Picks**

### stevanjokic/rws-ppg-datasets-vascular: Phone-Camera Pulse Signal Datasets for Vascular Research

This [repo](https://github.com/stevanjokic/rws-ppg-datasets-vascular) offers two large-scale PPG datasets — PPG (photoplethysmography) works by shining a phone camera on skin and tracking pulse signals through the changes in light reflection caused by blood flow. The data comes from over a million real-world (non-lab) recordings, labeled for two tasks: vascular morphology classification and vascular biological age regression. It's a solid starting point for developers working on pulse signal processing, biological age estimation, or vascular health research. Last active December 15, 2026, 3 stars — check the repo directly for license and full data documentation. 📱

### Jaaiwanth/brain-age-fairness-xai: Fairness and Explainability in Brain Age Prediction

This [repo](https://github.com/Jaaiwanth/brain-age-fairness-xai) fine-tunes two brain age prediction models (SFCN and DeepBrainNet) on the IXI MRI dataset, with a focus on how well predictions hold up across different sexes and different scanning devices — plus explainable AI analysis of what drives the model's decisions. Brain age is a reference age estimated from structural brain imaging; the gap between brain age and chronological age is a research indicator of brain health, though a single reading can't be directly interpreted as evidence that someone's brain is aging faster. Good reference material for developers studying medical AI bias or neuroimaging. 1 star, last active December 15, 2026 — verify the runtime environment and license before diving in. 🧠