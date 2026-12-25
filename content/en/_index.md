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
The jellyfish mechanism is a basic biology finding — whether it can be translated into
human anti-aging therapies requires substantial further research.
```

## **🔥 Today's Top 10 Highlights**

### 1. The Molecular Mechanism Behind the "Immortal Jellyfish's" Rejuvenation Has Been Cracked

A study published in *Cell* reveals how *Turritopsis dohrnii* (a.k.a. the "immortal jellyfish") reverts from its adult form back to a juvenile state under stress. The process is driven by a coordinated gene reprogramming program: NFI proteins (which open up chromatin so regulatory proteins can bind) and the FoxO signaling pathway (linked to longevity across worms, flies, and other organisms) are both significantly activated during rejuvenation; suppressing the RAS/PI3K pathway can also directly trigger this reverse development. According to [a report from Lifespan.io](https://lifespan.io/investigating-how-jellyfish-rejuvenate-themselves/), some of the relevant genes exist in humans too — but these findings are still basic biology, and whether they can be translated into human anti-aging interventions requires a lot more follow-up research. 🪼

![Medusa reverse development](https://lifespan.io/wp-content/uploads/2026/12/Medusa-reverse-development-e1798050783950.png)

### 2. Gemini 4 Leads on Medical AI Benchmarks — But Clinical Review Is Still a Must

According to a [paper abstract](https://papers.cool/arxiv/2612.38225), Google's Gemini 4 family (four versions: Neon, Carbon, Helium, and Hydrogen) was benchmarked against Claude Opus 5.5 and GPT-6 Astra across 12 medical benchmark suites covering 11,359 tasks. Gemini 4 came out on top in 10 of those benchmarks, and Neon's API cost is roughly 1/2.6th that of Opus 5.5. The evaluation covered multimodal tasks like scanning medical records, imaging, telemedicine, and clinical software interactions — but post-hoc audits still flagged factual errors and planning gaps. The report explicitly calls for source verification and clinician oversight. Worth noting: this is an internal corporate evaluation, not an independently validated clinical efficacy study. 🏥

### 3. ALIBI: An AI Detection Tool That Spots AI-Designed Proteins from Sequence Alone

[This paper](https://papers.cool/arxiv/2612.38435) introduces ALIBI, a screening model that can determine whether a protein was AI-generated using only its sequence — addressing the biosecurity challenge that came with the explosion of open-source protein design tools. Tested against popular design tools like ProteinMPNN and ESM-IF, ALIBI correctly identified 97.5%–98.8% of AI-generated sequences at a 1% false positive rate, and generalized to other models like RFdiffusion3 without additional training. One interesting side finding: sequences that evade ALIBI detection have a noticeably lower protein folding success rate (23.5% vs. 66.4%). This is a preprint and hasn't been peer-reviewed yet. 🧬

### 4. Wearables in N-of-1 Trials: Where Measurement Error Ends and AI Assistance Begins

[This paper](https://papers.cool/arxiv/2612.39165) tackles an easy-to-overlook problem: in N-of-1 trials (where the same person alternates between intervention and control phases to find a personalized protocol), measurement error from wearables can shift depending on the intervention and behavioral changes — and when participants see their own data and adjust their behavior, that can feed back into the results. The paper argues AI can help gather contextual information and flag when alerts are needed, but is explicit that AI cannot verify whether a device is actually measuring correctly, and that all final decisions must remain with humans. This argument hasn't been validated in real-world trials yet. ⌚

### 5. Aerobic Capacity and Longevity: The Gap Between Existing Interventions and Emerging Therapies

[A review cited by Fight Aging!](https://www.fightaging.org/archives/2026/12/respiration-and-aerobic-capacity-as-targets-for-longevity-enhancing-therapies/) surveys the evidence on lung function and aerobic capacity as anti-aging targets. Traditional interventions like aerobic exercise and pulmonary rehab have the strongest evidence for preserving function and reducing disability. Emerging therapies — senolytics, NAD+ precursors, rapamycin — have mostly only completed small, short-term human trials. One specific negative finding: metformin (a diabetes drug also being studied for anti-aging) actually blunted the mitochondrial adaptations from aerobic training in older adults. The review emphasizes that improving a measurement isn't the same as reversing aging. 🏃

### 6. The Approval Criteria for AI Research Agents Are Logically Flawed

[This paper](https://papers.cool/arxiv/2612.39205) uses a mathematical model to show that using "AI-to-human agreement rate matching human self-agreement rate" as the bar for letting AI replace scientists in experiment screening is logically broken — it can allow worse decision rules to pass while filtering out more accurate models. In retrospective simulations across four genome-wide CRISPR screens, AI agents trained on "approved experiments" as the signal achieved higher overall hit rates, but their hit rate on targets outside a predefined set of "credible genes" dropped by 79%–83%. This suggests training AI reviewers directly on approval records introduces systematic bias. Currently a preprint. 🔬

### 7. MPTL: Predicting Drug-Protein Binding with Multi-Parameter Topological Methods

[This paper](https://papers.cool/arxiv/2612.39413) develops a molecular fingerprinting method called Multi-Parameter Topological Laplacian (MPTL) for predicting how strongly a small drug molecule binds to a protein (binding affinity). Unlike prior methods that rank molecular structures along a single dimension, MPTL integrates multiple molecular properties simultaneously. On the CASF-2007/2013/2016 benchmarks, it achieves Pearson correlations of 0.826, 0.788, and 0.834 respectively, with top rankings in three of six molecular classification tasks. These are computational results and don't reflect clinical performance in actual drug development. 💊

### 8. Persistent Local Sheaf Laplacian (PLSL) for Protein-Ligand Binding Energy Prediction

[This paper](https://papers.cool/arxiv/2612.39648) proposes the Persistent Local Sheaf Laplacian (PLSL) method, which captures geometric and topological features of atomic neighborhoods to predict binding affinity between proteins and ligands (typically small-molecule drugs). The key idea: even when two molecular arrangements produce the same contact graph (same number of atomic pairs), their spatial geometric differences can still be distinguished by PLSL. Pearson correlations of 0.800–0.843 are achieved across three versions of the PDBbind benchmark, with further gains on most benchmarks when ensemble-averaged with sequence-based model predictions. This is computational methods research; results await independent validation. 🧪

### 9. BG-AGT Picks the Right Bacterial Genomics Pipeline 84% of the Time

[This paper](https://papers.cool/arxiv/2612.38052) introduces BG-AGT (Bacterial Genome Agent), a system that drives downstream bacterial genome analysis using natural language — covering genome assembly, gene annotation, pan-genomics, and variant detection. The design philosophy is "fixed computation, flexible invocation": users describe their needs in plain language, the system selects the corresponding preset pipeline, parameters can't be modified, and invalid requests are simply rejected. Across 750 test cases run with 15 large language models, 84.1% of cases were answered correctly across all three trials, with smaller API models performing comparably to flagship models. This is a preprint, and the system is specific to bacterial genomes — it doesn't directly apply to other organisms. 🦠

### 10. Extending Lifespan Requires Solving More Than Just the Biological Clock

The journal *Aging* published a research perspective on December 22, 2026, titled "Challenges of Extending Human Lifespan Beyond the Biological Clock." [As reported by News-Medical](https://www.news-medical.net/news/20261223/Extending-healthy-lifespan-requires-more-than-reversing-biological-aging.aspx), the article argues that simply reversing the biological aging clock isn't enough to genuinely extend healthy lifespan — other complex challenges remain. The specific arguments and data go beyond the current summary scope; follow the source link for the full case. ⏳

---

## **⚡ Product & Feature Updates**

### AstronauTx's Deep-Sleep Drug Candidate ATX1225 Enters Human Trials

AstronauTx has received UK regulatory approval to move its candidate drug ATX1225 into human trials. Slow-wave sleep (deep sleep) is the hardest sleep stage to replace — it's tightly linked to memory consolidation and metabolic repair. According to [a report from Longevity.Technology](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/), the trial will explore whether ATX1225 can improve deep sleep quality and next-day cognitive performance. ATX1225 is at an early stage of human testing, and safety and efficacy data are not yet available. 😴

[![Source image: AstraZeneca bets $10b on hunger that won't quit](https://longevity.technology/wp-content/uploads/2026/12/astronautx-takes-its-deep-sleep-drug-into-human-trials-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astronautx-takes-its-deep-sleep-drug-into-human-trials/)

---

## **🧪 Frontier Research**

### StrandXAI: Genomic Models Can Identify Motifs — But That Doesn't Mean They Understand Spacing

[This paper](https://papers.cool/arxiv/2612.37993) systematically evaluates genomic deep learning models across three dimensions: motif localization (can it find key DNA segments?), spacing generalization (can it understand distance relationships between motifs?), and complementary strand consistency (are predictions consistent across both strands?). The core finding: interpretability tools accurately localizing motifs does not mean the model has actually learned the spacing rules between them. Expanding the convolutional receptive field (which determines how wide a sequence window the model can "see") from 25 bp to 71 bp pushed the rejection rate for incorrect spacing from 19.0% to 89.0%. In a rifampicin resistance prediction experiment involving 7,949 strains, adding complementary strand data augmentation raised prediction consistency from 38.09% to 97.60%. This is a methodology evaluation study; the conclusions affect how genomic AI models should be selected and assessed. 🧫

---

## **◎ Industry Shifts & What They Mean for You**

### AstraZeneca's $10B Acquisition of Rhythm Is a Big Bet on Rare Genetic Obesity

AstraZeneca has announced an approximately $10 billion acquisition of Rhythm Pharmaceuticals, which holds an approved drug targeting a specific form of genetic obesity. Patients with this condition have a genetic defect or brain injury that breaks the satiety signal — they remain hungry after eating, in a way that's mechanistically distinct from common obesity. According to [a report from Longevity.Technology](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/), the deal is a major bet on a company with an approved product but a relatively small patient population. This is a commercial acquisition and does not imply the drug's efficacy has been validated for broader obesity populations. 💰

[![Source image: AstraZeneca bets $10b on hunger that won't quit](https://longevity.technology/wp-content/uploads/2026/12/astrazeneca-bets-10b-on-hunger-that-wont-quit-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/astrazeneca-bets-10b-on-hunger-that-wont-quit/)