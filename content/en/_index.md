---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/24
breadcrumbs: false
next: /en/2026-12/2026-12-24
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
The rejuvenation mechanism of the immortal jellyfish has been decoded at the basic research level,
and some related genes also exist in humans.
A candidate drug for improving deep sleep has been approved for early human trials;
safety and efficacy data are not yet available.
The jellyfish mechanism is a basic biology finding — whether it can be translated
into a human anti-aging intervention requires substantial further research.
```

## **🔥 Today's Top 10**

### 1. The Molecular Mechanism Behind the "Immortal Jellyfish's" Rejuvenation Has Been Cracked

A study published in *Cell* reveals how *Turritopsis dohrnii* (the so-called "immortal jellyfish") reverts from its adult form back to a juvenile state under stress. The researchers found this process is driven by a coordinated gene reprogramming program: NFI proteins (which open up chromatin so regulatory proteins can bind) and the FoxO signaling pathway (linked to longevity across worms, flies, and other organisms) are both significantly activated during the reversal; suppressing the RAS/PI3K pathway can also directly trigger this reverse development. According to [Lifespan.io's report](https://lifespan.io/investigating-how-jellyfish-rejuvenate-themselves/), some of the relevant genes exist in humans too — but these findings are still basic biology, and whether they can translate into human anti-aging therapies needs a lot more follow-up work.

![Medusa reverse development](https://lifespan.io/wp-content/uploads/2026/12/Medusa-reverse-development-e1798050783950.png)

### 2. Gemini 4 Leads on Medical AI Benchmarks, But Clinical Review Is Still a Must

According to [the paper index/abstract](https://papers.cool/arxiv/2612.38225), Google's Gemini 4 family (four versions: Neon, Carbon, Helium, and Hydrogen) was benchmarked against Claude Opus 5.5 and GPT-6 Astra across 12 medical benchmark suites covering 11,359 tasks. Gemini 4 came out on top in 10 of those benchmarks by peak score, and Neon's API cost runs at roughly 1/2.6 of Opus 5.5. The evaluation covered multimodal tasks like scanning medical records, imaging, telemedicine, and clinical software — but post-hoc audits still found factual errors and planning gaps. The report explicitly calls for source verification and clinician oversight. This is an internal corporate evaluation, not independently validated clinical evidence. 🏥

### 3. ALIBI: An AI Detection Tool That Spots AI-Designed Proteins from Sequence Alone

[This paper](https://papers.cool/arxiv/2612.38435) introduces ALIBI, a screening model that can determine whether a protein was AI-generated using only its sequence — addressing a biosecurity gap created by the proliferation of open-source protein design tools that makes tracing origins difficult. Tested against mainstream design tools like ProteinMPNN and ESM-IF, ALIBI identifies 97.5%–98.8% of AI-generated sequences at a 1% false positive rate, and generalizes to other models like RFdiffusion3 without additional training. Worth noting: sequences that slip past ALIBI also show a noticeably lower protein folding success rate (23.5% vs. 66.4%). This is a preprint and hasn't been peer-reviewed yet. 🧬

### 4. Wearables in N-of-1 Trials: Where Measurement Error Ends and AI Assistance Begins

[This paper](https://papers.cool/arxiv/2612.39165) tackles an easy-to-overlook issue: in N-of-1 trials (studies that repeatedly compare intervention vs. control in the same person to tailor a personalized protocol), a wearable device's own measurement error can shift depending on the intervention and behavioral changes. When the wearer adjusts their behavior after seeing the data, that feedback loop can bias the results further. The paper suggests AI can help gather contextual information and flag when a prompt is needed — but it's clear that AI cannot confirm whether a device is actually measuring correctly, and all decisions still have to be made by a human. This argument hasn't been validated in a real-world trial yet. ⌚

### 5. Aerobic Capacity and Longevity: The Gap Between Existing Evidence and Emerging Therapies

A review [cited by Fight Aging!](https://www.fightaging.org/archives/2026/12/respiration-and-aerobic-capacity-as-targets-for-longevity-enhancing-therapies/) surveys the evidence on lung function and aerobic capacity as anti-aging targets. Traditional interventions like aerobic exercise and pulmonary rehabilitation have the strongest evidence for preserving function and reducing disability. Emerging therapies — senolytics, NAD+ precursors, rapamycin — have mostly only completed small, short-term human trials. One specific negative finding: metformin (a diabetes drug also being studied for anti-aging) actually suppressed mitochondrial adaptations from aerobic training in older adults. The review is clear that improving a measurement metric is not the same as reversing aging. 🏃

### 6. The Logic Behind AI Research Agent Approval Standards Is Flawed

[This paper](https://papers.cool/arxiv/2612.39205) uses mathematical modeling to show that using "AI-human agreement rate matching human self-agreement rate" as the bar for whether AI can replace scientists in experiment screening is logically broken — it can let worse decision rules pass while rejecting more accurate models. In retrospective simulations across four genome-wide CRISPR screens, AI agents trained on "approved experiments" as the signal achieved higher overall hit rates, but their hit rate on targets outside the predefined "credible gene" set dropped by 79%–83%. This points to a systematic bias in training AI reviewers directly on approval records. Currently a preprint. 🔬

### 7. MPTL: Predicting Drug-Protein Binding with Multi-Parameter Topological Methods

[This paper](https://papers.cool/arxiv/2612.39413) introduces Multi-Parameter Topological Laplacian (MPTL), a molecular fingerprinting method for predicting how strongly a small drug molecule binds to a protein (binding affinity). Unlike prior methods that sort molecular structures along a single dimension, MPTL integrates multiple molecular properties simultaneously. On the CASF-2007/2013/2016 standard benchmarks, Pearson correlation coefficients hit 0.826, 0.788, and 0.834 respectively, with top rankings in three out of six molecular classification tasks. These are computational results and don't reflect clinical performance in actual drug development. 💊

### 8. Persistent Local Sheaf Laplacian for Predicting Protein-Ligand Binding Energy

[This paper](https://papers.cool/arxiv/2612.39648) proposes the Persistent Local Sheaf Laplacian (PLSL) method, which captures geometric and topological features of atomic neighborhoods to predict binding affinity between proteins and ligands (typically small drug molecules). The core idea: even when two molecular arrangements produce the same contact graph (same number of atomic pairs), PLSL can still distinguish their spatial geometry. Pearson correlation coefficients on three versions of the PDBbind benchmark reach 0.800–0.843, and averaging predictions with sequence-based models further improves performance on most benchmarks. This is computational methods research; results await independent validation. 🔭

### 9. BG-AGT Picks the Right Pipeline 84% of the Time for Bacterial Genome Analysis

[This paper](https://papers.cool/arxiv/2612.38052) introduces BG-AGT (Bacterial Genome Agent), a system that drives downstream bacterial genomics analysis — genome assembly, gene annotation, pan-genome analysis, variant detection — using natural language. The design philosophy is "fixed computation, flexible invocation": users describe their needs in plain language, the system picks the matching preset pipeline, parameters can't be modified, and invalid requests are rejected outright. Across 750 test cases run with 15 large language models, 84.1% of cases were correct across all three attempts, with smaller API models performing on par with flagship models. This is a preprint, and the system is specific to bacterial genomes — it doesn't directly apply to other organisms. 🦠

### 10. Extending Lifespan Needs More Than Just Reversing the Biological Clock

The journal *Aging* published a research perspective article on December 22, 2026 titled "Extending Human Lifespan Beyond Biological Clocks." As [News-Medical reports](https://www.news-medical.net/news/20261223/Extending-healthy-lifespan-requires-more-than-reversing-biological-aging.aspx), the article argues that reversing the biological aging clock alone isn't enough to genuinely extend healthy lifespan — other complex challenges also need to be addressed. The specific arguments and data go beyond the current summary scope; follow the source link for the full case. ⏳

---

## **⚡ Product & Feature Updates**

### AstronauTx's Deep Sleep Candidate ATX1225 Enters Human Trials

UK regulators have approved AstronauTx to advance its candidate drug ATX1225 into human trials. Slow-wave sleep (deep sleep) is the hardest stage of sleep to substitute for — it's tightly linked to memory consolidation and metabolic repair. According to [Longevity.Technology's report](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/), the trial will explore whether ATX1225 can improve deep sleep quality and next-day cognitive status. It's currently in early-stage human testing, and safety and efficacy data are yet to come. 😴

[![Source image: AstronauTx takes its deep-sleep drug into human trials](https://longevity.technology/wp-content/uploads/2026/12/astronautx-takes-its-deep-sleep-drug-into-human-trials-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/)

---

## **🧪 Frontier Research**

### StrandXAI: Genomic Models Can Spot Motifs, But That Doesn't Mean They Understand Spacing

[This paper](https://papers.cool/arxiv/2612.37993) systematically tests genomic deep learning models on three dimensions: motif localization (can it find key DNA segments?), spacing generalization (does it understand the distance relationship between two motifs?), and complementary strand consistency (are predictions on the forward and reverse strands consistent?). The key finding: interpretability tools accurately pinpointing motifs doesn't mean the model actually learned the spacing rules between them. Expanding the convolutional receptive field (which determines how wide a sequence window the model can "see") from 25 bp to 71 bp pushed the rejection rate for incorrect spacing from 19.0% up to 89.0%. In a rifampicin resistance prediction experiment involving 7,949 strains, adding complementary strand data augmentation raised prediction consistency from 38.09% to 97.60%. This is a methodology evaluation study; the findings inform how to choose and assess genomic AI models. 🧫

---

## **◎ Industry Shifts & Personal Impact**

### AstraZeneca's $10B Acquisition of Rhythm Is a Big Bet on Rare Genetic Obesity

AstraZeneca has announced it will acquire Rhythm Pharmaceuticals for approximately $10 billion. Rhythm holds an already-approved drug targeting a specific form of genetic obesity where patients — due to genetic defects or brain injury — have a broken satiety signal and feel continuously hungry after eating, a mechanism distinct from common obesity. As [Longevity.Technology reports](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/), the acquisition price is a big wager on a company with an approved product but a relatively small patient population. This is a commercial M&A deal and does not indicate the drug's efficacy has been validated for broader obesity populations. 💰

[![Source image: AstraZeneca bets $10b on hunger that won't quit](https://longevity.technology/wp-content/uploads/2026/12/astrazeneca-bets-10b-on-hunger-that-wont-quit-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/)