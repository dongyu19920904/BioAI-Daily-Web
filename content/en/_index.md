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
## **Daily Digest**

```
A Huntington's disease gene therapy gets the green light for its first human trial, aiming at a new way to slow progression.
Long-term rapamycin use in transplant patients shows no survival benefit in observational data.
The rapamycin finding comes from uncontrolled retrospective observation, and confounding factors weren't ruled out.
```

## **🔥 Today's Top 8 Focus Stories**

### 1. A Huntington's Gene Therapy Enters Human Trials for the First Time

Latus Bio just got FDA clearance to take its gene therapy into human testing, and the target is a DNA repair protein called MSH3. 🧬 Here's the cool part: Huntington's is caused by an abnormally repeated sequence in the gene (CAG repeats), and that sequence doesn't stop growing after birth. It keeps getting longer inside neurons, and MSH3 is the key protein driving that expansion. Dial down its activity, and you might slow the disease. This is the first time anyone's tried this approach in people. Safety and tolerability data aren't out yet. Check out the [Longevity.Technology report](https://longevity.technology/news/latus-bio-takes-its-huntingtons-therapy-into-people/) for more on the trial design.

![Latus Bio's Huntington's gene therapy heads for human trials](https://longevity.technology/wp-content/uploads/2026/12/latus-bios-huntingtons-gene-therapy-heads-for-the-clinic-revised-hero-1200x800-1-1024x683.png)

---

### 2. Rapamycin Shows No Survival Benefit in Kidney Transplant Patients

Rapamycin is the most reliably life-extending drug in mouse experiments and one of the hottest "anti-aging" candidates in the longevity world. But an analysis of two decades of U.S. kidney transplant registry data found no detectable survival advantage among transplant patients on long-term rapamycin. 📊 This is the largest real-world record of humans exposed to rapamycin over the long haul. It's an uncontrolled retrospective observation, so confounders like underlying patient health can't be ruled out, but the takeaway is that animal data doesn't automatically translate to humans. See the [Longevity.Technology report](https://longevity.technology/news/whither-rapamycin/) for the data sources and analysis details.

[![Source image: Whither rapamycin?](https://longevity.technology/wp-content/uploads/2026/12/whither-rapamycin-centered-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/whither-rapamycin/)

---

### 3. An AI Model Simulates Protein Folding at Quantum-Mechanics Precision

PENNe (Physics-Enhanced Neural Network) is a machine-learned interatomic potential that aims to predict molecular energies and forces at near quantum-mechanical accuracy, using far less compute than quantum chemistry calculations. ⚛️ In unbiased molecular dynamics simulations of the mini-protein CLN025, PENNe reproduced the experimentally confirmed structure. In interaction energy benchmarks, its errors were several times smaller than other models in its class, beating even the reference method most of those models rely on (density functional theory, ωB97M-V). The model has only been tested on systems of around 100,000 atoms so far, so whether it scales to larger drug-target systems remains to be seen. The [paper index/abstract](https://papers.cool/arxiv/2612.04288) has the benchmark and training data details.

---

### 4. Zo-1, a Single-Cell Drug Perturbation Prediction Model, Replaces Pretraining with Retrieval

Zo-1 predicts how cells respond to drug or gene interventions, which is directly useful for drug candidate screening and understanding side-effect mechanisms. 💡 Its core idea is "retrieve + rescale": it weights previously measured similar perturbations with a kernel function, then maps the results to the target cell context. The whole fitting process runs on a CPU in under six seconds, with just 520,000 parameters. It leads on 14 of 16 benchmark columns of unseen perturbations and wins 86 of 92 cross-context comparisons against published foundation models. The model and code are open. See the [Zo-Labs/zo-1 repo](https://github.com/Zo-Labs/zo-1) for usage details. All benchmarks are computational evaluations with no wet-lab validation yet; the [paper index/abstract](https://papers.cool/arxiv/2612.04139) covers the full methodology.

---

### 5. Glucokinase Activator HMS1005 Wraps Up a 48-Person Early Safety Trial

HMS1005 from Hua Medicine is a once-daily oral drug that works by activating the "glucose sensor" in the liver and pancreas: glucokinase. That sensor loses sensitivity in people with type 2 diabetes, throwing off blood sugar regulation. 💊 In a U.S. early-stage trial with 48 participants, HMS1005 was well tolerated. These are preliminary safety and tolerability results, with no efficacy data yet, and large-scale effectiveness trials haven't started. The [Longevity.Technology report](https://longevity.technology/news/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test/) has the trial design background.

[![Source image: Hua Medicine's once-daily glucose sensor drug passes early test](https://longevity.technology/wp-content/uploads/2026/12/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test-hero-1200x800-1-1024x683.png)](https://longevity.technology/news/hua-medicines-once-daily-glucose-sensor-drug-passes-early-test/)

---

### 6. Deep Learning Gets Applied to Decoding Stem Cell DNA Methylation

A study is using deep learning to decode DNA methylation patterns in stem cells, according to the [News-Medical report](https://www.news-medical.net/news/20261202/Deep-learning-aims-to-decode-DNA-methylation-in-stem-cells.aspx). 🧪 DNA methylation is a chemical tag that doesn't change the gene sequence but affects whether genes are switched "on," making it a key analysis target in aging and cell reprogramming research. The source material is summary-level, so study subjects, sample sizes, and specific findings need verification.

### 7. NIH Puts $1.2 Million Into Predicting Falls in Older Adults with Smartphones

The U.S. National Institutes of Health (NIH) is funding a new project to explore predicting fall risk in older adults using smartphone sensor data, according to the [News-Medical report](https://www.news-medical.net/news/20261202/2412M-NIH-grant-supports-new-project-to-predict-falls-in-older-adults-using-smartphones.aspx). 📱 Falls are among the leading causes of ER visits and death for older Americans, driving more than 3 million emergency department visits each year. The project is just getting off the ground, and data on the prediction model's accuracy and real-world intervention impact isn't out yet.

### 8. Women with Exceptional Memory in Their Eighties Have Some Different Habits

A cross-sectional study (a snapshot at one point in time, which can't track causal changes) followed 225 older women who kept up high physical activity levels in midlife. 🏃‍♀️ The "superagers" with standout cognition engaged in a wider variety of cognitive activities in later life, and recalled a more diverse mix of midlife exercise types, especially flexibility and mind-body activities. The researchers explicitly noted the differences were small, and there's no way to confirm whether these leisure habits caused the good cognition. See the [News-Medical report](https://www.news-medical.net/news/20261202/What-women-with-exceptional-memory-in-their-eighties-do-differently.aspx) for inclusion criteria and analysis methods.

[![Source image: What women with exceptional memory in their eighties do differently](https://www.news-medical.net/images/news/ImageForNews_853339_17962568344299393.jpg)](https://www.news-medical.net/news/20261202/What-women-with-exceptional-memory-in-their-eighties-do-differently.aspx)

---

## **◎ Industry Shifts and What They Mean for You**

### The Liver Dialysis Device Dialive Enters a Pilot Zone in Hainan, China

Yaqrit Discovery's Cytox Lifesciences has signed an agreement with Guorun International Medical to bring Dialive into the Boao Lecheng International Medical Tourism Pilot Zone in Hainan. 🏥 Dialive is an extracorporeal blood purification system designed for acute liver failure, working much like kidney dialysis but for the liver's toxin-clearing function. The Lecheng pilot zone is China's policy sandbox for introducing medical devices not yet fully approved in the country, so entering the zone doesn't equal nationwide regulatory approval. See the [Longevity.Technology report](https://longevity.technology/news/liver-dialysis-device-heads-to-chinas-hainan-zone/) for the deal details.

---

## **⌘ Top Open-Source Projects**

### dayoonkwon/BioAge: Calculating Biological Age with Multiple Biomarker Algorithms

The [BioAge repo](https://github.com/dayoonkwon/BioAge) offers multiple biological age estimation algorithms based on blood biomarkers, a good fit for bioinformatics-savvy researchers who want to compare results across algorithms. 🔬 Biological age is an estimate of how "actually old" your body is, based on blood or other physiological markers, and it's different from chronological age. It's a standard assessment tool in aging research. The repo has 198 stars, was last active on 2026-12-03, and the README explains the algorithms. There's no mention of an online demo or data upload feature, so check the repo docs for runtime and dependency requirements.

### sisinflab/STABLE-BAG: A SHAP-Based Framework for Decomposing Brain Age Gap

The [STABLE-BAG repo](https://github.com/sisinflab/STABLE-BAG) provides a stability-aware framework that uses SHAP values (a way to explain each feature's contribution to a machine learning model's prediction) to decompose the "brain age gap," which is the difference between a model's estimated brain age and actual age. 🧠 It's aimed at researchers who want to understand which features most stably influence brain age estimates. The repo was last active on 2026-12-03 and currently has 2 stars, so it's an early-stage project. There's no mention of a visualization interface or example datasets in the provided input.

---

## **❓ Related Questions**

### Why Does Rapamycin Work in Mice But Not Show Up in Human Data?

The conditions in mouse studies and this human dataset differ a lot. Transplant patients take rapamycin to suppress immune rejection, with doses, treatment durations, and baseline health all different from an "anti-aging" scenario. The registry data has no control group, and how sick the patients were can skew the analysis. ⚠️ What this data actually says is "no survival benefit observed in this specific transplant patient population," not "rapamycin doesn't work for anti-aging in healthy people." Answering those two questions separately requires purpose-designed controlled trials. See the [Longevity.Technology report](https://longevity.technology/news/whither-rapamycin/) for the specific limitations of the data sources.