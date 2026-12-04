---
linkTitle: AI生命延续学日报
title: AI生命延续学日报 2026/12/3
breadcrumbs: false
next: /en/2026-12/2026-12-03
description: Daily AI + longevity news and insights, tracking aging biology, rejuvenation,
  biological age, lifespan interventions, and related tools and models.
cascade:
  type: docs
---
## **Today's Summary**

```
Huntington's gene therapy clears its first human trial, targeting a new angle on slowing the disease.
Long-term rapamycin users in transplant data show no survival benefit.
The rapamycin conclusion comes from uncontrolled retrospective observation, with confounders not ruled out.
```

## **🔥 Today's Top 8 Focus**

### 1. Huntington's Gene Therapy Enters Human Trials for the First Time

Latus Bio's gene therapy has FDA clearance to enter human trials, and the target is a DNA repair protein called MSH3. The root cause of Huntington's is an abnormal repeat sequence in the gene (CAG repeats) — and here's the kicker: it doesn't stop growing after birth. It keeps lengthening in neurons, and MSH3 is the key protein driving that expansion, so dialing down its activity could slow disease progression. 🧬

This is the first time this approach has been tested in humans. Safety and tolerability data haven't been released yet. Check out [the Longevity.Technology report](https://longevity.technology/news/latus-bio-takes-its-huntingtons-therapy-into-people/) for more on the trial design.

![Latus Bio's Huntington's gene therapy heads to human trials](https://longevity.technology/wp-content/uploads/2026/12/latus-bios-huntingtons-gene-therapy-heads-for-the-clinic-revised-hero-1200x800-1-1024x683.png)

---

### 2. Rapamycin Shows No Survival Benefit in Kidney Transplant Patients

Rapamycin is the most consistently proven lifespan-extending drug in mouse studies and the most-watched "anti-aging" candidate in the longevity field. But an analysis of two decades of US kidney transplant registry data found no detectable survival advantage for transplant patients on long-term rapamycin. 💊

This is the largest real-world record of humans exposed to rapamycin long-term. It's an uncontrolled retrospective observation, so confounders like underlying patient health can't be ruled out. Still, the takeaway is that animal data doesn't automatically translate to humans. See [the Longevity.Technology report](https://longevity.technology/news/whither-rapamycin/) for data sources and analysis details.

[![Source image: Whither rapamycin?](https://longevity.technology/wp-content/uploads/2026/12/whither-rapamycin-centered-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/whither-rapamycin/)

---

### 3. AI Model Simulates Protein Folding with Quantum-Level Accuracy

PENNe (Physics-Enhanced Neural Network) is a machine-learned interatomic potential model, and its goal is to predict energies and forces between molecules at near-quantum-mechanics accuracy while using far less compute than quantum chemistry calculations. ⚛️

In unbiased molecular dynamics simulations of folding the mini-protein CLN025, PENNe reproduced the experimentally confirmed structure. In interaction energy benchmarks, its errors were several times smaller than comparable models, beating the reference method most of them rely on (density functional theory, ωB97M-V). The model has only been tested on systems of about 100,000 atoms, so whether it scales to larger drug-target systems remains an open question. The [paper index/abstract](https://papers.cool/arxiv/2612.04288) has details on benchmarks and training data.

---

### 4. Single-Cell Drug Perturbation Model Zo-1 Replaces Pretraining with Retrieval

Zo-1 is a model that predicts how cells respond to drug or gene interventions — the kind of prediction that's directly useful for screening drug candidates and understanding side-effect mechanisms. Its core idea is "retrieve and rescale": it weights similar perturbations that have already been measured with kernel functions, then maps the results to the target cellular context. The whole fitting process finishes in under six seconds on a CPU, with only 520,000 parameters. 🧪

It leads on 14 of 16 benchmark columns for unseen perturbations and wins 86 of 92 cross-context comparisons against published foundation models. The model and code are public — see the [Zo-Labs/zo-1 repo](https://github.com/Zo-Labs/zo-1) for usage. Note that all benchmarks are computational evaluations with no wet-lab validation yet; the [paper index/abstract](https://papers.cool/arxiv/2612.04139) has the full methodology.

---

### 5. Glucokinase Activator HMS1005 Completes 48-Person Early Safety Trial

HMS1005 from Hua Medicine is a once-daily oral drug that works by activating the "glucose sensor" in the liver and pancreas — glucokinase. In type 2 diabetes patients, this sensor loses sensitivity, throwing off blood sugar regulation. In a US early-stage trial with 48 participants, HMS1005 was well tolerated. ✅

These are preliminary safety and tolerability results only — no efficacy data yet, and large-scale effectiveness trials haven't started. See [the Longevity.Technology report](https://longevity.technology/news/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test/) for trial design background.

[![Source image: Hua Medicine's once-daily glucose sensor drug passes early test](https://longevity.technology/wp-content/uploads/2026/12/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test/)

---

### 6. Deep Learning for Decoding DNA Methylation in Stem Cells

A study is using deep learning to decode DNA methylation patterns in stem cells, per [the News-Medical report](https://www.news-medical.net/news/20261202/Deep-learning-aims-to-decode-DNA-methylation-in-stem-cells.aspx). 🧫

DNA methylation is a chemical tag that doesn't change the gene sequence but affects whether genes are switched "on," making it a key analysis target in aging and cell programming research. The source material is summary-level; study subjects, sample sizes, and specific findings still need verification.

---

### 7. NIH Grants $2.4M to Predict Fall Risk in Older Adults Using Smartphones

A new NIH-funded project will explore predicting fall risk in older adults using smartphone sensor data, per [the News-Medical report](https://www.news-medical.net/news/20261202/2412M-NIH-grant-supports-new-project-to-predict-falls-in-older-adults-using-smartphones.aspx). 📱

Falls are one of the leading causes of ER visits and death among older Americans, driving more than 3 million emergency department visits each year. The project is just getting started — no data yet on the prediction model's accuracy or real-world intervention impact.

---

### 8. What Women with Exceptional Memory in Their Eighties Do Differently

A cross-sectional study (a snapshot at one point in time — it can't track causal change) enrolled 225 older women who kept up high physical activity in midlife. The "superagers" with standout cognitive performance engaged in a greater variety of cognitive activities in later life, and recalled a more diverse mix of midlife exercise types — especially flexibility and mind-body activities. 🧘

The researchers are explicit that the differences are small, and there's no way to confirm whether these leisure habits are the reason for the preserved cognition. Check [the News-Medical report](https://www.news-medical.net/news/20261202/What-women-with-exceptional-memory-in-their-eighties-do-differently.aspx) for inclusion criteria and analysis methods.

[![Source image: What women with exceptional memory in their eighties do differently](https://www.news-medical.net/images/news/ImageForNews_853339_17962568344299393.jpg)](https://www.news-medical.net/news/20261202/What-women-with-exceptional-memory-in-their-eighties-do-differently.aspx)

---

## **◎ Industry Shifts & Personal Impact**

### Liver Dialysis Device Dialive Enters a Pilot Program in China's Hainan Free Trade Zone

Cytox Lifesciences under Yaqrit Discovery has signed an agreement with Grand Run International Medical to bring Dialive into the Boao Lecheng International Medical Tourism Pilot Zone in Hainan. 🏥

Dialive is an extracorporeal blood purification system designed for acute liver failure. It works like kidney dialysis in principle, but targets the liver's toxin-clearing function. The Lecheng pilot zone is a Chinese policy sandbox for introducing medical devices that aren't yet fully approved domestically, so entry doesn't equal nationwide approval. See [the Longevity.Technology report](https://longevity.technology/news/liver-dialysis-device-heads-to-chinas-hainan-zone/) for agreement details.

---

## **⌘ Open-Source Top Projects**

### dayoonkwon/BioAge: Compute Biological Age with Multiple Biomarker Algorithms

The [BioAge repo](https://github.com/dayoonkwon/BioAge) offers several algorithms for estimating biological age from blood biomarkers, well suited to bioinformatics-savvy researchers who want to compare results across methods. 📊

Biological age — an estimate of "how old your body actually is" based on blood or other physiological markers — differs from chronological age and is a standard assessment tool in aging research. The repo has 198 stars and was last active on 2026-12-03, with algorithm documentation in the README. The input doesn't mention any online demo or data upload features, so check the repo docs for runtime and dependency details.

### sisinflab/STABLE-BAG: A SHAP-Based Framework for Decomposing Brain Age Gap

The [STABLE-BAG repo](https://github.com/sisinflab/STABLE-BAG) provides a stability-aware framework that uses SHAP values (a method for explaining how features contribute to a machine learning model's predictions) to decompose the "brain age gap" — the difference between the model's estimated brain age and actual age. 🧠

The tool is aimed at researchers who want to understand which features most stably influence brain age estimates. The repo was last active on 2026-12-03 with 2 stars, so it's an early-stage project. The input doesn't mention any visualization interface or example datasets.

---

## **❓ Related Questions**

### Rapamycin works in mice — why doesn't the human data show the same result?

The conditions differ enormously between mouse experiments and this human data. Transplant patients take rapamycin to suppress immune rejection, so the dose, treatment duration, and baseline health all differ from the "anti-aging" scenario — and the registry data has no control group, meaning how sick the patients were can skew the analysis. 🤔

What this data actually says is "no survival benefit observed in this specific population of transplant patients," not "rapamycin doesn't work for anti-aging in healthy people." Separating those two questions properly requires purpose-designed controlled trials. See [the Longevity.Technology report](https://longevity.technology/news/whither-rapamycin/) for the specific limitations of the data sources.