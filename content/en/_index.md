---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/11
breadcrumbs: false
next: /en/2026-12/2026-12-11
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
A weight-loss drug outperformed existing competitors in clinical trials, but its discontinuation rate due to side effects is roughly double.
Epigenome editing showed early signals of muscle improvement in initial human trials, but no control group exists yet.
The weight-loss trial is still in clinical stages and not yet approved; results don't confirm efficacy.
```

## **🔥 Today's Top 9 Highlights**

### 1. Silencing One Protein Preserved Hearing in Mice Before High-Frequency Loss Hit

Researchers confirmed, per a [report](https://lifespan.io/a-promising-target-for-preserving-hearing/) on Lifespan.io, that heat shock protein Hspa13 — a molecule that helps maintain proper protein folding under cellular stress, residing in the endoplasmic reticulum — is highly activated in the inner ears of rapidly-deafening DBA/2J mice. By week 8, inner ear hair cells and conducting neurons die off in sync, matching the timing of Hspa13 upregulation. Researchers silenced it before hearing loss occurred using an AAV (adeno-associated virus, a common gene delivery vector), and treated mice could hear high-frequency sounds that control mice couldn't. The key caveat: these experiments were done only in rapidly-deafening inbred mice, so whether this works in normal mice or humans remains unknown. The protein family also functions differently across tissues, so silencing it could affect other stress-response pathways. 🧬

[![A Promising Target for Preserving Hearing](https://lifespan.io/wp-content/uploads/2026/12/DNA-262x187.png)](https://lifespan.io/a-promising-target-for-preserving-hearing/)

### 2. Eli Lilly's New Weight-Loss Drug Retatrutide Beat Its Own Zepbound in an 80-Week Head-to-Head

Eli Lilly put its investigational drug retatrutide directly up against its own existing weight-loss drug Zepbound (tirzepatide), and according to a [Longevity.Technology report](https://longevity.technology/news/lillys-retatrutide-beats-its-own-zepbound-head-on/), after 80 weeks the retatrutide group lost an average of 25.7% body weight versus 20.3% for Zepbound. Both drugs target incretin receptors that regulate appetite and metabolism, but retatrutide activates three receptors simultaneously while Zepbound hits only two. The trade-off is a discontinuation rate due to side effects roughly double that of Zepbound. Retatrutide is still in clinical trials and hasn't been approved yet. 💊

[![Lilly's retatrutide beats its own Zepbound head-on](https://longevity.technology/wp-content/uploads/2026/12/lillys-retatrutide-beats-its-own-zepbound-head-on-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/lillys-retatrutide-beats-its-own-zepbound-head-on/)

### 3. Epigenome Editing's First Open U.S. Clinical Study Reported Six-Month Data

Epigenome editing doesn't cut DNA — it switches genes on or off by adding or removing chemical tags (methylation) at specific sites. Epicrispr Biotechnologies' EPI-321, currently the only open clinical study of an epigenetic editing therapy in the U.S., targets FSHD muscular dystrophy. Per a [GEN report](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/), the first 6 of 12 enrolled patients showed improvements in muscle volume and strength after six months, along with a drop in DUX4-related biomarkers. That said, this is open-label preliminary data with no control group, so drawing efficacy conclusions isn't warranted yet. In the same space, nChroma Bio's chronic hepatitis B epigenetic silencing therapy CRMA-1001 announced enrollment termination and restructuring in November 2026. 🧪

[![Epigenomics Hits the Mark](https://www.genengnews.com/wp-content/uploads/2026/12/Labant_Epigenome_Epicrispr-1-scaled.jpg)](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/)

### 4. FragMCTS, an AI-Assisted Molecular Generation Framework, Hit State-of-the-Art on Protein Binding Design

The preprint [FragMCTS](https://papers.cool/arxiv/2612.16789) proposes combining large language models (LLMs) with Monte Carlo Tree Search (MCTS — a search algorithm that repeatedly simulates choices to find optimal paths) for drug molecule design that satisfies multiple property constraints simultaneously. Unlike existing methods that rely on fixed fragment libraries, FragMCTS continuously expands its fragment library with newly generated molecules during the search process. It hit state-of-the-art scores on dual-target and multi-property benchmarks, and structural analysis shows generated fragments participate in predicted protein-ligand interactions — though this is a computational benchmark result only, with no experimental validation yet. 🤖

### 5. RhoVER Machine Learning Framework Predicted Protein Electron Density at Near-Quantum Accuracy

The preprint [RhoVER](https://papers.cool/arxiv/2612.17340) proposes a machine learning framework that directly predicts electron density of molecules and proteins from atomic coordinates. Electron density determines a molecule's chemical properties, but traditional quantum chemistry calculations are extremely expensive. RhoVER hit chemical accuracy on over 99% of equilibrium structures and successfully reproduced non-covalent interactions at the binding site between antiviral drug lenacapavir and the HIV capsid protein — something ordinary superimposed atomic models can't do. The paper claims it can handle systems with billions of atoms, though generalization on large biological systems still needs independent validation. ⚛️

### 6. Human-AI Collaboration Reached the Top Tier in a Blind Drug Activity Prediction Contest

The preprint [QSAR blind study case study](https://papers.cool/arxiv/2612.15914) documents a team using an LLM-driven agent plus human strategic guidance to compete in the OpenADMET nuclear receptor PXR induction potency prediction contest (PXR is a protein that regulates drug metabolism; its activation affects how quickly drugs break down in the body) — all within about 12 days. They ranked 13th out of 100 teams, landing in the Tier 1 top-performing statistical group, with a mean absolute error of 0.4221 across 260 compounds. The paper notes humans handled problem framing and final submission approval while the agent handled implementation and debugging. The authors think this hybrid workflow is competitive for scientific machine learning tasks, though the applicable scope and human effort ratio need further study. 🏆

### 7. Proteomics Tech Is Racing to Go Beyond Detection — Toward Actually Reading What's There

The proteome (all proteins a cell is actually making at a given moment) carries far more health information than the genome alone, but large-scale direct protein sequencing has always been a challenge. Per a [GEN review](https://www.genengnews.com/topics/omics/proteomics-decoding-the-unread-layer/), Pumpkinseed is using Raman spectroscopy to read single-protein sequences one amino acid at a time, currently reaching about 30 amino acids in length with a near-term target of 50. Portal Biotech is extending nanopore sequencing from DNA to full proteins, using machine learning to interpret the electrical signals generated as proteins pass through the nanopore. Alamar Biosciences' NULISAseq platform has launched a panel covering roughly 340 immune-related proteins. All three approaches are in early commercialization or R&D stages — high-throughput direct sequencing of the full proteome isn't here yet. 🔬

[![Proteomics Decoding the Unread Layer](https://www.genengnews.com/wp-content/uploads/2026/12/Wiegel_JenDionne_Pumpkinseed_headshot._alt-300x300.jpg)](https://www.genengnews.com/topics/omics/proteomics-decoding-the-unread-layer/)

### 8. IVGT, a Fine-Tuning Framework for Discrete Diffusion Models, Got Competitive Results on DNA and Protein Sequence Design

The preprint [IVGT (Iterative Value-Guided Tilting)](https://papers.cool/arxiv/2612.17203) proposes a fine-tuning algorithm for discrete diffusion models (generative models that gradually build sequences from noise) that doesn't need gradients from a reward function. Instead, it repeatedly learns a "value function" from black-box scoring to steer generation toward high-reward distributions. It performs comparably to existing methods on DNA sequence design, protein inverse folding (inferring amino acid sequences from a given structure), and text generation. Results are computational benchmarks for now — actual biological effectiveness still needs experimental validation.

### 9. Cognitive Zeitgeist, a Framework Paper, Synthesized 160+ Studies Tracking How Tech Tools Shape Thinking Across Age Groups

The preprint [Cognitive Zeitgeist](https://papers.cool/arxiv/2612.17326) integrates analysis of over 160 papers and proposes a multi-dimensional framework for measuring how tools — from writing and calculators to LLMs and brain-computer interfaces — affect cognition, covering dimensions like time, attention, augmentation, and atrophy. It also introduces an interactive tool called KChart for visual tracking. The paper spans populations from students to Alzheimer's patients. It hasn't been peer-reviewed yet, and the framework is review-based rather than providing original experimental data on cognitive change. 🧠

---

## **⚡ Product & Feature Updates**

### Kernel Flow 2e: A Wearable That Reads Brain Waves and Blood Oxygen Simultaneously

Kernel's Flow 2e headset combines EEG (electroencephalography, which detects neural activity via scalp electrodes) with optical brain imaging (measuring blood oxygen in brain regions via light signals). Per a [Longevity.Technology report](https://longevity.technology/news/kernel-headset-reads-brain-waves-and-blood-oxygen/), the company plans to build an open dataset covering adults from age 18 to 80+. Kernel's goal is to make brain measurement as routine as taking blood pressure. What's publicly known so far is the dataset plan and device feature description — specific research design, data access terms, and clinical applications weren't detailed in the report. 🧠

---

## **◎ Industry Shifts & Personal Impact**

### NIH FY2026 Funding Rankings: 26 Institutions Dropped Year-over-Year Amid Ongoing Federal Budget Deadlock

Among the top 50 NIH-funded institutions in fiscal year 2026 (through September 30, 2026), 26 saw funding increases and 24 saw decreases, per a [GEN report](https://www.genengnews.com/industry-news/top-50-nih-funded-institutions-of-fy-2026/). The biggest drops hit Vanderbilt (−17.1%), Fred Hutchinson (−13.6%), and Duke (−13.0%). The Trump administration proposed an 11% NIH budget cut earlier this year (from $46.5B down to $41.5B), while the House Appropriations Committee recommended holding steady with a small $100M increase — but the FY2027 budget still hasn't passed, and the December 11 deadline may well slip again. For aging and life sciences research institutions that depend on NIH funding, the direct impact of these fluctuations is project continuity uncertainty. Final appropriations are still up to Congress. 📉

---

## **⌘ Top Open Source Projects**

### dayoonkwon/BioAge: Calculating Biological Age with Multiple Biomarker Algorithms

[BioAge](https://github.com/dayoonkwon/BioAge) is an R package implementing multiple published algorithms for estimating biological age from blood biochemistry markers. Biological age estimates aging based on actual physical condition rather than birthdate, and different algorithms use different combinations of biomarkers so results will vary. It's a good fit for researchers with R experience who need to compare different biological age algorithms across cohort data. The repository README explains the source and usage of each algorithm, which is the best place to dig into specifics. The project has 199 stars and was last active on December 9, 2026 — check the license terms before using it. 🧬

### pxsa/Digital-Biomarkers: A Curated Academic Journey Through Digital Biomarker Research

[Digital-Biomarkers](https://github.com/pxsa/Digital-Biomarkers) is a repository the author describes as two years of accumulated academic research on digital biomarkers — signals collected from sensors or wearables to track health status. Documentation is sparse and it has 4 stars, so you'd need to actually browse the repo to see what data, code, or literature it contains. It's aimed at readers interested in a literature overview of digital biomarker research directions, not something to plug directly into production.

---

## **❓ Related Questions**

### What's the Difference Between Epigenome Editing and Regular Gene Editing, and Can EPI-321's Early Data Tell Us Whether It Works?

Regular gene editing (like CRISPR-Cas9) directly cuts or replaces DNA sequences — the change is permanent. Epigenome editing leaves the DNA sequence itself untouched, instead adding or removing chemical tags at specific sites to switch a gene on or off. EPI-321's published data covers the first 6 of 12 enrolled patients, who showed signals of improved muscle volume and strength after six months of open-label observation — but with no control group, you can't rule out placebo effects or natural fluctuation. Per the [GEN report](https://www.genengnews.com/topics/genome-editing/epigenomics-hits-the-mark/), this is early exploratory data, and drawing efficacy conclusions from it isn't justified yet. 🔬